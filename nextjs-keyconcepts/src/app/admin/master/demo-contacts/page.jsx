'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useAdminAuth } from '../../use-admin-auth'
import {
  UserPlus,
  Plus,
  Pencil,
  Trash2,
  X,
  Loader2,
} from 'lucide-react'
import { toast } from 'sonner'
import '@/styles/theme.css'
import { api, endpoints } from '@/lib/api'
import { DEMO_PRODUCTS } from '@/lib/demo-products'
import { AdminTable } from '../../components/AdminTable'
import { AdminCustomSelect, inputCls } from '../../components/AdminCustomSelect'

const columns = [
  { key: 'name', label: 'Contact Name' },
  { key: 'email', label: 'Email' },
  { key: 'phone', label: 'Phone Number' },
  { key: 'role', label: 'Role' },
  { key: 'products', label: 'Products' },
  { key: 'status', label: 'Status' },
  { key: 'actions', label: 'Actions' },
]

const initialForm = {
  name: '',
  email: '',
  phone: '',
  role: '',
  products: [],
  isActive: true,
}

const initialFilters = {
  product: '',
  status: '',
  role: '',
}

const sortOptions = [
  { value: '-createdAt', label: 'Newest First' },
  { value: 'createdAt', label: 'Oldest First' },
  { value: 'name', label: 'Name A-Z' },
  { value: '-name', label: 'Name Z-A' },
]

export default function AdminDemoContactsPage() {
  const token = useAdminAuth()
  const [q, setQ] = useState('')
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(10)
  const [sort, setSort] = useState('-createdAt')
  const [loading, setLoading] = useState(false)
  const [contacts, setContacts] = useState({
    data: [],
    total: 0,
    page: 1,
    totalPages: 1,
  })
  const [refreshKey, setRefreshKey] = useState(0)

  const [filters, setFilters] = useState(initialFilters)
  const [showAdvanceFilter, setShowAdvanceFilter] = useState(false)

  const formRef = useRef(null)
  const [showForm, setShowForm] = useState(false)
  const [formVisible, setFormVisible] = useState(false)
  const [editingContact, setEditingContact] = useState(null)
  const [formData, setFormData] = useState(initialForm)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [deleteModalContact, setDeleteModalContact] = useState(null)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    let ignore = false
    if (!token) return

    const queryParams = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      sort: sort || '-createdAt',
      search: q || '',
      product: filters.product || '',
      role: filters.role || '',
      ...(filters.status === 'active' ? { isActive: 'true' } : {}),
      ...(filters.status === 'inactive' ? { isActive: 'false' } : {}),
    })

    const timer = setTimeout(() => {
      if (!ignore) setLoading(true)
    }, 0)

    api
      .get(`${endpoints.DEMO_CONTACTS}?${queryParams.toString()}`, token)
      .then((res) => {
        if (!ignore && res) {
          const list = res.data || (Array.isArray(res) ? res : [])
          const totalCount = res.total ?? list.length
          const pagesCount = res.totalPages ?? (Math.ceil(totalCount / limit) || 1)
          setContacts({
            data: list,
            total: totalCount,
            page: res.page ?? page,
            totalPages: pagesCount,
          })
        }
      })
      .catch((err) => {
        if (!ignore) toast.error(err?.message || 'Failed to load demo contacts')
      })
      .finally(() => {
        if (!ignore) setLoading(false)
      })

    return () => {
      ignore = true
      clearTimeout(timer)
    }
  }, [token, page, q, limit, sort, filters, refreshKey])

  const triggerReload = () => setRefreshKey((prev) => prev + 1)

  const filterFields = useMemo(
    () => [
      {
        key: 'product',
        label: 'Product',
        type: 'select',
        placeholder: '--Select Product--',
        options: [
          { value: '', label: '--All Products--' },
          ...DEMO_PRODUCTS.map((product) => ({ value: product, label: product })),
        ],
      },
      {
        key: 'status',
        label: 'Status',
        type: 'select',
        placeholder: '--Select Status--',
        options: [
          { value: '', label: '--All Status--' },
          { value: 'active', label: 'Active' },
          { value: 'inactive', label: 'Inactive' },
        ],
      },
      {
        key: 'role',
        label: 'Role / Designation',
        type: 'text',
        placeholder: 'e.g. Product Specialist',
      },
    ],
    []
  )

  const handleCloseForm = () => {
    setFormVisible(false)
    setTimeout(() => {
      setShowForm(false)
      setEditingContact(null)
      setFormData(initialForm)
    }, 320)
  }

  const handleOpenCreate = () => {
    if (showForm && !editingContact) {
      handleCloseForm()
    } else {
      setEditingContact(null)
      setFormData(initialForm)
      if (!showForm) {
        setShowForm(true)
        requestAnimationFrame(() => requestAnimationFrame(() => setFormVisible(true)))
      }
    }
  }

  const handleOpenEdit = (contact) => {
    setEditingContact(contact)
    setFormData({
      name: contact.name || '',
      email: contact.email || '',
      phone: contact.phone || '',
      role: contact.role || '',
      products: Array.isArray(contact.products) ? contact.products : [],
      isActive: contact.isActive ?? true,
    })
    if (!showForm) {
      setShowForm(true)
      requestAnimationFrame(() => requestAnimationFrame(() => setFormVisible(true)))
    }
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }, 60)
  }

  const toggleProduct = (product) => {
    setFormData((prev) => {
      const has = prev.products.includes(product)
      return {
        ...prev,
        products: has ? prev.products.filter((item) => item !== product) : [...prev.products, product],
      }
    })
  }

  const handleSubmitForm = async (e) => {
    e.preventDefault()
    if (!token) return

    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.role.trim()) {
      toast.error('All fields are required')
      return
    }
    if (!formData.products.length) {
      toast.error('Assign at least one product')
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email.trim())) {
      toast.error('Please enter a valid email address')
      return
    }

    const phoneRegex = /^[0-9]{10}$/
    if (!phoneRegex.test(formData.phone.trim())) {
      toast.error('Please provide a valid 10-digit phone number')
      return
    }

    setIsSubmitting(true)
    try {
      if (editingContact) {
        const res = await api.patch(endpoints.DEMO_CONTACT_BY_ID(editingContact._id), formData, token)
        toast.success(res?.message || 'Demo contact updated successfully')
      } else {
        const res = await api.post(endpoints.DEMO_CONTACTS, formData, token)
        toast.success(res?.message || 'Demo contact created successfully')
      }
      handleCloseForm()
      triggerReload()
    } catch (err) {
      toast.error(err?.message || 'Failed to save demo contact')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleToggleStatus = async (contact) => {
    if (!token) return
    const nextStatus = !contact.isActive
    try {
      await api.patch(endpoints.DEMO_CONTACT_BY_ID(contact._id), { isActive: nextStatus }, token)
      toast.success(`Demo contact marked as ${nextStatus ? 'Active' : 'Inactive'}`)
      triggerReload()
    } catch (err) {
      toast.error(err?.message || 'Failed to update status')
    }
  }

  const handleConfirmDelete = async () => {
    if (!token || !deleteModalContact) return
    setIsDeleting(true)
    try {
      const res = await api.delete(endpoints.DEMO_CONTACT_BY_ID(deleteModalContact._id), token)
      toast.success(res?.message || 'Demo contact deleted successfully')
      setDeleteModalContact(null)
      triggerReload()
    } catch (err) {
      toast.error(err?.message || 'Failed to delete demo contact')
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div className="w-full min-w-0 space-y-4 pb-8">
      <div className="shrink-0 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#f1592a]/10 flex items-center justify-center">
            <UserPlus size={16} className="text-[#f1592a]" />
          </div>
          <div>
            <h1 className="text-base font-bold text-foreground leading-tight">Demo Contacts</h1>
            <p className="text-xs text-muted-foreground">
              Total {contacts.total} contacts - notification emails go to people assigned to the booked product
            </p>
          </div>
        </div>

        <button
          onClick={handleOpenCreate}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all duration-200 bg-[#f1592a] text-white hover:bg-[#f1592a]/90 shadow-sm shadow-[#f1592a]/20 cursor-pointer"
        >
          {showForm && !editingContact ? (
            <>
              <X size={14} /> Close Form
            </>
          ) : (
            <>
              <Plus size={14} /> Add Demo Contact
            </>
          )}
        </button>
      </div>

      {showForm && (
        <div
          ref={formRef}
          className={`shrink-0 overflow-hidden transition-all duration-300 ease-in-out ${
            formVisible ? 'max-h-[900px] opacity-100 translate-y-0' : 'max-h-0 opacity-0 -translate-y-3'
          }`}
        >
          <form
            onSubmit={handleSubmitForm}
            className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm"
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-200 bg-gradient-to-r from-orange-50 to-white">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-[#f1592a]/10 flex items-center justify-center">
                  <UserPlus size={15} className="text-[#f1592a]" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-foreground">
                    {editingContact ? 'Edit Demo Contact' : 'Create New Demo Contact'}
                  </h2>
                  <p className="text-[11px] text-muted-foreground">
                    {editingContact
                      ? 'Update contact details and assigned products'
                      : 'Add a person who should receive demo booking notifications'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCloseForm}
                className="w-7 h-7 rounded-md flex items-center justify-center hover:bg-gray-100 transition-colors text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X size={14} />
              </button>
            </div>

            <div className="p-4 sm:p-5 space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-gray-700">
                    Contact Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                    className={inputCls}
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-gray-700">
                    Role / Designation <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Product Specialist"
                    value={formData.role}
                    onChange={(e) => setFormData((p) => ({ ...p, role: e.target.value }))}
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-gray-700">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                    className={inputCls}
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-gray-700">
                    Phone Number (10 digits) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 9876543210"
                    maxLength={10}
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, phone: e.target.value.replace(/\D/g, '') }))
                    }
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-gray-700">
                  Assigned Products <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {DEMO_PRODUCTS.map((product) => (
                    <label
                      key={product}
                      className="flex items-center gap-2 cursor-pointer select-none rounded-lg border border-gray-200 px-3 py-2 hover:border-[#f1592a]/40"
                    >
                      <input
                        type="checkbox"
                        checked={formData.products.includes(product)}
                        onChange={() => toggleProduct(product)}
                        className="w-4 h-4 rounded-sm text-[#f1592a] focus:ring-[#f1592a] border-gray-300 cursor-pointer"
                      />
                      <span className="text-xs font-medium text-gray-700">{product}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="pt-0.5">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={(e) => setFormData((p) => ({ ...p, isActive: e.target.checked }))}
                    className="w-4 h-4 rounded-sm text-[#f1592a] focus:ring-[#f1592a] border-gray-300 cursor-pointer"
                  />
                  <span className="text-xs font-medium text-gray-700">
                    Active (Receives demo booking notifications)
                  </span>
                </label>
              </div>
            </div>

            <div className="px-5 py-3 border-t border-gray-100 bg-gray-50/60 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={handleCloseForm}
                disabled={isSubmitting}
                className="px-3.5 py-1.5 rounded-md text-xs font-medium text-gray-700 border border-gray-200 bg-white hover:bg-gray-100 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-4 py-1.5 rounded-md text-xs font-semibold bg-[#f1592a] text-white hover:bg-[#f1592a]/90 transition-colors shadow-sm shadow-[#f1592a]/20 flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting && <Loader2 size={13} className="animate-spin" />}
                {editingContact ? 'Update Demo Contact' : 'Create Demo Contact'}
              </button>
            </div>
          </form>
        </div>
      )}

      <AdminTable
        title="All Demo Contacts"
        total={contacts.total}
        columns={columns}
        data={contacts.data}
        minWidth="960px"
        loading={loading}
        loadingMessage="Loading demo contacts..."
        emptyIcon={UserPlus}
        emptyMessage="No demo contacts found."
        search={{
          value: q,
          onChange: (value) => {
            setQ(value)
            setPage(1)
          },
          placeholder: 'Search name, email, phone, role...',
        }}
        quickTabs={
          <AdminCustomSelect
            value={filters.product}
            onChange={(val) => {
              setFilters((p) => ({ ...p, product: val }))
              setPage(1)
            }}
            options={[
              { value: '', label: 'All Products' },
              ...DEMO_PRODUCTS.map((product) => ({ value: product, label: product })),
            ]}
            buttonClassName="px-2.5 py-1.5 text-xs rounded-md border border-gray-200 bg-white text-gray-800 hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#f1592a]/20 focus:border-[#f1592a] shadow-2xs"
          />
        }
        advanceFilter={{
          fields: filterFields,
          values: filters,
          isOpen: showAdvanceFilter,
          onToggle: () => setShowAdvanceFilter((prev) => !prev),
          onApply: (newFilters) => {
            setFilters(newFilters)
            setPage(1)
            setShowAdvanceFilter(false)
          },
          onReset: () => {
            setFilters(initialFilters)
            setPage(1)
          },
          onClearAll: () => {
            setFilters(initialFilters)
            setQ('')
            setPage(1)
          },
          onRemove: (key) => {
            setFilters((prev) => ({ ...prev, [key]: '' }))
            setPage(1)
          },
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
        totalPages={contacts.totalPages}
        limit={limit}
        onPageChange={setPage}
        onLimitChange={(value) => {
          setLimit(value)
          setPage(1)
        }}
        renderRow={(contact) => (
          <tr
            key={contact._id}
            className="hover:bg-orange-50/25 transition-colors duration-150 group"
          >
            <td className="px-4 py-3 font-semibold text-gray-900 text-xs whitespace-nowrap">
              {contact.name}
            </td>
            <td className="px-4 py-3 text-gray-600 text-xs whitespace-nowrap">{contact.email}</td>
            <td className="px-4 py-3 text-gray-600 text-xs whitespace-nowrap font-medium">
              {contact.phone}
            </td>
            <td className="px-4 py-3 text-gray-700 text-xs whitespace-nowrap">
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium bg-gray-100 text-gray-700 border border-gray-200/80">
                {contact.role}
              </span>
            </td>
            <td className="px-4 py-3 text-xs">
              <div className="flex flex-wrap gap-1 max-w-xs">
                {(contact.products || []).map((product) => (
                  <span
                    key={product}
                    className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium bg-orange-50 text-[#f1592a] border border-orange-200/80"
                  >
                    {product}
                  </span>
                ))}
              </div>
            </td>
            <td className="px-4 py-3 whitespace-nowrap">
              <button
                type="button"
                onClick={() => handleToggleStatus(contact)}
                className="cursor-pointer focus:outline-none transition-transform active:scale-95 inline-block"
                title="Click to toggle status"
              >
                {contact.isActive ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80 shadow-2xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Active
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-rose-50 text-rose-600 border border-rose-200/80 shadow-2xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                    Inactive
                  </span>
                )}
              </button>
            </td>
            <td className="px-4 py-3 whitespace-nowrap">
              <div className="flex items-center gap-1.5">
                <button
                  title="Edit Demo Contact"
                  onClick={() => handleOpenEdit(contact)}
                  className="h-7 w-7 rounded-md text-gray-500 hover:text-blue-600 hover:bg-blue-50 border border-gray-200 hover:border-blue-200/80 transition-all flex items-center justify-center shadow-2xs cursor-pointer"
                >
                  <Pencil size={13} />
                </button>
                <button
                  title="Delete Demo Contact"
                  onClick={() => setDeleteModalContact(contact)}
                  className="h-7 w-7 rounded-md text-gray-500 hover:text-red-600 hover:bg-red-50 border border-gray-200 hover:border-red-200/80 transition-all flex items-center justify-center shadow-2xs cursor-pointer"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </td>
          </tr>
        )}
      />

      {deleteModalContact && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4 backdrop-blur-xs transition-opacity animate-in fade-in duration-150">
          <div className="bg-white w-full max-w-sm rounded-xl shadow-xl border border-gray-200 p-5 space-y-4">
            <h3 className="text-sm font-bold text-foreground">Delete Demo Contact</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Are you sure you want to delete{' '}
              <span className="font-semibold text-foreground">&ldquo;{deleteModalContact.name}&rdquo;</span>? This
              action cannot be undone.
            </p>
            <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-gray-100">
              <button
                type="button"
                onClick={() => setDeleteModalContact(null)}
                disabled={isDeleting}
                className="px-3.5 py-1.5 text-xs font-medium rounded-md border border-gray-200 text-foreground hover:bg-gray-100 transition-colors disabled:opacity-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isDeleting}
                onClick={handleConfirmDelete}
                className="px-4 py-1.5 text-xs font-semibold rounded-md bg-red-600 text-white hover:bg-red-700 transition-colors shadow-sm disabled:opacity-50 cursor-pointer"
              >
                {isDeleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
