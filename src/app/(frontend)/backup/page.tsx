'use client'
import React, { useRef, useState } from 'react'

export default function BackupPage() {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [updated, setUpdated] = useState<string[]>([])

  const handleExport = () => {
    setError(null)
    setStatus('Downloading skyriders-content-backup.json…')
    window.location.href = '/api/content-backup'
  }

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return

    setBusy(true)
    setError(null)
    setStatus('Importing JSON into Payload…')
    setUpdated([])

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
        setError(json.error || `Import failed (${res.status})`)
        setStatus(null)
      } else {
        const list = Array.isArray(json.updated) ? json.updated : []
        setUpdated(list)
        setStatus(`Imported successfully (${list.length} items updated).`)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
      setStatus(null)
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#fbf8f1] text-[#0f2a4d] px-6 py-12 flex items-center justify-center">
      <div className="w-full max-w-xl bg-white border border-[#ded8cc] rounded-2xl p-8 flex flex-col gap-6 shadow-sm">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-bold uppercase tracking-wide text-[#f6a623]">
            SkyRiders CMS Tools
          </span>
          <h1 className="text-3xl font-bold text-[#0f2a4d] m-0">
            Export &amp; Import JSON
          </h1>
          <p className="text-sm text-[#4a5e79] m-0">
            Download all globals and collections as a single JSON file, edit it outside the CMS, and upload it back to update Payload. You must be logged in to Payload Admin to import.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={handleExport}
            disabled={busy}
            className="flex-1 bg-[#f6a623] hover:bg-[#e59514] text-[#0f2a4d] font-bold text-sm px-6 py-3.5 rounded-full transition"
          >
            Export JSON
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={busy}
            className="flex-1 bg-[#0f2a4d] hover:bg-[#143a66] text-white font-bold text-sm px-6 py-3.5 rounded-full transition"
          >
            {busy ? 'Importing…' : 'Import JSON'}
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleImport}
            className="hidden"
          />
        </div>

        {status && (
          <div className="rounded-xl bg-[#efece3] border border-[#ded8cc] px-4 py-3 text-sm font-medium text-[#0f2a4d]">
            {status}
          </div>
        )}

        {error && (
          <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        {updated.length > 0 && (
          <div className="rounded-xl bg-[#fbf8f1] border border-[#ded8cc] p-4 flex flex-col gap-2">
            <strong className="text-xs uppercase tracking-wide text-[#4a5e79]">
              Updated items ({updated.length})
            </strong>
            <ul className="m-0 pl-5 text-xs text-[#0f2a4d] max-h-56 overflow-y-auto flex flex-col gap-1">
              {updated.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex items-center justify-between pt-4 border-t border-[#ded8cc] text-sm font-medium">
          <a href="/admin" className="text-[#0f2a4d] hover:underline">
            ← Payload Admin
          </a>
          <a href="/" className="text-[#4a5e79] hover:text-[#0f2a4d] hover:underline">
            View Site →
          </a>
        </div>
      </div>
    </main>
  )
}
