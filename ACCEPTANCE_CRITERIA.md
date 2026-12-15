# Acceptance Criteria Checklist (from `home.html`, `location.html`, `tour.html`)

## Global (All 3 Pages)
- [ ] **Fonts & Theme:** `DM Sans` + `Outfit` Google Fonts, Tailwind CSS, `theme.css`, `bg-[#fbf8f1] text-[#0f2a4d] m-0 p-0 overflow-x-hidden`.
- [ ] **Libraries:** GSAP 3.12.5 + ScrollTrigger, Swiper 11.
- [ ] **Navbar (`#nav-wrap` / `#main-nav`):** Fixed top, hides on scroll down / shows on scroll up, `bg-[#fbf8f1]`, logo (`sky-riders-native.svg`), desktop links (`Home`, `Locations ▾`, `About Us`, `FAQ`), `EN | ES`, blue `Contact Us` button (`bg-[#0f2a4d]`), mobile menu button + bottom-sheet modal (`#mobile-menu`), desktop `#locations-dropdown` (`bg-[#fbf8f1] border-[#ded8cc]`, GSAP animated, closes on outside click), and `#nav-spacer` so navbar never overlaps `#first-section` at scroll 0.
- [ ] **Footer (`<footer>`):** `bg-[#102538] text-white px-6 md:px-12 py-12`, left logo + tagline + description, right 4 columns (`Tours`, `Locations`, `Company`, `Contact`), divider (`bg-[#4a5e79]`), copyright + legal links.

## 1. `home.html` (11 Sections + Footer)
1. [ ] **Section 1 — Hero (`#first-section`):** `h-screen`, full-bleed `bg-cover bg-center`, `h1` + 2 buttons (`Book a Flight` `bg-[#f6a623]`, `WhatsApp Us` `bg-white/25 backdrop-blur-md`), bottom booking bar with 2 custom GSAP slide-up dropdowns (`bg-[#0f2a4d]/25 backdrop-blur-md rounded-2xl`, Location + Duration) and `Book Tour` button (`bg-white rounded-full`).
2. [ ] **Section 2 — Choose Your Location (`#locations`):** Header (`Scenic Flights` / `Choose Your Location`) + horizontal line (`h-px bg-[#0f2a4d]`), `#loc-home-swiper` Swiper carousel (`aspect-[9/16] md:aspect-[3/2] rounded-2xl` cards), mobile prev/next buttons, bottom horizontal line.
3. [ ] **Section 3 — More Than a Flight:** Full-bleed `bg-cover bg-center`, label (`THE SKY RIDERS EXPERIENCE`), yellow heading (`text-[#f6a623]` — `More Than a Flight.`), body text, `#mtf-swiper` Swiper carousel of `aspect-video bg-white text-[#0f2a4d] rounded-2xl` cards, prev/next buttons.
4. [ ] **Section 4 — Sky Riders in Numbers:** Heading + 4 horizontal stat columns (`20+`, `DGAC`, `Certified`, `Insured`).
5. [ ] **Section 5 — Reviews:** `bg-[#102538] text-white`, label, yellow heading (`text-[#f6a623]`), 3 `aspect-[5/4] rounded-2xl` cards, full-width white `Google Reviews` button.
6. [ ] **Section 6 — Gallery (`This Could Be Your View.`):** Centered label, yellow heading (`text-[#f6a623]`), subtitle, horizontal scrollable row of 5 `aspect-square rounded-2xl` images.
7. [ ] **Section 7 — Our Story (`#about`):** Top `h-px bg-[#0f2a4d]`, label (`OUR STORY`), yellow heading (`text-[#f6a623]`), 2-column body text, `Since 2001` (`text-[#f6a623]`), bottom `h-px bg-[#0f2a4d]`.
8. [ ] **Section 8 — Meet The Team:** `bg-[#102538] text-white`, header + right subtitle, `#team-carousel` horizontal row of 4 white `aspect-[9/16] md:aspect-[2/3] rounded-2xl` cards with yellow-bordered circular avatars, prev/next buttons.
9. [ ] **Section 9 — Our Fleet (`#fleet-section`):** Two 50/50 split rows: Row 1 (`ABOUT THE AIRCRAFT`, `Our Fleet.`, `Quicksilver MXL-II`, yellow `2 aircraft · Land`, `aspect-video rounded-2xl` image); Row 2 (`Quicksilver MXL-II Sport`, yellow `1 aircraft · Seaplane (floats)`, `aspect-video rounded-2xl` image).
10. [ ] **Section 10 — FAQ (`#faq`):** Top `h-px bg-[#0f2a4d]`, left column (`BEFORE YOU FLY`, heading, subtitle, `bg-[#102538]` `Still have questions?` card with green `WhatsApp Us` button), right `#faq-list` accordion with GSAP fade-out-all → fade-in-open → staggered fade-in-rest animation.
11. [ ] **Section 11 — Final CTA Banner:** `aspect-video rounded-2xl bg-cover bg-center`, `#final-cta-content` (GSAP ScrollTrigger fade-in that reverts on scroll away), heading, subtitle, 2 buttons (`Book a Flight`, `WhatsApp Us`).
12. [ ] **Footer.**

## 2. `location.html` (5 Sections + Footer)
1. [ ] **Section 1 — Hero Card (`#first-section`):** `h-screen px-4 md:px-12 pt-0 pb-8 md:pb-12 flex`, inner `rounded-3xl bg-cover bg-center text-white flex flex-col justify-between`: top breadcrumbs, bottom-left heading + 2 buttons (`Explore Tours` `bg-[#f6a623]`, `WhatsApp Us` `bg-[#25d366]`), bottom-right description, bottom bar with `durationRange` + `airport` + white divider line and 2 outlined pill buttons (`All Flights`, `Location`).
2. [ ] **Section 2 — Available Flights (`#tours`):** Left yellow heading (`text-[#f6a623]` `Available Flights`), right subtitle + `Book a Flight` button, `#loc-tours-swiper` Swiper carousel of `aspect-[9/16] md:aspect-[3/4] bg-white rounded-2xl` tour cards, mobile prev/next buttons.
3. [ ] **Section 3 — What happens on the day:** Left heading + right subtitle, 3 horizontal `bg-white border border-[#ded8cc] rounded-2xl` step cards (`01`, `02`, `03` in `text-[#f6a623]`).
4. [ ] **Section 4 — FAQ (`#faq`):** Identical structure, `Still have questions?` card, and GSAP accordion animation as `home.html`.
5. [ ] **Section 5 — Final CTA Banner:** `h-screen px-6 md:px-12 py-12 flex`, inner `rounded-3xl bg-cover bg-center` with heading, subtitle, and 2 CTA buttons.
6. [ ] **Footer.**

## 3. `tour.html` (3 Sections + Footer)
1. [ ] **Section 1 — Tour Hero Split (`#tour-hero-section`):** Breadcrumb, `#tour-split` 2-column layout:
   - **Left:** `#tour-main-swiper` (`aspect-square rounded-2xl`, mobile dot indicators `#tour-slider-dots`), mobile 2-card `aspect-[3/2]` row (second card blurred with `View more`), desktop full-width stacked `aspect-[4/3] rounded-xl` images.
   - **Right (`#tour-info-wrapper` / `#tour-info-col`):** Title (`h1`), departure airport, price (`h2`), 2 buttons (`Request This Tour` `bg-[#0f2a4d]`, `WhatsApp Us` `bg-[#f6a623]`), tagline + description, `Highlights` pills, includes note, 2 info cards (`Duration` + `Departure`).
2. [ ] **Section 2 — Request Form (`#request-form`):** Left `bg-white border border-[#ded8cc] rounded-2xl` form (`Full Name`, `Phone Number`, `Tour Type`, `Time Slot`, `Email`, `Number of Passengers`, `Date`, submit) + right column (`What to Bring` card + `bg-[#102538]` `Same-Day Flight?` WhatsApp card).
3. [ ] **Section 3 — You Might Also Like:** Yellow heading (`text-[#f6a623]` on `bg-[#fbf8f1]`), 3 tour cards with top-left duration pill matching image roundness, title, and price.
4. [ ] **Footer.**
