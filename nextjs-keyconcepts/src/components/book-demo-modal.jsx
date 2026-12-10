'use client'

import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import {
  X,
  Calendar,
  Clock,
  Check,
  ArrowRight,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Video,
  Loader2,
  CheckCircle2,
  Globe,
} from 'lucide-react'
import { api, endpoints } from '@/lib/api'
import { ALL_COUNTRIES } from '@/data/countries'
import { CountryPhoneInput } from '@/components/country-phone-input'
import { isCaptchaError, TextCaptcha, useTextCaptcha } from '@/components/text-captcha'
import { showInfoModal } from '@/components/info-modal'
import { DEMO_PRODUCTS } from '@/lib/demo-products'

const clientLogos = [
  { name: 'Rajhans', src: '/assets/clientLogo/rajhans-logos.png' },
  { name: 'Genius', src: '/assets/clientLogo/Genius-Logo.png' },
  { name: 'Jivraj', src: '/assets/clientLogo/Jivraj.jpg' },
  { name: 'Nobletex', src: '/assets/clientLogo/Nobletex.jpg' },
  { name: 'PPSU', src: '/assets/clientLogo/PPSU.png' },
  { name: 'Dolphy', src: '/assets/clientLogo/dolphy-logo.png' },
  { name: 'Easysell', src: '/assets/clientLogo/easysell_logo.png' },
  { name: 'Heartfulness', src: '/assets/clientLogo/heartfulness.png' },
  { name: 'Solex', src: '/assets/clientLogo/solex.png' },
]

const PRODUCT_OPTIONS = DEMO_PRODUCTS

const DEFAULT_AVAILABILITY = {
  timezone: 'Asia/Kolkata',
  maxAdvanceDays: 30,
  weeklyHours: {
    0: { enabled: false, start: '10:00', end: '18:00' },
    1: { enabled: true, start: '10:00', end: '18:00' },
    2: { enabled: true, start: '10:00', end: '18:00' },
    3: { enabled: true, start: '10:00', end: '18:00' },
    4: { enabled: true, start: '10:00', end: '18:00' },
    5: { enabled: true, start: '10:00', end: '18:00' },
    6: { enabled: true, start: '10:00', end: '18:00' },
  },
  blockedDates: [],
}

function toDateKey(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function formatReadableDate(dateKey) {
  if (!dateKey) return ''
  const [y, m, d] = dateKey.split('-').map(Number)
  const dt = new Date(y, m - 1, d)
  return dt.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function formatTimeLabel(hhmm) {
  const [hStr, mStr] = hhmm.split(':')
  const h = Number(hStr)
  const m = Number(mStr)
  const suffix = h >= 12 ? 'PM' : 'AM'
  const hour12 = h % 12 === 0 ? 12 : h % 12
  return `${hour12}:${String(m).padStart(2, '0')} ${suffix}`
}

function generateFallbackSlots(dateKey, durationMinutes, availability) {
  if (!dateKey) return []
  const [y, m, d] = dateKey.split('-').map(Number)
  const dayDate = new Date(y, m - 1, d)
  const dayOfWeek = dayDate.getDay()
  const dayConfig = availability.weeklyHours?.[dayOfWeek]
  if (!dayConfig?.enabled) return []

  const isBlocked = (availability.blockedDates || []).some((b) => b.date === dateKey)
  if (isBlocked) return []

  const [startH, startM] = dayConfig.start.split(':').map(Number)
  const [endH, endM] = dayConfig.end.split(':').map(Number)
  const startTotal = startH * 60 + startM
  const endTotal = endH * 60 + endM

  const now = new Date()
  const isToday = toDateKey(now) === dateKey
  const nowMinutes = now.getHours() * 60 + now.getMinutes() + 30

  const slots = []
  for (let mins = startTotal; mins + durationMinutes <= endTotal; mins += durationMinutes) {
    if (isToday && mins < nowMinutes) continue
    const hh = String(Math.floor(mins / 60)).padStart(2, '0')
    const mm = String(mins % 60).padStart(2, '0')
    const time = `${hh}:${mm}`
    slots.push({
      time,
      label: formatTimeLabel(time),
      available: true,
    })
  }
  return slots
}

export function BookDemoModal({ isOpen, onClose, initialProduct = '' }) {
  const [step, setStep] = useState(1) // 1 = slot, 2 = details, 3 = confirmed
  const [duration, setDuration] = useState(30)
  const [currentMonth, setCurrentMonth] = useState(() => {
    const now = new Date()
    return new Date(now.getFullYear(), now.getMonth(), 1)
  })
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedSlot, setSelectedSlot] = useState(null)

  const [availability, setAvailability] = useState(DEFAULT_AVAILABILITY)
  const [slots, setSlots] = useState([])
  const [loadingSlots, setLoadingSlots] = useState(false)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    product: initialProduct || '',
    notes: '',
  })
  const [selectedCountry, setSelectedCountry] = useState(ALL_COUNTRIES[0])
  const [phoneError, setPhoneError] = useState('')
  const [captchaError, setCaptchaError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [confirmedBooking, setConfirmedBooking] = useState(null)

  const productLocked = Boolean(initialProduct?.trim())
  const captcha = useTextCaptcha(isOpen && step === 2)

  useEffect(() => {
    if (!isOpen) return
    setStep(1)
    setSelectedSlot(null)
    setConfirmedBooking(null)
    setPhoneError('')
    setCaptchaError('')
    setFormData((prev) => ({
      ...prev,
      product: initialProduct || '',
    }))

    // Fetch availability config
    let active = true
    api
      .get(endpoints.DEMO_AVAILABILITY)
      .then((res) => {
        if (active && res && res.weeklyHours) {
          setAvailability(res)
        }
      })
      .catch(() => {
        // Fallback to default availability if endpoint isn't live yet
      })

    return () => {
      active = false
    }
  }, [isOpen, initialProduct])

  // Auto-select first available date if none selected
  useEffect(() => {
    if (!isOpen || selectedDate) return
    const today = new Date()
    const maxDays = availability.maxAdvanceDays || 30
    for (let i = 0; i <= maxDays; i++) {
      const candidate = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i)
      const key = toDateKey(candidate)
      const dayCfg = availability.weeklyHours?.[candidate.getDay()]
      const blocked = (availability.blockedDates || []).some((b) => b.date === key)
      if (dayCfg?.enabled && !blocked) {
        setSelectedDate(key)
        break
      }
    }
  }, [isOpen, availability, selectedDate])

  // Fetch slots when date or duration changes
  useEffect(() => {
    if (!isOpen || !selectedDate) return
    let active = true
    setLoadingSlots(true)
    setSelectedSlot(null)

    api
      .get(`${endpoints.DEMO_BOOKING_SLOTS}?date=${selectedDate}&duration=${duration}`)
      .then((res) => {
        if (!active) return
        const list = Array.isArray(res?.slots) ? res.slots : Array.isArray(res) ? res : []
        setSlots(list)
      })
      .catch(() => {
        if (!active) return
        setSlots(generateFallbackSlots(selectedDate, duration, availability))
      })
      .finally(() => {
        if (active) setLoadingSlots(false)
      })

    return () => {
      active = false
    }
  }, [isOpen, selectedDate, duration, availability])

  const calendarDays = useMemo(() => {
    const year = currentMonth.getFullYear()
    const month = currentMonth.getMonth()
    // Monday-first: convert Sunday (0) -> 6, Monday (1) -> 0, etc.
    const firstDay = (new Date(year, month, 1).getDay() + 6) % 7
    const daysInMonth = new Date(year, month + 1, 0).getDate()
    const today = new Date()
    const todayKey = toDateKey(today)
    const maxDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() + (availability.maxAdvanceDays || 30))
    const maxKey = toDateKey(maxDate)
    const blockedSet = new Set((availability.blockedDates || []).map((b) => b.date))

    const cells = []
    for (let i = 0; i < firstDay; i++) cells.push(null)
    for (let d = 1; d <= daysInMonth; d++) {
      const dt = new Date(year, month, d)
      const key = toDateKey(dt)
      const dayCfg = availability.weeklyHours?.[dt.getDay()]
      const isPast = key < todayKey
      const isBeyondMax = key > maxKey
      const isBlocked = blockedSet.has(key)
      const isWorking = Boolean(dayCfg?.enabled)
      const disabled = isPast || isBeyondMax || isBlocked || !isWorking
      cells.push({ day: d, key, disabled, isToday: key === todayKey })
    }
    return cells
  }, [currentMonth, availability])

  const groupedSlots = useMemo(() => {
    const groups = { MORNING: [], AFTERNOON: [], EVENING: [] }
    for (const slot of slots) {
      const key = slot.startTime || slot.time || ''
      const hour = Number(key.split(':')[0])
      if (hour < 12) groups.MORNING.push(slot)
      else if (hour < 17) groups.AFTERNOON.push(slot)
      else groups.EVENING.push(slot)
    }
    return Object.entries(groups).filter(([, list]) => list.length > 0)
  }, [slots])

  const validatePhone = (phoneNum, country = selectedCountry) => {
    if (!phoneNum) return ''
    if (country?.pattern && country.pattern.test(phoneNum)) return ''
    if (phoneNum.length < 6 || phoneNum.length > 15) {
      return 'Please enter a valid phone number (6–15 digits)'
    }
    return ''
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (isSubmitting || !selectedDate || !selectedSlot) return

    if (formData.phone) {
      const err = validatePhone(formData.phone, selectedCountry)
      if (err) {
        setPhoneError(err)
        return
      }
    }

    if (!captcha.captchaId || !captcha.captchaText.trim()) {
      setCaptchaError('Please enter the characters shown in the image.')
      return
    }

    const product = (productLocked ? initialProduct : formData.product).trim()
    if (!product) {
      showInfoModal('Please select a product.', {
        title: 'Product required',
        variant: 'error',
      })
      return
    }

    setCaptchaError('')
    setIsSubmitting(true)
    try {
      const fullPhone = formData.phone ? `${selectedCountry.code} ${formData.phone.trim()}` : ''
      const res = await api.post(endpoints.DEMO_BOOKINGS, {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: fullPhone,
        company: formData.company.trim(),
        product,
        notes: formData.notes.trim(),
        durationMinutes: duration,
        date: selectedDate,
        startTime: selectedSlot.startTime || selectedSlot.time,
        timezone: availability.timezone || 'Asia/Kolkata',
        captchaId: captcha.captchaId,
        captchaText: captcha.captchaText.trim(),
      })

      setConfirmedBooking(res?.booking || res)
      setStep(3)
    } catch (error) {
      const validationFailed = String(error?.message || '').toLowerCase().includes('validation failed')
      if (isCaptchaError(error)) {
        setCaptchaError(error.message)
        captcha.refresh()
      } else if (!validationFailed) {
        captcha.refresh()
      }
      showInfoModal(error?.message || 'Failed to schedule demo. Please try again.', {
        title: 'Booking Failed',
        variant: 'error',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-[860px] bg-white rounded-3xl shadow-2xl overflow-hidden z-10 flex flex-col md:flex-row max-h-[90vh]"
          >
            {/* Left Column (34%) - Compact Original Orange Gradient Theme */}
            <div className="w-full md:w-[34%] bg-gradient-to-br from-[#f1592a] via-[#ff7a45] to-[#f1592a] p-5 md:p-6 text-white flex flex-col justify-between border-b md:border-b-0 md:border-r border-white/10 shrink-0">
              <div>
                <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-semibold text-white border border-white/30 mb-3">
                  <Calendar size={13} />
                  <span>Schedule a Demo</span>
                </div>
                <h2 className="text-2xl font-extrabold tracking-tight mb-2">
                  Schedule a Demo
                </h2>
                <p className="text-white/90 text-xs sm:text-sm leading-relaxed mb-3.5">
                  Schedule a free {duration}-minute demo with our product managers to map your development strategy.
                </p>

                {/* Trust Badges */}
                <div className="space-y-1.5 mb-3">
                  <div className="flex items-center space-x-2 text-xs sm:text-sm text-white/95">
                    <Check size={15} className="text-white shrink-0" />
                    <span>Trusted by 400+ Clients</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs sm:text-sm text-white/95">
                    <Check size={15} className="text-white shrink-0" />
                    <span>Free Demo</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs sm:text-sm text-white/95">
                    <Check size={15} className="text-white shrink-0" />
                    <span>No Obligation</span>
                  </div>
                </div>
              </div>

              {/* Client Logos Grid - Compact 3-in-a-row colored logos */}
              <div className="mt-2">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-white/80 mb-2">
                  Supported Brands
                </p>
                <div className="grid grid-cols-3 gap-2 bg-white/10 p-2.5 rounded-2xl border border-white/20">
                  {clientLogos.map((logo) => (
                    <div
                      key={logo.name}
                      className="h-11 flex items-center justify-center p-1.5 bg-white rounded-lg hover:bg-gray-50 transition-all shadow-sm"
                      title={logo.name}
                    >
                      <img
                        src={logo.src}
                        alt={logo.name}
                        className="max-h-6 max-w-full object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="w-full md:w-[66%] flex flex-col overflow-hidden bg-white">
              {/* Top Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0">
                <h3 className="text-lg font-bold text-gray-900">Book a Demo</h3>
                <div className="flex items-center gap-3">
                  {step === 1 && (
                    <div className="inline-flex items-center bg-gray-100 p-1 rounded-xl border border-gray-200/70">
                      {[
                        { value: 30, label: '30 min' },
                        { value: 60, label: '1 hour' },
                      ].map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setDuration(opt.value)}
                          className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                            duration === opt.value
                              ? 'bg-white text-[#f1592a] shadow-xs'
                              : 'text-gray-600 hover:text-gray-900'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  )}
                  <button
                    onClick={onClose}
                    className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-500 transition-colors cursor-pointer"
                    aria-label="Close modal"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {step === 1 && (
                <div className="flex-1 flex flex-col overflow-y-auto">
                  <div className="flex-1 grid grid-cols-1 sm:grid-cols-[1.25fr_1fr] divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
                    {/* Calendar Side */}
                    <div className="p-5 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-5">
                          <span className="text-base font-bold text-gray-900">
                            {currentMonth.toLocaleDateString('en-US', {
                              month: 'long',
                              year: 'numeric',
                            })}
                          </span>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() =>
                                setCurrentMonth(
                                  (m) => new Date(m.getFullYear(), m.getMonth() - 1, 1)
                                )
                              }
                              className="p-1.5 rounded-full hover:bg-gray-100 text-gray-500 cursor-pointer"
                              aria-label="Previous month"
                            >
                              <ChevronLeft size={16} />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setCurrentMonth(
                                  (m) => new Date(m.getFullYear(), m.getMonth() + 1, 1)
                                )
                              }
                              className="p-1.5 rounded-full hover:bg-gray-100 text-gray-500 cursor-pointer"
                              aria-label="Next month"
                            >
                              <ChevronRight size={16} />
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium text-gray-400 mb-2">
                          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, idx) => (
                            <div key={idx} className="py-1">{d}</div>
                          ))}
                        </div>

                        <div className="grid grid-cols-7 gap-1.5">
                          {calendarDays.map((cell, idx) =>
                            !cell ? (
                              <div key={`empty-${idx}`} />
                            ) : (
                              <button
                                key={cell.key}
                                type="button"
                                disabled={cell.disabled}
                                onClick={() => setSelectedDate(cell.key)}
                                className={`w-9 h-9 mx-auto rounded-full text-xs font-medium flex items-center justify-center transition-all ${
                                  cell.disabled
                                    ? 'bg-gray-50 text-gray-300 cursor-not-allowed'
                                    : selectedDate === cell.key
                                      ? 'bg-[#f1592a] text-white font-bold shadow-md shadow-[#f1592a]/30 cursor-pointer'
                                      : cell.isToday
                                        ? 'bg-orange-50 text-[#f1592a] font-semibold hover:bg-orange-100 cursor-pointer'
                                        : 'text-gray-800 hover:bg-gray-100 cursor-pointer'
                                }`}
                              >
                                {cell.day}
                              </button>
                            )
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-gray-500 mt-5 pt-2">
                        <Globe size={14} className="text-gray-400 shrink-0" />
                        <span>{availability.timezone}</span>
                      </div>
                    </div>

                    {/* Time Slots Side */}
                    <div className="p-5 overflow-y-auto max-h-[380px]">
                      {loadingSlots ? (
                        <div className="flex items-center justify-center h-full min-h-[200px] text-gray-500 text-sm gap-2">
                          <Loader2 size={16} className="animate-spin text-[#f1592a]" />
                          <span>Loading slots...</span>
                        </div>
                      ) : groupedSlots.length === 0 ? (
                        <div className="flex items-center justify-center h-full min-h-[200px] text-center">
                          <p className="text-sm text-gray-500">
                            No available slots for this date. Please choose another date.
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {groupedSlots.map(([period, periodSlots]) => (
                            <div key={period}>
                              <h4 className="text-[11px] font-bold tracking-wider text-gray-500 uppercase mb-2">
                                {period}
                              </h4>
                              <div className="grid grid-cols-2 gap-2">
                                {periodSlots.map((slot) => {
                                  const slotKey = slot.startTime || slot.time
                                  const isSelected =
                                    (selectedSlot?.startTime || selectedSlot?.time) === slotKey
                                  const isAvail = slot.available !== false
                                  return (
                                    <button
                                      key={slotKey}
                                      type="button"
                                      disabled={!isAvail}
                                      onClick={() => setSelectedSlot(slot)}
                                      className={`px-2.5 py-2 rounded-xl text-xs font-semibold border text-center transition-all ${
                                        !isAvail
                                          ? 'border-gray-100 bg-gray-50 text-gray-300 cursor-not-allowed line-through'
                                          : isSelected
                                            ? 'border-[#f1592a] bg-[#f1592a] text-white shadow-sm cursor-pointer'
                                            : 'border-gray-200 bg-white text-gray-800 hover:border-[#f1592a] hover:text-[#f1592a] cursor-pointer'
                                      }`}
                                    >
                                      {slot.label || formatTimeLabel(slotKey)}
                                    </button>
                                  )
                                })}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Bottom Footer */}
                  <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100 bg-white shrink-0">
                    <span className="text-xs sm:text-sm text-gray-500">
                      {selectedSlot
                        ? `${formatReadableDate(selectedDate)} • ${
                            selectedSlot.label || formatTimeLabel(selectedSlot.time)
                          }`
                        : 'Select a time slot to continue'}
                    </span>
                    <button
                      type="button"
                      disabled={!selectedDate || !selectedSlot}
                      onClick={() => setStep(2)}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#f1592a] to-[#ff7a45] text-white font-semibold text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-lg transition-all cursor-pointer"
                    >
                      <span>Next</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-4 overflow-y-auto flex-1">
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-[#f1592a] cursor-pointer"
                    >
                      <ArrowLeft size={16} />
                      <span>Change Date / Time</span>
                    </button>
                    <span className="text-xs font-semibold text-[#f1592a] bg-orange-50 px-3 py-1 rounded-full">
                      {formatReadableDate(selectedDate)} • {selectedSlot?.label || formatTimeLabel(selectedSlot?.time || '')}
                    </span>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                        placeholder="John Doe"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 focus:border-[#f1592a] focus:outline-none text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Work Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                        placeholder="john@company.com"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 focus:border-[#f1592a] focus:outline-none text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Company Name
                      </label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData((p) => ({ ...p, company: e.target.value }))}
                        placeholder="Your Company"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 focus:border-[#f1592a] focus:outline-none text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <CountryPhoneInput
                        id="demo-phone"
                        name="phone"
                        selectedCountry={selectedCountry}
                        onCountryChange={(country) => {
                          setSelectedCountry(country)
                          if (formData.phone) {
                            setPhoneError(validatePhone(formData.phone, country))
                          }
                        }}
                        phoneNumber={formData.phone}
                        onPhoneChange={(val) => {
                          setFormData((p) => ({ ...p, phone: val }))
                          setPhoneError(validatePhone(val, selectedCountry))
                        }}
                        error={phoneError}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Product / Topic
                    </label>
                    {productLocked ? (
                      <input
                        type="text"
                        value={initialProduct}
                        readOnly
                        disabled
                        className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 bg-gray-50 text-sm text-gray-700 cursor-not-allowed"
                      />
                    ) : (
                      <select
                        value={formData.product}
                        onChange={(e) => setFormData((p) => ({ ...p, product: e.target.value }))}
                        required
                        className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 focus:border-[#f1592a] focus:outline-none text-sm bg-white"
                      >
                        <option value="">Select a product</option>
                        {PRODUCT_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      What would you like to cover? (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={formData.notes}
                      onChange={(e) => setFormData((p) => ({ ...p, notes: e.target.value }))}
                      placeholder="Share any specific workflows, team size, or goals..."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 focus:border-[#f1592a] focus:outline-none text-sm"
                    />
                  </div>

                  <TextCaptcha
                    svg={captcha.svg}
                    value={captcha.captchaText}
                    onChange={(val) => {
                      captcha.setCaptchaText(val)
                      setCaptchaError('')
                    }}
                    onRefresh={captcha.refresh}
                    loading={captcha.loading}
                    loadError={captcha.loadError}
                    error={captchaError}
                  />

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#f1592a] to-[#ff7a45] text-white font-semibold text-sm shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        <span>Confirming Booking...</span>
                      </>
                    ) : (
                      <>
                        <span>Confirm Demo Booking</span>
                        <ArrowRight size={16} />
                      </>
                    )}
                  </button>
                </form>
              )}

              {step === 3 && (
                <div className="p-6 md:p-8 py-12 text-center space-y-4 overflow-y-auto flex-1">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 size={36} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Demo Confirmed!</h3>
                  <p className="text-sm text-gray-600 max-w-md mx-auto">
                    Your {duration}-minute demo for <strong>{formData.product}</strong> is scheduled for{' '}
                    <strong>{formatReadableDate(selectedDate)}</strong> at{' '}
                    <strong>{selectedSlot?.label || formatTimeLabel(selectedSlot?.time || '')}</strong> ({availability.timezone}).
                  </p>
                  <p className="text-xs text-gray-500 max-w-md mx-auto">
                    A Google Calendar / Google Meet invite and confirmation email are being sent to{' '}
                    <strong>{formData.email}</strong>.
                  </p>
                  {confirmedBooking?.meetLink && (
                    <a
                      href={confirmedBooking.meetLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition-colors"
                    >
                      <Video size={16} />
                      <span>Join Google Meet Link</span>
                    </a>
                  )}
                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-6 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
