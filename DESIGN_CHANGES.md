# Design Changes Log

## 1. `.html` Designs (`/home/mbpro2012/.gemini/antigravity/scratch/skyriders/`)

### `styles.css` (created & linked in `home.html`, `location.html`, `tour.html`; removed `theme.css` link from all 3)
- `body`: `overflow-x: hidden;`, `background-color: var(--sr-cream);`, `color: var(--sr-navy);`
- `.sr-nav-wrap`, `.sr-nav`: fixed top navbar without outer wrapper padding or rounded corners
- `.sr-section`: `width: 100%; padding: 3rem 0; display: flex; flex-direction: column; gap: 2rem;` (vertical padding only, zero horizontal padding)
- `.sr-section--flush`: `padding-left: 0; padding-right: 0; overflow-x: hidden;`
- `.sr-section--screen`: `height: 100vh;`
- `.sr-section__inner`: `padding-left/right: 1.5rem` (`3rem` on `768px+`)
- `.sr-swiper`: `padding-left/right: 1.5rem !important` (`3rem !important` on `768px+`)
- `.swiper`: `overflow: visible !important;`
- `.swiper-slide`: `height: auto !important;`
- `#loc-home-swiper`: `flex: 1; min-height: 0;` and `#loc-home-swiper .swiper-wrapper, #loc-home-swiper .swiper-slide { height: 100% !important; aspect-ratio: auto !important; }`

### `home.html`
- **Navbar (`#nav-wrap`, `#main-nav`, `#nav-wrap-sticky`):**
  - `#nav-wrap` uses `.sr-nav-wrap--placed` (`position: absolute; top: 0; left: 0; width: 100%; z-index: 40;`) and `#main-nav` uses `.sr-nav .sr-nav--transparent` (`background-color: transparent !important;`) with white text/icons (`text-white`, `bg-white` hamburger bars) and a white Contact Us button with blue text (`bg-white text-[#0f2a4d]`).
  - Removed `#nav-spacer` so `#first-section` starts at `top: 0` behind the transparent navbar.
  - Added `#nav-wrap-sticky` (`.sr-nav-wrap`, `position: fixed; top: 0; transform: translateY(-100%)`) with `.sr-nav` (solid `#fbf8f1`) that slides in on scroll-up and hides on scroll-down once `window.scrollY > placed.offsetHeight`.
- **Second Section (`#locations`):** Switched to `sr-section sr-section--flush sr-section--screen` (`100vh`), inner header/controls/divider padded with `sr-section__inner` / `px-6 md:px-12`, `#loc-home-swiper` uses `swiper sr-swiper` with `desktopSlides = 2` (1 on mobile), controls visible on desktop too.
- **Third Section (Experience):** Removed `px-6 md:px-12` from `<section>`, added `px-6 md:px-12` to inner header, `#mtf-swiper` uses `swiper sr-swiper`.
- **Sixth Section (Gallery):** Removed `px-6 md:px-12` from `<section>`, added `px-6 md:px-12` to inner header, `#team-carousel` (now wraps on mobile: `flex-wrap justify-center md:flex-nowrap md:overflow-x-auto`), and bottom divider.
- **Eighth Section (Meet The Team):** Removed `px-6 md:px-12` from `<section>`, added `px-6 md:px-12` to inner header, converted `#team-carousel` to `#team-swiper` (`swiper sr-swiper`), cards use `aspect-[4/5] md:aspect-[2/3]` and `justify-center gap-6` (`initSwiper('#team-swiper', 'team-prev', 'team-next', 4, true)`).
- **Ninth Section (Our Fleet `#fleet-section`):** Changed both fleet images to `aspect-[4/5] md:aspect-video` (4:5 on mobile, 16:9 on desktop).
- **Tenth Section (`#faq`):** Removed GSAP fade-out/fade-in wrapper from `toggleFaq(btn)`.
- **Eleventh Section (Final CTA Banner):** Changed to `w-full h-screen px-6 md:px-12 py-12 flex` and inner banner `w-full h-full` (matching `location.html`).
- **Image animations:** Removed GSAP `layer` scroll zoom/pan timelines.

### `location.html`
- **Navbar (`#nav-wrap`, `#main-nav`):** Switched to `sr-nav-wrap` / `sr-nav`.
- **Third Section (You Might Also Like):** Converted to Swiper (`#related-swiper` with `sr-swiper`, `sr-section sr-section--flush`, `1` slide on mobile, `4` on desktop).
- **First Section (`#first-section`):** Changed `px-4 md:px-12` to `px-0 md:px-12` (full width on mobile, keeping `rounded-3xl`).
- **Second Section (`#tours`):** Removed `px-6 md:px-12` from `<section>`, added `px-6 md:px-12` to inner header and controls, `#loc-tours-swiper` uses `swiper sr-swiper`.
- **Image animations:** Removed GSAP `layer` scroll zoom/pan timeline.

### `tour.html`
- **Navbar (`#nav-wrap`, `#main-nav`):** Switched to `sr-nav-wrap` / `sr-nav`.
- **First Section (`#tour-main-swiper`):** Added `md:hidden` to `#tour-main-swiper`, `rounded-2xl` to each `.swiper-slide`, `spaceBetween: 16`, `768: { enabled: false }` (vertical stack on desktop via `md:!flex-col md:gap-4`), and removed the mobile bottom "View more" 2-column thumbnail row.
- **Third Section (You Might Also Like `#related-swiper`):** Converted to Swiper (`#related-swiper` with `sr-swiper`, `sr-section sr-section--flush`, `1` slide on mobile, `4` on desktop) with `#related-prev` / `#related-next` controls.

---

## 2. Payload Templates (`/home/mbpro2012/.gemini/antigravity/scratch/skyriders-cms/`)
- `src/components/Navbar.tsx`: Removed `p-3 md:p-0` and `rounded-2xl md:rounded-none`; on `/` `#nav-wrap` is `absolute` + `bg-transparent` without `#nav-spacer`, plus `#nav-wrap-sticky` solid navbar on scroll.
- `src/components/FaqSection.tsx`: Removed GSAP `opacity: 0` fade-out/fade-in wrapper from `toggleFaq`.
- `src/components/HomeClient.tsx`: Added `data-section` names, converted `#loc-home-swiper`, `#mtf-swiper`, `#team-swiper` to Swiper (`swiper` package), updated `#locations` (`h-screen`), team cards (`aspect-[4/5] md:aspect-[2/3]`, `justify-center gap-6`), and Final CTA (`h-screen`, `w-full h-full`).
- `src/components/LocationClient.tsx`: Added `data-section` names, `#first-section` `px-0 md:px-12`, converted `#loc-tours-swiper` to Swiper.
- `public/theme.css`: Added `.swiper-slide { height: auto !important; }` and `[data-section]` base rules.

---

## 3. Removed or Replaced
- **Removed `<link rel="stylesheet" href="theme.css" />`** from `home.html`, `location.html`, and `tour.html` (replaced by `styles.css`).
- **Removed GSAP `layer` scroll zoom/pan timelines** from `home.html` (`#fleet-section` and general `layer` timelines) and `location.html`.
- **Removed `p-3 md:p-0` from `#nav-wrap` and `rounded-2xl md:rounded-none` from `#main-nav`** in `home.html`, `location.html`, and `tour.html` (replaced by `.sr-nav-wrap` / `.sr-nav`).
- **Removed `#nav-spacer`** in `home.html` (so `#first-section` starts at `top: 0` behind the placed transparent navbar).
- **Removed `px-6 md:px-12` from `<section>`** in `home.html` (`#locations`, Experience, Gallery, Meet The Team) and `location.html` (`#tours`) — moved horizontal padding to inner header/controls/divider divs and `.sr-swiper`.
- **Removed `md:hidden` from `#loc-home-prev` / `#loc-home-next` controls** in `home.html`, and changed `desktopSlides` from `3` to `2`.
- **Replaced `#team-carousel` in Meet The Team (`home.html`)** with `#team-swiper` (Swiper) and replaced `justify-between` + `aspect-[9/16]` on team cards with `justify-center gap-6` + `aspect-[4/5] md:aspect-[2/3]`.
- **Replaced `overflow-x-auto` on Gallery (`#team-carousel`)** on mobile with `flex-wrap justify-center md:flex-nowrap md:overflow-x-auto`.
- **Replaced `aspect-video` on both `#fleet-section` images** with `aspect-[4/5] md:aspect-video`.
- **Removed GSAP `opacity: 0` fade-out/fade-in wrapper** from `toggleFaq(btn)` in `home.html`.
- **Replaced `h-auto` and `aspect-video` on Final CTA Banner (`home.html`)** with `h-screen` and `w-full h-full`.
- **Replaced `px-4 md:px-12` on `#first-section` (`location.html`)** with `px-0 md:px-12`.
- **Removed mobile bottom "View more" 2-column thumbnail row** in `tour.html`, and replaced `allowTouchMove: false` on `#tour-main-swiper` with `md:hidden` + `enabled: false` at `768px+`.
- **Replaced `overflow-x-auto` in "You might also like" (`tour.html`)** with `#related-swiper` (Swiper + `#related-prev` / `#related-next` controls).

---

## v1.1.0 — Mobile Viewport Overflow Fix (`.html` Designs)
- **`styles.css`:**
  - Added `html, body { overflow-x: hidden; max-width: 100%; }` (previously only `body` had `overflow-x: hidden;`).
  - Added `section { overflow-x: hidden; }` so `.swiper { overflow: visible !important; }` clips cleanly at the section edge on mobile instead of overflowing the viewport.
- **`styles.css`:** Updated `section { overflow-x: hidden !important; }`.
- **`home.html` (Gallery `#team-carousel`):** Changed mobile card width from `w-[46%]` to `w-[calc(50%-0.75rem)]` so 2 cards + `gap-6` fit cleanly inside `px-6` on mobile.
- **`styles.css`:** Added `#team-swiper { overflow: hidden !important; }` so the team carousel doesn't extend beyond its container.
- **`home.html` (Eighth Section — Meet The Team):** Replaced `#team-swiper` (Swiper) with a GSAP carousel (`#team-carousel-wrap` with `overflow-hidden` + `#team-carousel-track`), animating `x` via `gsap.to` (`1` card on mobile `w-full aspect-[4/5]`, `4` cards on desktop `md:w-[calc((100%-4.5rem)/4)] md:aspect-[2/3]`).
- **`location.html` (Second Section — `#tours`):** Replaced `#loc-tours-swiper` (Swiper) with a GSAP carousel (`#loc-tours-wrap` with `overflow-hidden` + `#loc-tours-track`), animating `x` via `gsap.to` (`1` card on mobile `w-full aspect-[9/16]`, `3` cards on desktop `md:w-[calc((100%-3rem)/3)] md:aspect-[3/4]`).
- **`location.html` (First Section — `#first-section`):** Changed `pb-8 md:pb-12` to `pb-0 md:pb-12` (no bottom padding on mobile).
- **`location.html` (`syncNavSpacer`):** Set `#first-section` height to `100vh` on mobile (`window.innerWidth < 768`) instead of `calc(100vh - navHeight)`.
- **`location.html` (Navbar):** Matched `home.html` with placed transparent white `#nav-wrap` / `#main-nav` (white text, white Contact Us button with `#0f2a4d` text, white hamburger bars), removed `#nav-spacer`, and added `#nav-wrap-sticky` (solid `#fbf8f1`, `#0f2a4d` text/button/icon) on scroll.
- **`location.html` (`#first-section` inner hero):** Removed `rounded-3xl` (`rounded-none`) and changed `py-10` to `pt-24 md:pt-28 pb-10` so breadcrumbs clear the placed transparent navbar.
- **`location.html` (`#first-section` breadcrumbs):** Added `hidden md:flex` so breadcrumbs are hidden on mobile.
- **`location.html` (`toggleFaq`):** Removed GSAP `opacity: 0` fade-out/fade-in wrapper so FAQ items toggle instantly (matching `home.html`).
- **`styles.css`:** Added `@media (max-width: 767px) { input, textarea, select { font-size: 16px !important; } }` to prevent mobile browser auto-zoom on input focus.
- **`tour.html` (Third Section — You Might Also Like):** Replaced `#related-swiper` (Swiper) with a GSAP carousel (`#related-wrap` with `overflow-hidden` + `#related-track`), animating `x` via `gsap.to` (`1` card on mobile `w-full`, `4` cards on desktop `md:w-[calc((100%-4.5rem)/4)]`).
- **`styles.css`:** Added `#tour-main-swiper { overflow: hidden !important; }` so the mobile tour hero gallery slides don't overflow the viewport.
- **`styles.css`:** Added `max-width: 1680px; margin-left: auto; margin-right: auto;` on `body` for 17" desktop displays.
