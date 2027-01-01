import React from 'react'
import '../../styles/tokens.css'
import '../../styles/components.css'
import '../../styles/hero.css'
import '../../styles/home.css'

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
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20,400,0,0"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
