'use client'

import { useCallback, useEffect, useState } from 'react'
import { useAdminAuth } from '../use-admin-auth'
import {
  CalendarCheck,
  RefreshCw,
  Pencil,
  Trash2,
  CalendarClock,
  Ban,
  Video,
  History,
  X,
} from 'lucide-react'
import { toast } from 'sonner'
import '@/styles/theme.css'
import { api, endpoints } from '@/lib/api'
import { AdminCustomSelect, inputCls } from '../components/AdminCustomSelect'
import { AdminTable } from '../components/AdminTable'

const DeliveryBadge = ({ label, status, error }) => {
  const styles =
    status === 'sent'
      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
      : status === 'failed'
        ? 'bg-red-50 text-red-700 border-red-200'
        : 'bg-amber-50 text-amber-700 border-amber-200'
  return (
    <span
      title={error || `${label}: ${status}`}
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium border ${styles}`}
    >
      {label}: {status}
    </span>
  )
}

const BookingStatusBadge = ({ status }) => {
  const styles =
    status === 'confirmed'
      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
      : status === 'rescheduled'
        ? 'bg-blue-50 text-blue-700 border-blue-200'
        : 'bg-red-50 text-red-600 border-red-200'
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border capitalize ${styles}`}>
      {status}
    </span>
  )
}

export default function AdminDemoBookingsPage() {
  const token = useAdminAuth()
  const [q, setQ] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(10)
  const [sort, setSort] = useState('-createdAt')
  const [loading, setLoading] = useState(false)
  const [bookings, setBookings] = useState({ data: [], total: 0, page: 1, totalPages: 1 })

  // Action modal: 'edit' | 'reschedule' | 'cancel' | 'delete' | 'audit' | null
  const [modalMode, setModalMode] = useState(null)
  const [activeBooking, setActiveBooking] = useState(null)
  const [reason, setReason] = useState('')
  const [submitting, setSubmitting] = useState(false)

  // Edit fields
  const [editForm, setEditForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    product: '',
    notes: '',
  })

  // Reschedule fields
  const [reschedForm, setReschedForm] = useState({
    date: '',
    startTime: '',
    durationMinutes: '30',
  })
  const [reschedSlots, setReschedSlots] = useState([])

  const loadBookings = useCallback(async () => {
    if (!token) return
    setLoading(true)
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(limit),
        sort,
      })
      if (q) params.set('q', q)
      if (statusFilter) params.set('status', statusFilter)

      const res = await api.get(`${endpoints.DEMO_BOOKINGS}?${params.toString()}`, token)
      setBookings(res)
    } catch {
      toast.error('Failed to load demo bookings')
    } finally {
      setLoading(false)
    }
  }, [token, page, limit, q, sort, statusFilter])

  useEffect(() => {
    loadBookings()
  }, [loadBookings])

  // Load slots for reschedule
  useEffect(() => {
    if (modalMode !== 'reschedule' || !reschedForm.date || !activeBooking) return
    api
      .get(
        `${endpoints.DEMO_BOOKING_SLOTS}?date=${reschedForm.date}&duration=${reschedForm.durationMinutes}&excludeBookingId=${activeBooking._id}`
      )
      .then((res) => setReschedSlots(Array.isArray(res?.slots) ? res.slots : []))
      .catch(() => setReschedSlots([]))
  }, [modalMode, reschedForm.date, reschedForm.durationMinutes, activeBooking])

  const openActionModal = (mode, booking) => {
    setActiveBooking(booking)
    setModalMode(mode)
    setReason('')
    if (mode === 'edit') {
      setEditForm({
        name: booking.name || '',
        email: booking.email || '',
        phone: booking.phone || '',
        company: booking.company || '',
        product: booking.product || '',
        notes: booking.notes || '',
      })
    } else if (mode === 'reschedule') {
      setReschedForm({
        date: booking.date || '',
        startTime: booking.startTime || '',
        durationMinutes: String(booking.durationMinutes || 30),
      })
    }
  }

  const closeModal = () => {
    setModalMode(null)
    setActiveBooking(null)
    setReason('')
  }

  const handleActionSubmit = async (e) => {
    e.preventDefault()
    if (!token || !activeBooking) return
    if (modalMode !== 'audit' && !reason.trim()) {
      toast.error('Audit reason is required')
      return
    }

    setSubmitting(true)
    try {
      if (modalMode === 'edit') {
        await api.patch(endpoints.DEMO_BOOKING_BY_ID(activeBooking._id), { ...editForm, reason }, token)
        toast.success('Booking updated')
      } else if (modalMode === 'reschedule') {
        await api.post(
          endpoints.DEMO_BOOKING_RESCHEDULE(activeBooking._id),
          {
            date: reschedForm.date,
            startTime: reschedForm.startTime,
            durationMinutes: Number(reschedForm.durationMinutes),
            reason,
          },
          token
        )
        toast.success('Booking rescheduled; calendar & email updates triggered')
      } else if (modalMode === 'cancel') {
        await api.post(endpoints.DEMO_BOOKING_CANCEL(activeBooking._id), { reason }, token)
        toast.success('Booking cancelled; calendar & email updates triggered')
      } else if (modalMode === 'delete') {
        await api.delete(
          `${endpoints.DEMO_BOOKING_BY_ID(activeBooking._id)}?reason=${encodeURIComponent(reason)}`,
          token
        )
        toast.success('Booking deleted')
      }
      closeModal()
      loadBookings()
    } catch (err) {
      toast.error(err?.message || 'Action failed')
    } finally {
      setSubmitting(false)
    }
  }

  const handleRetry = async (booking) => {
    if (!token) return
    try {
      await api.post(endpoints.DEMO_BOOKING_RETRY(booking._id), { reason: 'Admin manual retry' }, token)
      toast.success('Retry completed')
      loadBookings()
    } catch (err) {
      toast.error(err?.message || 'Retry failed')
    }
  }

  const columns = [
    { key: 'client', label: 'Client' },
    { key: 'product', label: 'Product' },
    { key: 'slot', label: 'Scheduled Slot' },
    { key: 'status', label: 'Status' },
    { key: 'delivery', label: 'Calendar / Emails' },
    { key: 'actions', label: 'Actions' },
  ]

  return (
    <div className="w-full min-w-0 space-y-4 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#f1592a]/10 flex items-center justify-center">
            <CalendarCheck size={16} className="text-[#f1592a]" />
          </div>
          <div>
            <h1 className="text-base font-bold text-foreground leading-tight">Demo Bookings</h1>
            <p className="text-xs text-muted-foreground">{bookings.total} total bookings</p>
          </div>
        </div>

        <div className="w-44">
          <AdminCustomSelect
            value={statusFilter}
            onChange={(val) => {
              setStatusFilter(val)
              setPage(1)
            }}
            options={[
              { value: '', label: 'All Statuses' },
              { value: 'confirmed', label: 'Confirmed' },
              { value: 'rescheduled', label: 'Rescheduled' },
              { value: 'cancelled', label: 'Cancelled' },
            ]}
          />
        </div>
      </div>

      <AdminTable
        title="All Demo Bookings"
        total={bookings.total}
        columns={columns}
        data={bookings.data}
        loading={loading}
        loadingMessage="Loading demo bookings..."
        emptyIcon={CalendarCheck}
        emptyMessage="No demo bookings found."
        search={{
          value: q,
          onChange: (value) => {
            setQ(value)
            setPage(1)
          },
          placeholder: 'Search client, email, company...',
        }}
        sort={{
          value: sort,
          onChange: (value) => {
            setSort(value)
            setPage(1)
          },
          options: [
            { value: '-createdAt', label: 'Newest First' },
            { value: 'startDateTime', label: 'Upcoming Slot' },
            { value: '-startDateTime', label: 'Latest Slot' },
          ],
        }}
        page={page}
        totalPages={bookings.totalPages}
        limit={limit}
        onPageChange={setPage}
        onLimitChange={(value) => {
          setLimit(value)
          setPage(1)
        }}
        renderRow={(b) => {
          const needsRetry =
            b.calendarStatus !== 'sent' ||
            b.clientEmailStatus !== 'sent' ||
            b.salesEmailStatus !== 'sent'
          return (
            <tr key={b._id} className="hover:bg-orange-50/30 transition-colors">
              <td className="px-4 py-3 text-xs sm:text-sm">
                <div className="font-semibold text-gray-900">{b.name}</div>
                <div className="text-xs text-gray-500">{b.email}</div>
                {b.company && <div className="text-xs text-gray-400">{b.company}</div>}
              </td>
              <td className="px-4 py-3 text-xs sm:text-sm text-gray-700 whitespace-nowrap">
                {b.product}
              </td>
              <td className="px-4 py-3 text-xs sm:text-sm text-gray-700 whitespace-nowrap">
                <div className="font-medium">
                  {b.date} • {b.startTime} ({b.durationMinutes}m)
                </div>
                <div className="text-xs text-gray-400">{b.timezone}</div>
                {b.meetLink && (
                  <a
                    href={b.meetLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-[#f1592a] hover:underline mt-0.5"
                  >
                    <Video size={12} /> Meet Link
                  </a>
                )}
              </td>
              <td className="px-4 py-3 whitespace-nowrap">
                <BookingStatusBadge status={b.status} />
              </td>
              <td className="px-4 py-3">
                <div className="flex flex-wrap gap-1">
                  <DeliveryBadge label="Cal" status={b.calendarStatus} error={b.calendarError} />
                  <DeliveryBadge label="Client" status={b.clientEmailStatus} error={b.clientEmailError} />
                  <DeliveryBadge label="Sales" status={b.salesEmailStatus} error={b.salesEmailError} />
                </div>
              </td>
              <td className="px-4 py-3 whitespace-nowrap">
                <div className="flex items-center gap-1.5">
                  {needsRetry && (
                    <button
                      title="Retry pending/failed deliveries"
                      onClick={() => handleRetry(b)}
                      className="h-7 w-7 rounded-md text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200 flex items-center justify-center cursor-pointer"
                    >
                      <RefreshCw size={13} />
                    </button>
                  )}
                  <button
                    title="Edit details"
                    onClick={() => openActionModal('edit', b)}
                    className="h-7 w-7 rounded-md text-blue-600 bg-blue-50 hover:bg-blue-100 border border-blue-200 flex items-center justify-center cursor-pointer"
                  >
                    <Pencil size={13} />
                  </button>
                  {b.status !== 'cancelled' && (
                    <>
                      <button
                        title="Reschedule"
                        onClick={() => openActionModal('reschedule', b)}
                        className="h-7 w-7 rounded-md text-indigo-600 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 flex items-center justify-center cursor-pointer"
                      >
                        <CalendarClock size={13} />
                      </button>
                      <button
                        title="Cancel booking"
                        onClick={() => openActionModal('cancel', b)}
                        className="h-7 w-7 rounded-md text-orange-600 bg-orange-50 hover:bg-orange-100 border border-orange-200 flex items-center justify-center cursor-pointer"
                      >
                        <Ban size={13} />
                      </button>
                    </>
                  )}
                  <button
                    title="Audit log"
                    onClick={() => openActionModal('audit', b)}
                    className="h-7 w-7 rounded-md text-gray-600 bg-gray-50 hover:bg-gray-100 border border-gray-200 flex items-center justify-center cursor-pointer"
                  >
                    <History size={13} />
                  </button>
                  <button
                    title="Delete booking"
                    onClick={() => openActionModal('delete', b)}
                    className="h-7 w-7 rounded-md text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 flex items-center justify-center cursor-pointer"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </td>
            </tr>
          )
        }}
      />

      {/* Action Modal */}
      {modalMode && activeBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-sm font-bold text-gray-900 capitalize">
                {modalMode === 'audit' ? 'Audit Trail' : `${modalMode} Demo Booking`} — {activeBooking.name}
              </h3>
              <button onClick={closeModal} className="text-gray-400 hover:text-gray-700 cursor-pointer">
                <X size={18} />
              </button>
            </div>

            {modalMode === 'audit' ? (
              <div className="p-6 max-h-96 overflow-y-auto space-y-3">
                {(activeBooking.auditLogs || []).length === 0 ? (
                  <p className="text-sm text-gray-500">No audit entries.</p>
                ) : (
                  [...(activeBooking.auditLogs || [])].reverse().map((log, i) => (
                    <div key={i} className="p-3 rounded-xl bg-gray-50 border border-gray-100 text-xs space-y-1">
                      <div className="flex items-center justify-between font-semibold text-gray-900">
                        <span className="uppercase">{log.action}</span>
                        <span className="text-gray-400 font-normal">
                          {new Date(log.timestamp).toLocaleString()}
                        </span>
                      </div>
                      <div className="text-gray-600">By: {log.performedBy}</div>
                      {log.reason && <div className="text-gray-700">Reason: {log.reason}</div>}
                    </div>
                  ))
                )}
              </div>
            ) : (
              <form onSubmit={handleActionSubmit} className="p-6 space-y-4">
                {modalMode === 'edit' && (
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      className={inputCls}
                      placeholder="Name"
                      value={editForm.name}
                      onChange={(e) => setEditForm((p) => ({ ...p, name: e.target.value }))}
                      required
                    />
                    <input
                      className={inputCls}
                      placeholder="Email"
                      type="email"
                      value={editForm.email}
                      onChange={(e) => setEditForm((p) => ({ ...p, email: e.target.value }))}
                      required
                    />
                    <input
                      className={inputCls}
                      placeholder="Phone"
                      value={editForm.phone}
                      onChange={(e) => setEditForm((p) => ({ ...p, phone: e.target.value }))}
                    />
                    <input
                      className={inputCls}
                      placeholder="Company"
                      value={editForm.company}
                      onChange={(e) => setEditForm((p) => ({ ...p, company: e.target.value }))}
                    />
                    <input
                      className={`${inputCls} col-span-2`}
                      placeholder="Product"
                      value={editForm.product}
                      onChange={(e) => setEditForm((p) => ({ ...p, product: e.target.value }))}
                    />
                    <textarea
                      className={`${inputCls} col-span-2`}
                      rows={2}
                      placeholder="Notes"
                      value={editForm.notes}
                      onChange={(e) => setEditForm((p) => ({ ...p, notes: e.target.value }))}
                    />
                  </div>
                )}

                {modalMode === 'reschedule' && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="date"
                        className={inputCls}
                        value={reschedForm.date}
                        onChange={(e) => setReschedForm((p) => ({ ...p, date: e.target.value }))}
                        required
                      />
                      <AdminCustomSelect
                        value={reschedForm.durationMinutes}
                        onChange={(val) => setReschedForm((p) => ({ ...p, durationMinutes: val }))}
                        options={[
                          { value: '30', label: '30 Minutes' },
                          { value: '60', label: '1 Hour' },
                        ]}
                      />
                    </div>
                    <select
                      className={inputCls}
                      value={reschedForm.startTime}
                      onChange={(e) => setReschedForm((p) => ({ ...p, startTime: e.target.value }))}
                      required
                    >
                      <option value="">Select available slot...</option>
                      {reschedSlots
                        .filter((s) => s.available !== false)
                        .map((s) => (
                          <option key={s.startTime} value={s.startTime}>
                            {s.label || s.startTime}
                          </option>
                        ))}
                    </select>
                  </div>
                )}

                {modalMode === 'cancel' && (
                  <p className="text-sm text-gray-600">
                    Cancelling will delete the Google Calendar invite and send cancellation emails to{' '}
                    <strong>{activeBooking.email}</strong> and the sales team.
                  </p>
                )}

                {modalMode === 'delete' && (
                  <p className="text-sm text-red-600">
                    Permanently delete this booking record? (Any active Google Calendar invite will also be removed.)
                  </p>
                )}

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Audit Reason <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows={2}
                    required
                    className={inputCls}
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder="Explain why this change is being made..."
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-4 py-2 rounded-lg text-xs font-semibold text-gray-600 hover:bg-gray-100 cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-5 py-2 rounded-lg text-xs font-semibold bg-[#f1592a] text-white hover:bg-[#f1592a]/90 disabled:opacity-50 cursor-pointer"
                  >
                    {submitting ? 'Processing...' : 'Confirm'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
