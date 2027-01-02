import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import config from '@payload-config'
import { RootPage, generatePageMetadata } from '@payloadcms/next/views'
import { importMap } from '../importMap.js'

type Args = {
  params: Promise<{
    segments: string[]
  }>
  searchParams: Promise<{
    [key: string]: string | string[]
  }>
}

export const generateMetadata = ({ params, searchParams }: Args): Promise<Metadata> =>
  generatePageMetadata({ config, params, searchParams })

const Page = async ({ params, searchParams }: Args) => {
  const resolved = await params
  if (!resolved?.segments || resolved.segments.length === 0) {
    redirect('/admin/globals/home')
  }
  return RootPage({ config, params, searchParams, importMap })
}

export default Page
