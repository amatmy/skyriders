import config from '@payload-config'
import '@payloadcms/next/css'
import './custom.css'
import { RootLayout, handleServerFunctions } from '@payloadcms/next/layouts'
import React from 'react'
import { importMap } from './admin/importMap.js'
import { AdminHoverBridge } from '../../components/AdminHoverBridge'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <RootLayout config={config} importMap={importMap} serverFunction={async (args) => { 'use server'; return handleServerFunctions({ ...args, config, importMap }) }}>
      <AdminHoverBridge />
      {children}
    </RootLayout>
  )
}
