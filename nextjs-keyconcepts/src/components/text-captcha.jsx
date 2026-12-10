'use client'

import { useCallback, useEffect, useState } from 'react'
import { RefreshCw } from 'lucide-react'
import { api, endpoints } from '@/lib/api'

export function useTextCaptcha(enabled = true) {
  const [captchaId, setCaptchaId] = useState('')
  const [svg, setSvg] = useState('')
  const [captchaText, setCaptchaText] = useState('')
  const [loading, setLoading] = useState(false)
  const [loadError, setLoadError] = useState('')

  const refresh = useCallback(async () => {
    setLoading(true)
    setLoadError('')
    setCaptchaText('')
    try {
      const data = await api.get(endpoints.CAPTCHA)
      setCaptchaId(data?.id || '')
      setSvg(data?.svg || '')
      if (!data?.id || !data?.svg) {
        setLoadError('Could not load the security check. Please try again.')
      }
    } catch (error) {
      setCaptchaId('')
      setSvg('')
      setLoadError(error?.message || 'Could not load the security check. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (!enabled) return
    refresh()
  }, [enabled, refresh])

  return {
    captchaId,
    svg,
    captchaText,
    setCaptchaText,
    loading,
    loadError,
    refresh,
  }
}

export function isCaptchaError(error) {
  return String(error?.message || '').toLowerCase().includes('captcha')
}

export function TextCaptcha({
  id = 'captchaText',
  svg,
  value,
  onChange,
  onRefresh,
  loading = false,
  loadError = '',
  error = '',
  disabled = false,
}) {
  const src = svg
    ? `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
    : ''

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-2">
        Security check <span className="text-red-500">*</span>
      </label>
      <div className="flex items-center gap-3">
        <div className="flex h-[50px] min-w-[180px] items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
          {src ? (
            <img
              src={src}
              alt="Characters to type for the security check"
              className="h-full w-auto select-none"
              draggable={false}
            />
          ) : (
            <span className="px-3 text-xs text-gray-500">
              {loading ? 'Loading...' : 'Unavailable'}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={onRefresh}
          disabled={disabled || loading}
          aria-label="Load a new security check"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:border-[#f1592a] hover:text-[#f1592a] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
        </button>
      </div>
      <input
        id={id}
        name={id}
        type="text"
        inputMode="text"
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required
        disabled={disabled || loading || !svg}
        placeholder="Type the characters shown above"
        className="mt-2 w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#f1592a] focus:outline-none transition-colors text-gray-800 text-base"
      />
      {(error || loadError) && (
        <p className="mt-1 text-xs text-red-500">{error || loadError}</p>
      )}
    </div>
  )
}
