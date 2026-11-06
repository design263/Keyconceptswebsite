'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { AlertCircle, CheckCircle, Info, X } from 'lucide-react'

let showListener = null

export function showInfoModal(message, options = {}) {
  const detail = typeof message === 'string' ? { message, ...options } : { ...message }
  showListener?.({
    title: detail.title || (detail.variant === 'error' ? 'Please try again' : 'Notice'),
    message: detail.message || '',
    variant: detail.variant || 'info',
  })
}

export function showConfirmModal(message, options = {}) {
  return new Promise((resolve) => {
    showListener?.({
      title: options.title || 'Please confirm',
      message,
      variant: 'confirm',
      confirmLabel: options.confirmLabel || 'Delete',
      resolve,
    })
  })
}

export function InfoModalHost() {
  const [notice, setNotice] = useState(null)

  useEffect(() => {
    showListener = (detail) => setNotice(detail)
    return () => {
      showListener = null
    }
  }, [])

  const closeNotice = (confirmed = false) => {
    if (notice?.resolve) notice.resolve(confirmed)
    setNotice(null)
  }

  useEffect(() => {
    if (!notice) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (notice.resolve) notice.resolve(false)
        setNotice(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [notice])

  const Icon = notice?.variant === 'success' ? CheckCircle : notice?.variant === 'error' ? AlertCircle : Info
  const iconClass =
    notice?.variant === 'success'
      ? 'bg-emerald-50 text-emerald-600'
      : notice?.variant === 'error'
        ? 'bg-rose-50 text-rose-600'
        : 'bg-orange-50 text-[#f1592a]'

  return (
    <AnimatePresence>
      {notice && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => closeNotice(false)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="info-modal-title"
            className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl"
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start gap-3">
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${iconClass}`}>
                <Icon size={20} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <h2 id="info-modal-title" className="text-base font-semibold text-gray-900">
                    {notice.title}
                  </h2>
                  <button
                    type="button"
                    onClick={() => closeNotice(false)}
                    aria-label="Close"
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X size={18} />
                  </button>
                </div>
                <p className="mt-1 text-sm text-gray-600">{notice.message}</p>
              </div>
            </div>
            {notice.variant === 'confirm' ? (
              <div className="mt-5 flex gap-3">
                <button
                  type="button"
                  onClick={() => closeNotice(false)}
                  className="flex-1 rounded-full border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => closeNotice(true)}
                  className="flex-1 rounded-full bg-gradient-to-r from-[#f1592a] to-[#ff7a45] px-4 py-2.5 text-sm font-semibold text-white"
                >
                  {notice.confirmLabel || 'Delete'}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => closeNotice(false)}
                className="mt-5 w-full rounded-full bg-gradient-to-r from-[#f1592a] to-[#ff7a45] px-4 py-2.5 text-sm font-semibold text-white"
              >
                OK
              </button>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
