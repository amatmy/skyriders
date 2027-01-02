import React from 'react'

export const metadata = {
  title: 'SkyRiders — Home',
  description:
    'Fly above Costa Rica with SkyRiders. Open-cockpit ultralight flight tours over Arenal Volcano, La Fortuna, and Manuel Antonio with DGAC-certified pilots.',
}

export default function FrontendLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Outfit:wght@600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0..1,0"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css"
        />
        <script src="https://cdn.tailwindcss.com"></script>
        <style>{`html, body { font-family: 'DM Sans', sans-serif; } h1, h2, h3, button { font-family: 'Outfit', sans-serif; }`}</style>
        <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
        <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
        <script src="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js"></script>
      </head>
      <body className="bg-white text-[#0f2a4d] m-0 p-0 overflow-x-hidden">{children}</body>
    </html>
  )
}
