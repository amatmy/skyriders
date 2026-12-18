import React from 'react'
import { LivePreviewHighlighter } from '../../components/LivePreviewHighlighter'

export const metadata = {
  title: 'SkyRiders — Scenic Flights Costa Rica',
  description: 'Scenic helicopter and airplane tours across Costa Rica.',
}

export default function FrontendLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Outfit:wght@600;700&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="/theme.css" />
        <script src="https://cdn.tailwindcss.com"></script>
        <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
        <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
        <script src="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js"></script>
      </head>
      <body className="bg-[#fbf8f1] text-[#0f2a4d] m-0 p-0 overflow-x-hidden">
        <LivePreviewHighlighter />
        {children}
      </body>
    </html>
  )
}
