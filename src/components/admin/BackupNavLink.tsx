'use client'
import React from 'react'

export function BackupNavLink() {
  return (
    <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--theme-elevation-150)' }}>
      <a
        href="/backup"
        className="nav__link"
        style={{ fontWeight: 600 }}
      >
        <span className="nav__link-label">Export / Import JSON</span>
      </a>
    </div>
  )
}
