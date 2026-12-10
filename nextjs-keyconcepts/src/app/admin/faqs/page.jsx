'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useAdminAuth } from '../use-admin-auth'
import { HelpCircle, Pencil, Trash2, Plus, X } from 'lucide-react'
import { toast } from 'sonner'
import '@/styles/theme.css'
import { api, endpoints } from '@/lib/api'
import { showConfirmModal } from '@/components/info-modal'
import { AdminCustomSelect, inputCls } from '../components/AdminCustomSelect'
import { AdminTable } from '../components/AdminTable'

const initialFaq = {
  question: '',
  answer: '',
  category: '',
  order: '0',
  status: 'active',
}

const Field = ({ label, children }) => (
  <div className="flex flex-col gap-1">
    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
      {label}
    </label>
    {children}
  </div>
)

const StatusBadge = ({ status }) =>
  status === 'active' ? (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/80 shadow-2xs">
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
      Active
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-50 text-red-600 border border-red-200/80 shadow-2xs">
      <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
      Inactive
    </span>
  )

export default function AdminFaqsPage() {
  const token = useAdminAuth()
  const [q, setQ] = useState('')
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(10)
  const [sort, setSort] = useState('order -createdAt')
  const [loading, setLoading] = useState(false)
  const [faqs, setFaqs] = useState({ data: [], total: 0, page: 1, totalPages: 1 })
  const [form, setForm] = useState(initialFaq)
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [formVisible, setFormVisible] = useState(false)
  const formRef = useRef(null)

  const toggleForm = () => {
    if (showForm) {
      setFormVisible(false)
      setTimeout(() => setShowForm(false), 320)
    } else {
      setShowForm(true)
      requestAnimationFrame(() => requestAnimationFrame(() => setFormVisible(true)))
    }
  }

  const loadFaqs = useCallback(async () => {
    if (!token) return
    setLoading(true)
    try {
      const res = await api.get(
        `${endpoints.FAQS}?page=${page}&limit=${limit}&q=${encodeURIComponent(q)}&sort=${encodeURIComponent(sort)}`,
        token
      )
      setFaqs(res)
    } catch (err) {
      toast.error('Failed to load FAQs')
    } finally {
      setLoading(false)
    }
  }, [token, page, q, limit, sort])

  useEffect(() => {
    loadFaqs()
  }, [loadFaqs])

  const saveFaq = async (e) => {
    e.preventDefault()
    if (!token) return

    const payload = {
      ...form,
      order: Number(form.order) || 0,
    }

    try {
      if (editingId) {
        await api.put(endpoints.FAQ_BY_ID(editingId), payload, token)
        toast.success('FAQ updated successfully')
      } else {
        await api.post(endpoints.FAQS, payload, token)
        toast.success('FAQ created successfully')
      }

      setEditingId(null)
      setForm(initialFaq)
      setFormVisible(false)
      setTimeout(() => setShowForm(false), 320)
      loadFaqs()
    } catch (err) {
      toast.error(err?.message || 'Failed to save FAQ')
    }
  }

  const sortOptions = [
    { value: 'order -createdAt', label: 'Display Order' },
    { value: '-createdAt', label: 'Newest First' },
    { value: 'createdAt', label: 'Oldest First' },
    { value: 'question', label: 'Question A-Z' },
    { value: '-question', label: 'Question Z-A' },
  ]

  const columns = [
    { key: 'question', label: 'Question' },
    { key: 'category', label: 'Category' },
    { key: 'order', label: 'Order' },
    { key: 'status', label: 'Status' },
    { key: 'actions', label: 'Actions' },
  ]

  return (
    <div className="w-full min-w-0 space-y-4 pb-8">
      <div className="shrink-0 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#f1592a]/10 flex items-center justify-center">
            <HelpCircle size={16} className="text-[#f1592a]" />
          </div>
          <div>
            <h1 className="text-base font-bold text-foreground leading-tight">FAQs</h1>
            <p className="text-xs text-muted-foreground">{faqs.total} total FAQs</p>
          </div>
        </div>

        <button
          onClick={() => {
            if (showForm && editingId) {
              setEditingId(null)
              setForm(initialFaq)
              if (!showForm) toggleForm()
            } else {
              toggleForm()
            }
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all duration-200 bg-[#f1592a] text-white hover:bg-[#f1592a]/90 shadow-sm shadow-[#f1592a]/20"
        >
          <Plus size={14} /> Add FAQ
        </button>
      </div>

      {showForm && (
        <div
          ref={formRef}
          style={{
            overflow: 'hidden',
            maxHeight: formVisible ? '2200px' : '0px',
            opacity: formVisible ? 1 : 0,
            transform: formVisible ? 'translateY(0)' : 'translateY(-12px)',
            transition: 'max-height 0.35s cubic-bezier(0.4,0,0.2,1), opacity 0.3s ease, transform 0.3s ease',
          }}
        >
          <form
            onSubmit={saveFaq}
            className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-orange-50 to-white">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-sm bg-[#f1592a]/10 flex items-center justify-center">
                  <HelpCircle size={16} className="text-[#f1592a]" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-foreground">
                    {editingId ? 'Edit FAQ' : 'Create New FAQ'}
                  </h2>
                  <p className="text-xs text-muted-foreground">Manage frequently asked questions</p>
                </div>
              </div>
              <button
                type="button"
                onClick={toggleForm}
                className="w-7 h-7 rounded-sm flex items-center justify-center hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
              >
                <X size={14} />
              </button>
            </div>

            <div className="p-6 grid gap-4">
              <Field label="Question">
                <input
                  className={inputCls}
                  value={form.question}
                  onChange={(e) => setForm((p) => ({ ...p, question: e.target.value }))}
                  placeholder="e.g. What does Key Concepts specialise in?"
                  required
                />
              </Field>

              <Field label="Answer">
                <textarea
                  className={inputCls}
                  rows={4}
                  value={form.answer}
                  onChange={(e) => setForm((p) => ({ ...p, answer: e.target.value }))}
                  placeholder="Detailed answer..."
                  required
                />
              </Field>

              <div className="grid md:grid-cols-3 gap-4">
                <Field label="Category (optional)">
                  <input
                    className={inputCls}
                    value={form.category}
                    onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                    placeholder="e.g. General, AI, ERP"
                  />
                </Field>
                <Field label="Display Order">
                  <input
                    type="number"
                    className={inputCls}
                    value={form.order}
                    onChange={(e) => setForm((p) => ({ ...p, order: e.target.value }))}
                  />
                </Field>
                <Field label="Status">
                  <AdminCustomSelect
                    value={form.status}
                    onChange={(val) => setForm((p) => ({ ...p, status: val }))}
                    options={[
                      { value: 'active', label: 'Active' },
                      { value: 'inactive', label: 'Inactive' },
                    ]}
                  />
                </Field>
              </div>
            </div>

            <div className="px-6 py-4 bg-gray-50/70 border-t border-gray-200 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={toggleForm}
                className="px-4 py-2 rounded-sm text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-sm text-sm font-semibold bg-[#f1592a] text-white hover:bg-[#f1592a]/90 transition-colors shadow-sm shadow-[#f1592a]/20"
              >
                {editingId ? 'Update FAQ' : 'Create FAQ'}
              </button>
            </div>
          </form>
        </div>
      )}

      <AdminTable
        title="All FAQs"
        total={faqs.total}
        columns={columns}
        data={faqs.data}
        loading={loading}
        loadingMessage="Loading FAQs..."
        emptyIcon={HelpCircle}
        emptyMessage="No FAQs found."
        search={{
          value: q,
          onChange: (value) => {
            setQ(value)
            setPage(1)
          },
          placeholder: 'Search FAQs...',
        }}
        sort={{
          value: sort,
          onChange: (value) => {
            setSort(value)
            setPage(1)
          },
          options: sortOptions,
        }}
        page={page}
        totalPages={faqs.totalPages}
        limit={limit}
        onPageChange={setPage}
        onLimitChange={(value) => {
          setLimit(value)
          setPage(1)
        }}
        renderRow={(item) => (
          <tr key={item._id} className="hover:bg-orange-50/30 transition-colors duration-150 group">
            <td className="px-4 py-3 font-semibold text-gray-900 text-xs sm:text-sm max-w-md truncate">
              {item.question}
            </td>
            <td className="px-4 py-3 text-gray-600 text-xs sm:text-sm whitespace-nowrap">
              {item.category || '-'}
            </td>
            <td className="px-4 py-3 text-gray-600 text-xs sm:text-sm whitespace-nowrap">
              {item.order ?? 0}
            </td>
            <td className="px-4 py-3 whitespace-nowrap">
              <StatusBadge status={item.status} />
            </td>
            <td className="px-4 py-3 whitespace-nowrap">
              <div className="flex items-center gap-2">
                <button
                  title="Edit FAQ"
                  onClick={() => {
                    setEditingId(item._id)
                    setForm({
                      question: item.question || '',
                      answer: item.answer || '',
                      category: item.category || '',
                      order: String(item.order ?? 0),
                      status: item.status || 'active',
                    })
                    if (!showForm) {
                      setShowForm(true)
                      requestAnimationFrame(() => requestAnimationFrame(() => setFormVisible(true)))
                    }
                  }}
                  className="h-7 w-7 rounded-md text-blue-600 bg-blue-50 hover:bg-blue-100 border border-blue-200/60 transition-all flex items-center justify-center shadow-2xs"
                >
                  <Pencil size={13} />
                </button>
                <button
                  title="Delete FAQ"
                  onClick={async () => {
                    const confirmed = await showConfirmModal(
                      `Are you sure you want to delete this FAQ?`,
                      { title: 'Delete FAQ' }
                    )
                    if (!confirmed) return
                    try {
                      await api.delete(endpoints.FAQ_BY_ID(item._id), token)
                      toast.success('FAQ deleted successfully')
                      loadFaqs()
                    } catch (err) {
                      toast.error(err?.message || 'Failed to delete FAQ')
                    }
                  }}
                  className="h-7 w-7 rounded-md text-red-600 bg-red-50 hover:bg-red-100 border border-red-200/60 transition-all flex items-center justify-center shadow-2xs"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </td>
          </tr>
        )}
      />
    </div>
  )
}
