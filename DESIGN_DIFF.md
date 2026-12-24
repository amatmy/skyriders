# Design vs. Payload Templates Diff (`v1.1.0`)

| Area | `.html` Designs (`:8081`) | Payload Templates (`:3000`) |
| --- | --- | --- |
| **Global CSS (`styles.css` vs `public/theme.css`)** | `html, body { overflow-x: hidden; max-width: 100%; }`, `section { overflow-x: hidden !important; }`, `@media (max-width: 767px) { input, textarea, select { font-size: 16px !important; } }` | Missing `html` overflow/max-width, `section` overflow-x hidden, and mobile 16px input anti-zoom rule |
| **Home — Team Carousel** | GSAP carousel (`#team-carousel-wrap` + `#team-carousel-track`, `overflow-hidden`) | Still uses Swiper (`#team-swiper`) |
| **Home — Gallery** | Mobile card width `w-[calc(50%-0.75rem)]`, wraps on mobile | Still uses old width / layout |
| **Location — Navbar** | Placed transparent white `#nav-wrap` / `#main-nav` (no `#nav-spacer`) + `#nav-wrap-sticky` solid `#fbf8f1` on scroll | Still single fixed solid `#fbf8f1` navbar with `#nav-spacer` |
| **Location — Hero (`#first-section`)** | `pb-0 md:pb-12`, inner hero `rounded-none`, `pt-24 md:pt-28 pb-10`, `justify-end md:justify-between`, breadcrumbs `hidden md:flex` | Still `pb-8 md:pb-12`, `rounded-3xl`, `py-10`, `justify-between`, breadcrumbs visible on mobile |
| **Location — Tours Carousel** | GSAP carousel (`#loc-tours-wrap` + `#loc-tours-track`, `overflow-hidden`) | Still uses Swiper (`#loc-tours-swiper`) |
| **Tour — Related Carousel** | GSAP carousel (`#related-wrap` + `#related-track`, `overflow-hidden`) | Still uses Swiper (`#related-swiper`) |
| **Tour — Main Mobile Gallery** | `#tour-main-swiper { overflow: hidden !important; }` | Missing `overflow: hidden !important;` |
