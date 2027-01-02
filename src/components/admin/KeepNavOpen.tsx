'use client'
import React, { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

export function KeepNavOpen() {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [status, setStatus] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleExport = () => {
    window.location.href = '/api/content-backup'
    setStatus('Export downloaded')
    window.setTimeout(() => setStatus(null), 3000)
  }

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    setBusy(true)
    setStatus('Importing...')
    try {
      const text = await file.text()
      const parsed = JSON.parse(text)
      const res = await fetch('/api/content-backup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(parsed),
      })
      const json = await res.json()
      if (!res.ok || !json.ok) {
        setStatus(json.error || `Import failed (${res.status})`)
      } else {
        setStatus(`Imported (${json.updated?.length || 0} updated)`)
        window.setTimeout(() => window.location.reload(), 900)
      }
    } catch (err) {
      setStatus(`Error: ${err instanceof Error ? err.message : String(err)}`)
    } finally {
      setBusy(false)
    }
  }

  if (!mounted) return null

  return createPortal(
    <div
      style={{
        position: 'fixed',
        left: 12,
        bottom: 12,
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
        width: 224,
        padding: 8,
        borderRadius: 10,
        background: 'rgba(15, 42, 77, 0.95)',
        border: '1px solid rgba(255,255,255,0.12)',
        boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
      }}
    >
      <div style={{ display: 'flex', gap: 6 }}>
        <button
          type="button"
          onClick={handleExport}
          disabled={busy}
          style={{
            flex: 1,
            padding: '7px 10px',
            borderRadius: 9999,
            border: 'none',
            background: '#f6a623',
            color: '#0f2a4d',
            fontWeight: 700,
            fontSize: 12,
            cursor: 'pointer',
          }}
        >
          Export JSON
        </button>
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={busy}
          style={{
            flex: 1,
            padding: '7px 10px',
            borderRadius: 9999,
            border: '1px solid rgba(255,255,255,0.35)',
            background: 'transparent',
            color: '#ffffff',
            fontWeight: 600,
            fontSize: 12,
            cursor: 'pointer',
          }}
        >
          Import JSON
        </button>
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept=".json,application/json"
        onChange={handleImportFile}
        style={{ display: 'none' }}
      />
      {status && (
        <div style={{ color: '#fbf8f1', fontSize: 11, textAlign: 'center', opacity: 0.92 }}>
          {status}
        </div>
      )}
    </div>,
    document.body,
  )
}
