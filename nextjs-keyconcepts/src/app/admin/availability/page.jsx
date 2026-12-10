'use client'

import { useCallback, useEffect, useState } from 'react'
import { useAdminAuth } from '../use-admin-auth'
import { CalendarClock, Plus, Trash2, Save, CheckCircle2, XCircle } from 'lucide-react'
import { toast } from 'sonner'
import '@/styles/theme.css'
import { api, endpoints } from '@/lib/api'
import { inputCls } from '../components/AdminCustomSelect'

const DAYS = [
  { key: '1', label: 'Monday' },
  { key: '2', label: 'Tuesday' },
  { key: '3', label: 'Wednesday' },
  { key: '4', label: 'Thursday' },
  { key: '5', label: 'Friday' },
  { key: '6', label: 'Saturday' },
  { key: '0', label: 'Sunday' },
]

export default function AdminAvailabilityPage() {
  const token = useAdminAuth()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [timezone, setTimezone] = useState('Asia/Kolkata')
  const [minNoticeMinutes, setMinNoticeMinutes] = useState(30)
  const [maxAdvanceDays, setMaxAdvanceDays] = useState(30)
  const [weeklyHours, setWeeklyHours] = useState({
    0: { enabled: false, start: '10:00', end: '18:00' },
    1: { enabled: true, start: '10:00', end: '18:00' },
    2: { enabled: true, start: '10:00', end: '18:00' },
    3: { enabled: true, start: '10:00', end: '18:00' },
    4: { enabled: true, start: '10:00', end: '18:00' },
    5: { enabled: true, start: '10:00', end: '18:00' },
    6: { enabled: true, start: '10:00', end: '18:00' },
  })
  const [blockedDates, setBlockedDates] = useState([])
  const [newBlockedDate, setNewBlockedDate] = useState('')
  const [newBlockedReason, setNewBlockedReason] = useState('')

  const loadAvailability = useCallback(async () => {
    if (!token) return
    setLoading(true)
    try {
      const res = await api.get(endpoints.DEMO_AVAILABILITY, token)
      if (res) {
        setTimezone(res.timezone || 'Asia/Kolkata')
        setMinNoticeMinutes(res.minNoticeMinutes ?? 30)
        setMaxAdvanceDays(res.maxAdvanceDays ?? 30)
        if (res.weeklyHours) setWeeklyHours(res.weeklyHours)
        if (Array.isArray(res.blockedDates)) setBlockedDates(res.blockedDates)
      }
    } catch {
      toast.error('Failed to load demo availability')
    } finally {
      setLoading(false)
    }
  }, [token])

  useEffect(() => {
    loadAvailability()
  }, [loadAvailability])

  const handleSave = async (e) => {
    e.preventDefault()
    if (!token) return
    setSaving(true)
    try {
      await api.put(
        endpoints.DEMO_AVAILABILITY,
        {
          timezone,
          minNoticeMinutes: Number(minNoticeMinutes) || 0,
          maxAdvanceDays: Number(maxAdvanceDays) || 30,
          weeklyHours,
          blockedDates,
        },
        token
      )
      toast.success('Availability settings saved')
      loadAvailability()
    } catch (err) {
      toast.error(err?.message || 'Failed to save availability')
    } finally {
      setSaving(false)
    }
  }

  const addBlockedDate = () => {
    if (!newBlockedDate) return
    if (blockedDates.some((b) => b.date === newBlockedDate)) {
      toast.error('Date is already blocked')
      return
    }
    setBlockedDates((prev) =>
      [...prev, { date: newBlockedDate, reason: newBlockedReason.trim() }].sort((a, b) =>
        a.date.localeCompare(b.date)
      )
    )
    setNewBlockedDate('')
    setNewBlockedReason('')
  }

  return (
    <div className="w-full min-w-0 space-y-6 pb-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#f1592a]/10 flex items-center justify-center">
            <CalendarClock size={16} className="text-[#f1592a]" />
          </div>
          <div>
            <h1 className="text-base font-bold text-foreground leading-tight">Demo Availability</h1>
            <p className="text-xs text-muted-foreground">
              Configure working hours, timezone, and blocked dates for Book a Demo
            </p>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center text-sm text-gray-500">
          Loading availability settings...
        </div>
      ) : (
        <form onSubmit={handleSave} className="space-y-6">
          {/* General Settings */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-xs space-y-4">
            <h2 className="text-sm font-bold text-gray-900">Scheduling Rules</h2>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-muted-foreground uppercase">Timezone</label>
                <input
                  className={inputCls}
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  placeholder="Asia/Kolkata"
                  required
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-muted-foreground uppercase">
                  Min Notice (Minutes)
                </label>
                <input
                  type="number"
                  min={0}
                  className={inputCls}
                  value={minNoticeMinutes}
                  onChange={(e) => setMinNoticeMinutes(e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-muted-foreground uppercase">
                  Max Advance Days
                </label>
                <input
                  type="number"
                  min={1}
                  max={365}
                  className={inputCls}
                  value={maxAdvanceDays}
                  onChange={(e) => setMaxAdvanceDays(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Weekly Hours */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-xs space-y-4">
            <h2 className="text-sm font-bold text-gray-900">Weekly Working Hours</h2>
            <div className="divide-y divide-gray-100">
              {DAYS.map(({ key, label }) => {
                const cfg = weeklyHours[key] || { enabled: false, start: '10:00', end: '18:00' }
                return (
                  <div
                    key={key}
                    className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setWeeklyHours((prev) => ({
                          ...prev,
                          [key]: { ...cfg, enabled: !cfg.enabled },
                        }))
                      }
                      className="flex items-center gap-2.5 text-sm font-semibold text-gray-800 cursor-pointer"
                    >
                      {cfg.enabled ? (
                        <CheckCircle2 size={18} className="text-emerald-600" />
                      ) : (
                        <XCircle size={18} className="text-gray-300" />
                      )}
                      <span className="w-28 text-left">{label}</span>
                    </button>

                    {cfg.enabled ? (
                      <div className="flex items-center gap-2">
                        <input
                          type="time"
                          className={`${inputCls} w-36`}
                          value={cfg.start}
                          onChange={(e) =>
                            setWeeklyHours((prev) => ({
                              ...prev,
                              [key]: { ...cfg, start: e.target.value },
                            }))
                          }
                        />
                        <span className="text-xs text-gray-400">to</span>
                        <input
                          type="time"
                          className={`${inputCls} w-36`}
                          value={cfg.end}
                          onChange={(e) =>
                            setWeeklyHours((prev) => ({
                              ...prev,
                              [key]: { ...cfg, end: e.target.value },
                            }))
                          }
                        />
                      </div>
                    ) : (
                      <span className="text-xs text-gray-400 italic">Unavailable</span>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Blocked Dates */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-xs space-y-4">
            <h2 className="text-sm font-bold text-gray-900">Blocked Dates / Holidays</h2>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="date"
                className={`${inputCls} sm:w-48`}
                value={newBlockedDate}
                onChange={(e) => setNewBlockedDate(e.target.value)}
              />
              <input
                type="text"
                className={`${inputCls} flex-1`}
                value={newBlockedReason}
                onChange={(e) => setNewBlockedReason(e.target.value)}
                placeholder="Reason (optional, e.g. Public Holiday)"
              />
              <button
                type="button"
                onClick={addBlockedDate}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-gray-900 text-white hover:bg-gray-800 cursor-pointer"
              >
                <Plus size={14} /> Block Date
              </button>
            </div>

            {blockedDates.length > 0 ? (
              <div className="divide-y divide-gray-100 border border-gray-100 rounded-xl overflow-hidden">
                {blockedDates.map((item) => (
                  <div key={item.date} className="px-4 py-2.5 flex items-center justify-between bg-gray-50/50">
                    <div>
                      <span className="text-sm font-semibold text-gray-800">{item.date}</span>
                      {item.reason && (
                        <span className="text-xs text-gray-500 ml-2">— {item.reason}</span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setBlockedDates((prev) => prev.filter((b) => b.date !== item.date))
                      }
                      className="text-red-500 hover:text-red-700 p-1 cursor-pointer"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-gray-400">No blocked dates configured.</p>
            )}
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold bg-[#f1592a] text-white hover:bg-[#f1592a]/90 shadow-sm disabled:opacity-50 cursor-pointer"
            >
              <Save size={16} />
              <span>{saving ? 'Saving...' : 'Save Availability'}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
