'use client'
import React, { useEffect, useRef } from 'react'
import { wireSharedLinks } from '../wireSharedLinks'

const DESIGN_HTML = "\n\n  \n  <div id=\"nav-wrap\" data-semantic=\"sr-nav-wrap--placed\" class=\"absolute top-0 left-0 right-0 w-full max-w-[1680px] mx-auto z-40\">\n    <nav id=\"main-nav\" data-semantic=\"sr-nav sr-nav--transparent\" class=\"w-full py-5 px-6 md:py-4 md:px-12 flex justify-between items-center bg-[#fbf8f1] transition-colors duration-300 ease-in-out bg-transparent\">\n    \n    <div class=\"flex items-center gap-14\">\n      <a href=\"#\" class=\"flex items-center shrink-0\">\n        <img src=\"sky-riders-white.png\" alt=\"SkyRiders\" class=\"h-20 w-auto\" />\n      </a>\n      <div class=\"hidden md:flex items-center gap-10 text-white text-base font-medium\">\n        <a href=\"#\" class=\"border-b-2 border-[#f6a623] pb-0.5 transition\" data-bind=\"chrome.a_001\"></a>\n        <button type=\"button\" onclick=\"toggleLocationsDropdown(this)\" class=\"hover:border-b-2 hover:border-[#f6a623] pb-0.5 transition\" data-bind=\"chrome.button_002\"></button>\n        <a href=\"#about\" class=\"hover:border-b-2 hover:border-[#f6a623] pb-0.5 transition\" data-bind=\"chrome.a_003\"></a>\n        <a href=\"#faq\" class=\"hover:border-b-2 hover:border-[#f6a623] pb-0.5 transition\" data-bind=\"chrome.a_004\"></a>\n      </div>\n    </div>\n\n    \n    <div class=\"flex items-center gap-5\">\n      <div class=\"hidden md:flex items-center gap-2 text-white text-sm font-medium\">\n        <button type=\"button\" class=\"font-bold border-b-2 border-[#f6a623] pb-0.5\" data-bind=\"chrome.button_005\"></button>\n        <span class=\"opacity-60\">|</span>\n        <button type=\"button\" class=\"hover:border-b-2 hover:border-[#f6a623] pb-0.5 transition\" data-bind=\"chrome.button_006\"></button>\n      </div>\n      <a id=\"nav-contact-btn\" href=\"#contact\" class=\"bg-white hover:bg-white/90 text-[#0f2a4d] font-bold text-sm px-4 md:px-5 py-2 md:py-2.5 rounded-full transition shrink-0\" data-bind=\"chrome.a_007\"></a>\n      <button type=\"button\" aria-label=\"Menu\" onclick=\"openMobileMenu()\" class=\"md:hidden flex flex-col gap-1.5 p-1\">\n        <span class=\"w-6 h-0.5 bg-white block\"></span>\n        <span class=\"w-6 h-0.5 bg-white block\"></span>\n        <span class=\"w-6 h-0.5 bg-white block\"></span>\n      </button>\n    </div>\n    </nav>\n  </div>\n  <div id=\"mobile-menu\" onclick=\"if(event.target===this)closeMobileMenu()\" class=\"hidden fixed inset-0 z-50 bg-[#0f2a4d]/25 backdrop-blur-md flex items-end justify-center p-4 md:hidden\">\n    <div id=\"mobile-menu-sheet\" class=\"w-full max-w-sm flex flex-col gap-3\">\n      <div id=\"mobile-menu-card\" class=\"w-full bg-[#fbf8f1] border border-[#ded8cc] text-[#0f2a4d] rounded-[28px] p-4 flex flex-col gap-3\">\n        <div class=\"w-10 h-1 rounded-full bg-[#0f2a4d]/20 mx-auto\"></div>\n        <div class=\"flex flex-col divide-y divide-[#0f2a4d]/10 text-center\">\n          <a href=\"index.html\" onclick=\"document.getElementById('mobile-menu').classList.add('hidden')\" class=\"py-3.5 font-semibold text-base\" data-bind=\"chrome.a_008\"></a>\n          <a href=\"location.html\" onclick=\"document.getElementById('mobile-menu').classList.add('hidden')\" class=\"py-3.5 font-semibold text-base\" data-bind=\"chrome.a_009\"></a>\n          <a href=\"#about\" onclick=\"document.getElementById('mobile-menu').classList.add('hidden')\" class=\"py-3.5 font-semibold text-base\" data-bind=\"chrome.a_010\"></a>\n          <a href=\"#faq\" onclick=\"document.getElementById('mobile-menu').classList.add('hidden')\" class=\"py-3.5 font-semibold text-base\" data-bind=\"chrome.a_011\"></a>\n        </div>\n        <div class=\"flex justify-between items-center px-2 pt-1\">\n          <div class=\"flex items-center gap-2 text-sm font-semibold\">\n            <button type=\"button\" class=\"font-bold border-b-2 border-[#f6a623] pb-0.5\" data-bind=\"chrome.button_012\"></button>\n            <span class=\"opacity-30\">|</span>\n            <button type=\"button\" data-bind=\"chrome.button_013\"></button>\n          </div>\n          <a href=\"#contact\" onclick=\"document.getElementById('mobile-menu').classList.add('hidden')\" class=\"bg-[#0f2a4d] text-white font-bold text-sm px-5 py-2.5 rounded-full\" data-bind=\"chrome.a_014\"></a>\n        </div>\n      </div>\n      <button id=\"mobile-menu-cancel\" type=\"button\" onclick=\"closeMobileMenu()\" class=\"w-full py-3.5 rounded-2xl bg-[#fbf8f1] text-[#0f2a4d] font-bold text-base\" data-bind=\"chrome.button_015\"></button>\n    </div>\n  </div>\n\n  \n  <div id=\"locations-dropdown\" class=\"hidden fixed top-20 left-6 md:left-12 z-40 bg-[#fbf8f1] border border-[#ded8cc] text-[#0f2a4d] rounded-2xl p-4 flex flex-col gap-2 min-w-[240px]\">\n    <a href=\"location.html\" class=\"px-3 py-2 rounded-xl hover:bg-[#f0ece2] font-medium text-sm\" data-bind=\"chrome.a_016\"></a>\n    <a href=\"location.html\" class=\"px-3 py-2 rounded-xl hover:bg-[#f0ece2] font-medium text-sm\" data-bind=\"chrome.a_017\"></a>\n  </div>\n  \n\n  \n  <div id=\"nav-wrap-sticky\" data-semantic=\"sr-nav-wrap\" class=\"fixed top-0 left-0 w-full z-50 transition-transform duration-300 ease-in-out\" style=\"transform: translateY(-100%);\">\n    <nav data-semantic=\"sr-nav\" class=\"w-full py-5 px-6 md:py-4 md:px-12 flex justify-between items-center bg-[#fbf8f1] transition-colors duration-300 ease-in-out bg-white\">\n      <div class=\"flex items-center gap-8\">\n        <a href=\"#\" class=\"flex items-center shrink-0\">\n          <img src=\"sky-riders-native.svg\" alt=\"SkyRiders\" class=\"h-10 w-auto\" />\n        </a>\n        <div class=\"hidden md:flex items-center gap-10 text-[#0f2a4d] text-base font-medium\">\n          <a href=\"#\" class=\"border-b-2 border-[#f6a623] pb-0.5 transition\" data-bind=\"chrome.a_018\"></a>\n          <button type=\"button\" onclick=\"toggleLocationsDropdown(this)\" class=\"hover:border-b-2 hover:border-[#f6a623] pb-0.5 transition\" data-bind=\"chrome.button_019\"></button>\n          <a href=\"#about\" class=\"hover:border-b-2 hover:border-[#f6a623] pb-0.5 transition\" data-bind=\"chrome.a_020\"></a>\n          <a href=\"#faq\" class=\"hover:border-b-2 hover:border-[#f6a623] pb-0.5 transition\" data-bind=\"chrome.a_021\"></a>\n        </div>\n      </div>\n      <div class=\"flex items-center gap-5\">\n        <a href=\"#contact\" class=\"bg-[#0f2a4d] hover:bg-[#143a66] text-white font-semibold text-sm px-5 py-2.5 rounded-full transition\" data-bind=\"chrome.a_022\"></a>\n        <button type=\"button\" onclick=\"openMobileMenu()\" class=\"md:hidden text-[#0f2a4d] p-2\" aria-label=\"Menu\">\n          <svg class=\"w-6 h-6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" viewBox=\"0 0 24 24\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M4 6h16M4 12h16M4 18h16\"/></svg>\n        </button>\n      </div>\n    </nav>\n  </div>\n  \n\n  <section id=\"first-section\"\n    class=\"relative overflow-hidden w-full min-h-screen pt-28 md:pt-0 flex flex-col justify-end gap-8 pb-10 bg-[#102538]\"\n  >\n    <video id=\"hero-vid-desktop\" autoplay muted loop playsinline class=\"hidden md:block absolute inset-0 w-full h-full object-cover z-0\"></video>\n    <video id=\"hero-vid-mobile\" autoplay muted loop playsinline class=\"block md:hidden absolute inset-0 w-full h-full object-cover z-0\"></video>\n    <div class=\"absolute inset-0 bg-black/25 z-0 pointer-events-none\"></div>\n    \n    <div class=\"relative z-10 w-full max-w-[1680px] mx-auto px-6 md:px-12 flex flex-col gap-6\">\n      <h1 class=\"text-white text-5xl md:text-7xl font-bold leading-tight max-w-4xl\" data-bind=\"first-section.h1_023\"></h1>\n      <p class=\"text-white/90 text-sm md:text-base font-normal max-w-2xl leading-relaxed\" data-bind=\"first-section.p_024\"></p>\n      <div class=\"flex flex-wrap items-center gap-4\">\n        <a href=\"#book\" class=\"bg-[#f6a623] hover:bg-[#ffac4c] text-white font-bold text-base px-7 py-4 rounded-full transition\" data-bind=\"first-section.a_025\"></a>\n        <a href=\"#whatsapp\" class=\"bg-white/25 backdrop-blur-md text-white font-bold text-base px-7 py-4 rounded-full transition flex items-center gap-2\">\n          <svg class=\"w-5 h-5 text-white shrink-0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" viewBox=\"0 0 24 24\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z\"/></svg>\n          <span data-bind=\"first-section.span_026\"></span>\n        </a>\n      </div>\n    </div>\n\n    \n    <div class=\"relative z-10 w-full max-w-[1680px] mx-auto px-6 md:px-12 flex flex-col md:flex-row items-stretch gap-3\">\n      \n      <div class=\"flex-1 min-w-0 flex flex-col md:flex-row items-stretch gap-3\">\n        \n        <div class=\"relative flex-1\">\n          <button type=\"button\" onclick=\"toggleHeroSelect('loc-select-menu')\" class=\"w-full flex items-center gap-3 px-4 py-3 bg-[#0f2a4d]/25 backdrop-blur-md rounded-2xl text-left\">\n            <div class=\"w-auto shrink-0 text-[#f6a623]\">\n              <svg class=\"w-5 h-5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" viewBox=\"0 0 24 24\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 21s-6-5.686-6-10a6 6 0 1112 0c0 4.314-6 10-6 10z\"/><circle cx=\"12\" cy=\"11\" r=\"2\"/></svg>\n            </div>\n            <span id=\"loc-select-label\" class=\"flex-1 text-white font-medium text-sm\" data-bind=\"first-section.span_027\"></span>\n            <span class=\"text-white/70 text-xs\">▾</span>\n          </button>\n          <div id=\"loc-select-menu\" class=\"hidden absolute bottom-full left-0 mb-2 w-full bg-[#0f2a4d]/25 backdrop-blur-md rounded-2xl p-2 flex flex-col gap-1 z-30\">\n            <button type=\"button\" onclick=\"pickHeroOption('loc-select-label','loc-select-menu',this.textContent)\" class=\"w-full text-left px-3 py-2 rounded-xl text-white text-sm font-medium hover:bg-white/15\" data-bind=\"first-section.button_028\"></button>\n            <button type=\"button\" onclick=\"pickHeroOption('loc-select-label','loc-select-menu',this.textContent)\" class=\"w-full text-left px-3 py-2 rounded-xl text-white text-sm font-medium hover:bg-white/15\" data-bind=\"first-section.button_029\"></button>\n          </div>\n        </div>\n\n        \n        <div class=\"relative flex-1\">\n          <button type=\"button\" onclick=\"toggleHeroSelect('dur-select-menu')\" class=\"w-full flex items-center gap-3 px-4 py-3 bg-[#0f2a4d]/25 backdrop-blur-md rounded-2xl text-left\">\n            <div class=\"w-auto shrink-0 text-[#f6a623]\">\n              <svg class=\"w-5 h-5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 7v5l3 3\"/></svg>\n            </div>\n            <span id=\"dur-select-label\" class=\"flex-1 text-white font-medium text-sm\" data-bind=\"first-section.span_030\"></span>\n            <span class=\"text-white/70 text-xs\">▾</span>\n          </button>\n          <div id=\"dur-select-menu\" class=\"hidden absolute bottom-full left-0 mb-2 w-full bg-[#0f2a4d]/25 backdrop-blur-md rounded-2xl p-2 flex flex-col gap-1 z-30\">\n            <button type=\"button\" onclick=\"pickHeroOption('dur-select-label','dur-select-menu',this.textContent)\" class=\"w-full text-left px-3 py-2 rounded-xl text-white text-sm font-medium hover:bg-white/15\" data-bind=\"first-section.button_031\"></button>\n            <button type=\"button\" onclick=\"pickHeroOption('dur-select-label','dur-select-menu',this.textContent)\" class=\"w-full text-left px-3 py-2 rounded-xl text-white text-sm font-medium hover:bg-white/15\" data-bind=\"first-section.button_032\"></button>\n            <button type=\"button\" onclick=\"pickHeroOption('dur-select-label','dur-select-menu',this.textContent)\" class=\"w-full text-left px-3 py-2 rounded-xl text-white text-sm font-medium hover:bg-white/15\" data-bind=\"first-section.button_033\"></button>\n            <button type=\"button\" onclick=\"pickHeroOption('dur-select-label','dur-select-menu',this.textContent)\" class=\"w-full text-left px-3 py-2 rounded-xl text-white text-sm font-medium hover:bg-white/15\" data-bind=\"first-section.button_034\"></button>\n          </div>\n        </div>\n      </div>\n\n      \n      <div class=\"w-auto shrink-0 flex\">\n        <button type=\"button\" class=\"w-full md:w-auto flex items-center justify-center gap-3 bg-white hover:bg-[#f0ece2] text-[#0f2a4d] font-bold text-sm px-8 py-3 rounded-full transition\">\n          <div class=\"w-auto shrink-0 flex items-center\">\n            <svg class=\"w-5 h-5 text-[#f6a623]\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" viewBox=\"0 0 24 24\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M5 12h14M12 5l7 7-7 7\"/></svg>\n          </div>\n          <span data-bind=\"first-section.span_035\"></span>\n        </button>\n      </div>\n    </div>\n  </section>\n\n  \n  <section id=\"locations\" data-semantic=\"sr-section sr-section--flush\" class=\"w-full py-12 flex flex-col gap-8 px-0 overflow-x-hidden\">\n    \n    <div data-semantic=\"sr-section__inner\" class=\"w-full px-6 md:px-12 h-auto flex items-center gap-6\">\n      <div class=\"flex flex-col shrink-0\">\n        <span class=\"text-sm font-bold uppercase\" data-bind=\"locations.span_036\"></span>\n        <h2 class=\"text-2xl md:text-4xl font-bold text-[#f6a623]\" data-bind=\"locations.h2_037\"></h2>\n      </div>\n      <div class=\"flex-1 h-px bg-[#0f2a4d]\"></div>\n    </div>\n\n    \n    <div id=\"loc-home-swiper\" data-semantic=\"sr-swiper\" class=\"swiper w-full px-6 md:px-12\">\n      <div class=\"swiper-wrapper\">\n        \n        <div class=\"swiper-slide aspect-[9/16] md:aspect-[3/2] px-6 py-6 flex flex-col justify-between bg-cover bg-center text-white rounded-2xl\" style=\"background-image: url('https://images.unsplash.com/photo-1518182170546-07661fd94144?auto=format&fit=crop&w=900&q=80');\">\n          <div class=\"w-full flex flex-col items-start gap-1 mt-auto\">\n            <span class=\"text-xs uppercase\" data-bind=\"locations.span_038\"></span>\n            <h3 class=\"text-2xl font-bold\" data-bind=\"locations.h3_039\"></h3>\n            <span class=\"inline-flex items-center bg-[#f6a623] hover:bg-[#e59514] text-white font-bold text-sm px-5 py-2 rounded-full transition mt-2\" data-bind=\"locations.span_040\"></span>\n          </div>\n        </div>\n        \n        <div class=\"swiper-slide aspect-[9/16] md:aspect-[3/2] px-6 py-6 flex flex-col justify-between bg-cover bg-center text-white rounded-2xl\" style=\"background-image: url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80');\">\n          <div class=\"w-full flex flex-col items-start gap-1 mt-auto\">\n            <span class=\"text-xs uppercase\" data-bind=\"locations.span_041\"></span>\n            <h3 class=\"text-2xl font-bold\" data-bind=\"locations.h3_042\"></h3>\n            <span class=\"inline-flex items-center bg-[#f6a623] hover:bg-[#e59514] text-white font-bold text-sm px-5 py-2 rounded-full transition mt-2\" data-bind=\"locations.span_043\"></span>\n          </div>\n        </div>\n      </div>\n    </div>\n\n    \n    <div class=\"w-full px-6 md:px-12 flex justify-end items-center gap-3\">\n      <button id=\"loc-home-prev\" type=\"button\" aria-label=\"Previous\" class=\"w-10 h-10 rounded-full border border-[#0f2a4d] text-[#0f2a4d] flex items-center justify-center transition\">←</button>\n      <button id=\"loc-home-next\" type=\"button\" aria-label=\"Next\" class=\"w-10 h-10 rounded-full border border-[#f6a623] bg-[#f6a623] text-[#0f2a4d] flex items-center justify-center transition\">→</button>\n    </div>\n\n    \n    <div class=\"w-full px-6 md:px-12 flex items-center gap-4\">\n      <div class=\"flex-1 h-px bg-[#0f2a4d]\"></div>\n      <span class=\"text-sm md:text-base font-bold uppercase tracking-wider text-[#0f2a4d] whitespace-nowrap shrink-0\" data-bind=\"locations.span_044\"></span>\n    </div>\n  </section>\n\n  \n  <section id=\"third-section\" class=\"w-full p-4 md:p-6 min-[1681px]:p-0\">\n    <div\n      class=\"w-full py-12 flex flex-col gap-8 bg-cover bg-center rounded-2xl\"\n      style=\"background-image: url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80');\"\n    >\n    \n    <div class=\"w-full px-6 md:px-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 text-white\">\n      <div class=\"flex-1 flex flex-col gap-3\">\n        <span class=\"text-sm font-bold uppercase\" data-bind=\"third-section.span_045\"></span>\n        <h2 class=\"text-3xl md:text-5xl font-bold text-[#f6a623]\" data-bind=\"third-section.h2_046\"></h2>\n        <p class=\"text-base\" data-bind=\"third-section.p_047\"></p>\n      </div>\n      <div class=\"w-auto shrink-0\">\n        <a href=\"#locations\" class=\"inline-flex items-center bg-[#f6a623] hover:bg-[#e59514] text-white font-bold text-sm px-6 py-3 rounded-full transition\" data-bind=\"third-section.a_048\"></a>\n      </div>\n    </div>\n\n    \n    <div id=\"mtf-swiper\" data-semantic=\"sr-swiper\" class=\"swiper w-full px-6 md:px-12\">\n      <div class=\"swiper-wrapper\">\n        <div class=\"swiper-slide aspect-video px-6 py-6 flex flex-col justify-evenly bg-white text-[#0f2a4d] rounded-2xl\">\n          <div class=\"w-full flex flex-col items-start gap-2\">\n            <h3 class=\"text-2xl font-bold\" data-bind=\"third-section.h3_049\"></h3>\n            <p class=\"text-base\" data-bind=\"third-section.p_050\"></p>\n          </div>\n          <div class=\"w-full h-auto shrink-0 flex justify-end\">\n            <span class=\"material-symbols-outlined text-[#f6a623]\" style=\"font-size: 2.25rem;\" aria-hidden=\"true\">air</span>\n          </div>\n        </div>\n        <div class=\"swiper-slide aspect-video px-6 py-6 flex flex-col justify-evenly bg-white text-[#0f2a4d] rounded-2xl\">\n          <div class=\"w-full flex flex-col items-start gap-2\">\n            <h3 class=\"text-2xl font-bold\" data-bind=\"third-section.h3_051\"></h3>\n            <p class=\"text-base\" data-bind=\"third-section.p_052\"></p>\n          </div>\n          <div class=\"w-full h-auto shrink-0 flex justify-end\">\n            <span class=\"material-symbols-outlined text-[#f6a623]\" style=\"font-size: 2.25rem;\" aria-hidden=\"true\">verified_user</span>\n          </div>\n        </div>\n        <div class=\"swiper-slide aspect-video px-6 py-6 flex flex-col justify-evenly bg-white text-[#0f2a4d] rounded-2xl\">\n          <div class=\"w-full flex flex-col items-start gap-2\">\n            <h3 class=\"text-2xl font-bold\" data-bind=\"third-section.h3_053\"></h3>\n            <p class=\"text-base\" data-bind=\"third-section.p_054\"></p>\n          </div>\n          <div class=\"w-full h-auto shrink-0 flex justify-end\">\n            <span class=\"material-symbols-outlined text-[#f6a623]\" style=\"font-size: 2.25rem;\" aria-hidden=\"true\">timer</span>\n          </div>\n        </div>\n      </div>\n    </div>\n\n    \n    <div class=\"w-full px-6 md:px-12 flex justify-end items-center gap-3\">\n      <button id=\"mtf-prev\" type=\"button\" aria-label=\"Previous\" class=\"w-10 h-10 rounded-full border border-white text-white flex items-center justify-center transition\">←</button>\n      <button id=\"mtf-next\" type=\"button\" aria-label=\"Next\" class=\"w-10 h-10 rounded-full border border-[#f6a623] bg-[#f6a623] text-[#0f2a4d] flex items-center justify-center transition\">→</button>\n    </div>\n    </div>\n  </section>\n\n  \n  <section class=\"w-full h-auto px-6 md:px-12 py-12 flex flex-col items-center text-center gap-8\">\n    \n    <div class=\"w-full\">\n      <h2 class=\"text-2xl md:text-4xl font-bold\" data-bind=\"section_04.h2_055\"></h2>\n    </div>\n\n    \n    <div class=\"w-full flex flex-col md:flex-row justify-center gap-6\">\n      <div class=\"flex-1 flex flex-col items-center\">\n        <h3 class=\"flex flex-col items-center gap-1\">\n          <span class=\"text-4xl md:text-6xl font-bold\" data-bind=\"section_04.span_056\"></span>\n          <span class=\"text-sm !font-normal\" data-bind=\"section_04.span_057\"></span>\n        </h3>\n      </div>\n      <div class=\"flex-1 flex flex-col items-center\">\n        <h3 class=\"flex flex-col items-center gap-1\">\n          <span class=\"text-4xl md:text-6xl font-bold\" data-bind=\"section_04.span_058\"></span>\n          <span class=\"text-sm !font-normal\" data-bind=\"section_04.span_059\"></span>\n        </h3>\n      </div>\n      <div class=\"flex-1 flex flex-col items-center\">\n        <h3 class=\"flex flex-col items-center gap-1\">\n          <span class=\"text-4xl md:text-6xl font-bold\" data-bind=\"section_04.span_060\"></span>\n          <span class=\"text-sm !font-normal\" data-bind=\"section_04.span_061\"></span>\n        </h3>\n      </div>\n      <div class=\"flex-1 flex flex-col items-center\">\n        <h3 class=\"flex flex-col items-center gap-1\">\n          <span class=\"text-4xl md:text-6xl font-bold\" data-bind=\"section_04.span_062\"></span>\n          <span class=\"text-sm !font-normal\" data-bind=\"section_04.span_063\"></span>\n        </h3>\n      </div>\n    </div>\n  </section>\n\n  \n  <section class=\"w-full h-auto px-6 md:px-12 py-12 flex flex-col gap-8 bg-[#1e3963] text-white\">\n    \n    <div class=\"w-full flex flex-col gap-3\">\n      <span class=\"text-sm font-bold uppercase text-white\" data-bind=\"section_05.span_064\"></span>\n      <div class=\"w-full flex flex-col md:flex-row md:items-center justify-between gap-4\">\n        <h2 class=\"flex-1 text-2xl md:text-4xl font-bold text-[#f6a623]\" data-bind=\"section_05.h2_065\"></h2>\n        <a href=\"#reviews\" class=\"w-auto shrink-0 text-center bg-white text-[#0f2a4d] font-bold text-sm px-6 py-3 rounded-full hover:bg-[#f0ece2] transition\" data-bind=\"section_05.a_066\"></a>\n      </div>\n    </div>\n\n    \n    <div class=\"w-full flex flex-col md:flex-row gap-6\">\n      \n      <div class=\"flex-1 aspect-[5/4] px-6 py-6 flex flex-col justify-center gap-5 bg-[#0f1f36] text-white rounded-2xl\">\n        <div class=\"flex items-center gap-1 text-[#f6a623]\" aria-label=\"5 out of 5 stars\">\n          <span class=\"material-symbols-outlined text-base\" style=\"font-variation-settings: 'FILL' 1;\">star</span>\n          <span class=\"material-symbols-outlined text-base\" style=\"font-variation-settings: 'FILL' 1;\">star</span>\n          <span class=\"material-symbols-outlined text-base\" style=\"font-variation-settings: 'FILL' 1;\">star</span>\n          <span class=\"material-symbols-outlined text-base\" style=\"font-variation-settings: 'FILL' 1;\">star</span>\n          <span class=\"material-symbols-outlined text-base\" style=\"font-variation-settings: 'FILL' 1;\">star</span>\n        </div>\n        <div>\n          <p class=\"text-xl md:text-2xl font-bold leading-snug\" data-bind=\"section_05.p_067\"></p>\n        </div>\n        <div class=\"flex items-center gap-3\">\n          <div class=\"w-auto shrink-0\">\n            <img src=\"https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80\" alt=\"Profile\" class=\"w-12 h-12 rounded-full object-cover\" />\n          </div>\n          <div class=\"flex flex-col\">\n            <strong class=\"text-sm font-bold\" data-bind=\"section_05.strong_068\"></strong>\n            <span class=\"text-xs\" data-bind=\"section_05.span_069\"></span>\n          </div>\n        </div>\n      </div>\n\n      \n      <div\n        class=\"flex-1 aspect-[5/4] px-6 py-6 flex flex-col justify-end bg-cover bg-center rounded-2xl\"\n        style=\"background-image: url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=900&q=80');\"\n      >\n        <button type=\"button\" class=\"w-fit self-center px-6 bg-white/25 backdrop-blur-md hover:bg-white/35 border border-white/30 text-white font-bold text-sm py-3 rounded-full transition\" data-bind=\"section_05.button_070\"></button>\n      </div>\n\n      \n      <div class=\"flex-1 aspect-[5/4] px-6 py-6 flex flex-col justify-center items-start text-left gap-4 bg-white text-[#0f2a4d] rounded-2xl\">\n        <div class=\"flex flex-col items-start gap-2\">\n          <div class=\"flex items-center justify-start gap-3\">\n            <h3 class=\"text-5xl md:text-6xl font-bold leading-none\" data-bind=\"section_05.h3_071\"></h3>\n            <div class=\"flex items-center gap-0.5 text-[#f6a623]\" aria-label=\"5 out of 5 stars\">\n              <span class=\"material-symbols-outlined text-lg\" style=\"font-variation-settings: 'FILL' 1;\">star</span>\n              <span class=\"material-symbols-outlined text-lg\" style=\"font-variation-settings: 'FILL' 1;\">star</span>\n              <span class=\"material-symbols-outlined text-lg\" style=\"font-variation-settings: 'FILL' 1;\">star</span>\n              <span class=\"material-symbols-outlined text-lg\" style=\"font-variation-settings: 'FILL' 1;\">star</span>\n              <span class=\"material-symbols-outlined text-lg\" style=\"font-variation-settings: 'FILL' 1;\">star</span>\n            </div>\n          </div>\n          <span class=\"text-sm font-bold\" data-bind=\"section_05.span_072\"></span>\n        </div>\n        <div>\n          <p class=\"text-sm\" data-bind=\"section_05.p_073\"></p>\n        </div>\n      </div>\n    </div>\n  </section>\n\n  \n  <section class=\"w-full h-auto py-12 flex flex-col gap-8\">\n    \n    <div class=\"w-full px-6 md:px-12 flex flex-col items-center text-center gap-2\">\n      <span class=\"text-sm font-bold uppercase\" data-bind=\"section_06.span_074\"></span>\n      <h2 class=\"text-2xl md:text-4xl font-bold text-[#f6a623]\" data-bind=\"section_06.h2_075\"></h2>\n      <p class=\"text-base\" data-bind=\"section_06.p_076\"></p>\n    </div>\n\n    \n    <div id=\"team-carousel\" class=\"w-full px-6 md:px-12 flex flex-wrap justify-center md:flex-nowrap gap-6 md:overflow-x-auto md:scroll-smooth\">\n      <div onclick=\"openGalleryLb(0)\" class=\"relative cursor-pointer w-[calc(50%-0.75rem)] md:w-[calc((100%-6rem)/5)] shrink-0 aspect-square rounded-2xl bg-cover bg-center\" style=\"background-image: url('https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=600&q=80');\">\n        <button type=\"button\" onclick=\"event.stopPropagation();openGalleryLb(0)\" aria-label=\"Fullscreen image\" class=\"absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-black/20 backdrop-blur-sm text-white flex items-center justify-center hover:bg-black/40 transition\"><span class=\"material-symbols-outlined text-[18px]\">fullscreen</span></button>\n      </div>\n      <div onclick=\"openGalleryLb(1)\" class=\"relative cursor-pointer w-[calc(50%-0.75rem)] md:w-[calc((100%-6rem)/5)] shrink-0 aspect-square rounded-2xl bg-cover bg-center\" style=\"background-image: url('https://images.unsplash.com/photo-1518182170546-07661fd94144?auto=format&fit=crop&w=600&q=80');\">\n        <button type=\"button\" onclick=\"event.stopPropagation();openGalleryLb(1)\" aria-label=\"Fullscreen image\" class=\"absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-black/20 backdrop-blur-sm text-white flex items-center justify-center hover:bg-black/40 transition\"><span class=\"material-symbols-outlined text-[18px]\">fullscreen</span></button>\n      </div>\n      <div onclick=\"openGalleryLb(2)\" class=\"relative cursor-pointer w-[calc(50%-0.75rem)] md:w-[calc((100%-6rem)/5)] shrink-0 aspect-square rounded-2xl bg-cover bg-center\" style=\"background-image: url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80');\">\n        <button type=\"button\" onclick=\"event.stopPropagation();openGalleryLb(2)\" aria-label=\"Fullscreen image\" class=\"absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-black/20 backdrop-blur-sm text-white flex items-center justify-center hover:bg-black/40 transition\"><span class=\"material-symbols-outlined text-[18px]\">fullscreen</span></button>\n      </div>\n      <div onclick=\"openGalleryLb(3)\" class=\"relative cursor-pointer w-[calc(50%-0.75rem)] md:w-[calc((100%-6rem)/5)] shrink-0 aspect-square rounded-2xl bg-cover bg-center\" style=\"background-image: url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=600&q=80');\">\n        <button type=\"button\" onclick=\"event.stopPropagation();openGalleryLb(3)\" aria-label=\"Fullscreen image\" class=\"absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-black/20 backdrop-blur-sm text-white flex items-center justify-center hover:bg-black/40 transition\"><span class=\"material-symbols-outlined text-[18px]\">fullscreen</span></button>\n      </div>\n      <div onclick=\"openGalleryLb(4)\" class=\"relative cursor-pointer w-[calc(50%-0.75rem)] md:w-[calc((100%-6rem)/5)] shrink-0 aspect-square rounded-2xl bg-cover bg-center\" style=\"background-image: url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80');\">\n        <button type=\"button\" onclick=\"event.stopPropagation();openGalleryLb(4)\" aria-label=\"Fullscreen image\" class=\"absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-black/20 backdrop-blur-sm text-white flex items-center justify-center hover:bg-black/40 transition\"><span class=\"material-symbols-outlined text-[18px]\">fullscreen</span></button>\n      </div>\n    </div>\n  </section>\n\n  \n  <section id=\"about\" class=\"w-full h-auto px-6 md:px-12 py-12 flex flex-col gap-8\">\n    <div class=\"w-full h-px bg-[#0f2a4d]\"></div>\n\n    \n    <div class=\"w-full flex flex-col gap-2\">\n      <span class=\"text-sm font-bold uppercase\" data-bind=\"about.span_077\"></span>\n      <h2 class=\"text-3xl md:text-5xl font-bold text-[#f6a623] flex flex-col gap-1\">\n        <span data-bind=\"about.span_078\"></span>\n        <span data-bind=\"about.span_079\"></span>\n      </h2>\n    </div>\n\n    \n    <div class=\"w-full flex flex-col md:flex-row gap-8\">\n      <p class=\"flex-1 text-base\" data-bind=\"about.p_080\"></p>\n      <p class=\"flex-1 text-base\" data-bind=\"about.p_081\"></p>\n    </div>\n\n    <div class=\"w-full px-6 md:px-12\"><div class=\"w-full h-px bg-[#0f2a4d]\"></div></div>\n  </section>\n\n  \n  <section class=\"w-full h-auto py-12 flex flex-col gap-8 bg-[#1e3963] text-white\">\n    <div class=\"w-full px-6 md:px-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 text-white\">\n      <div class=\"flex-1 flex flex-col gap-2\">\n        <span class=\"text-sm font-bold uppercase text-white\" data-bind=\"section_08.span_082\"></span>\n        <h2 class=\"text-3xl md:text-5xl font-bold text-white\" data-bind=\"section_08.h2_083\"></h2>\n      </div>\n      <div class=\"w-auto shrink-0 max-w-sm\">\n        <p class=\"text-sm text-white\" data-bind=\"section_08.p_084\"></p>\n      </div>\n    </div>\n\n    <div id=\"team-carousel-wrap\" class=\"w-full px-6 md:px-12 overflow-hidden\">\n      <div id=\"team-carousel-track\" class=\"flex gap-6 md:gap-8 will-change-transform items-stretch\">\n        \n        <div class=\"contents md:flex md:flex-col md:gap-4 md:flex-1 md:min-w-0\">\n          <div class=\"hidden md:flex w-full flex-col items-center gap-1.5\">\n            <span class=\"text-xs font-bold uppercase tracking-wider text-white whitespace-nowrap\" data-bind=\"section_08.span_085\"></span>\n            <div class=\"w-full h-2 border-t-2 border-l-2 border-r-2 border-[#f6a623]/80 rounded-t-md\"></div>\n          </div>\n          <div class=\"contents md:grid md:grid-cols-3 md:gap-4 md:items-stretch\">\n            <div class=\"w-full md:w-auto shrink-0 md:shrink h-full min-h-[240px] px-4 py-6 flex flex-col items-center justify-center gap-4 bg-white text-[#0f2a4d] rounded-2xl\">\n              <div class=\"p-1.5 border-2 border-[#f6a623] bg-white rounded-full\">\n                <div class=\"w-36 h-36 md:w-20 md:h-20 rounded-full bg-cover bg-center\" style=\"background-image: url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80');\"></div>\n              </div>\n              <div class=\"flex flex-col items-center text-center gap-1\">\n                <h3 class=\"text-xl font-bold\" data-bind=\"section_08.h3_086\"></h3>\n                <span class=\"text-sm\" data-bind=\"section_08.span_087\"></span>\n              </div>\n            </div>\n            <div class=\"w-full md:w-auto shrink-0 md:shrink h-full min-h-[240px] px-4 py-6 flex flex-col items-center justify-center gap-4 bg-white text-[#0f2a4d] rounded-2xl\">\n              <div class=\"p-1.5 border-2 border-[#f6a623] bg-white rounded-full\">\n                <div class=\"w-36 h-36 md:w-20 md:h-20 rounded-full bg-cover bg-center\" style=\"background-image: url('https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80');\"></div>\n              </div>\n              <div class=\"flex flex-col items-center text-center gap-1\">\n                <h3 class=\"text-xl font-bold\" data-bind=\"section_08.h3_088\"></h3>\n                <span class=\"text-sm\" data-bind=\"section_08.span_089\"></span>\n              </div>\n            </div>\n            <div class=\"w-full md:w-auto shrink-0 md:shrink h-full min-h-[240px] px-4 py-6 flex flex-col items-center justify-center gap-4 bg-white text-[#0f2a4d] rounded-2xl\">\n              <div class=\"p-1.5 border-2 border-[#f6a623] bg-white rounded-full\">\n                <div class=\"w-36 h-36 md:w-20 md:h-20 rounded-full bg-cover bg-center\" style=\"background-image: url('https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80');\"></div>\n              </div>\n              <div class=\"flex flex-col items-center text-center gap-1\">\n                <h3 class=\"text-xl font-bold\" data-bind=\"section_08.h3_090\"></h3>\n                <span class=\"text-sm\" data-bind=\"section_08.span_091\"></span>\n              </div>\n            </div>\n          </div>\n        </div>\n\n        \n        <div class=\"contents md:flex md:flex-col md:gap-4 md:flex-1 md:min-w-0\">\n          <div class=\"hidden md:flex w-full flex-col items-center gap-1.5\">\n            <span class=\"text-xs font-bold uppercase tracking-wider text-white whitespace-nowrap\" data-bind=\"section_08.span_092\"></span>\n            <div class=\"w-full h-2 border-t-2 border-l-2 border-r-2 border-white/60 rounded-t-md\"></div>\n          </div>\n          <div class=\"contents md:grid md:grid-cols-3 md:gap-4 md:items-stretch\">\n            <div class=\"w-full md:w-auto shrink-0 md:shrink h-full min-h-[240px] px-4 py-6 flex flex-col items-center justify-center gap-4 bg-white text-[#0f2a4d] rounded-2xl\">\n              <div class=\"p-1.5 border-2 border-[#f6a623] bg-white rounded-full\">\n                <div class=\"w-36 h-36 md:w-20 md:h-20 rounded-full bg-cover bg-center\" style=\"background-image: url('https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80');\"></div>\n              </div>\n              <div class=\"flex flex-col items-center text-center gap-1\">\n                <h3 class=\"text-xl font-bold\" data-bind=\"section_08.h3_093\"></h3>\n                <span class=\"text-sm\" data-bind=\"section_08.span_094\"></span>\n              </div>\n            </div>\n            <div class=\"w-full md:w-auto shrink-0 md:shrink h-full min-h-[240px] px-4 py-6 flex flex-col items-center justify-center gap-4 bg-white text-[#0f2a4d] rounded-2xl\">\n              <div class=\"p-1.5 border-2 border-[#f6a623] bg-white rounded-full\">\n                <div class=\"w-36 h-36 md:w-20 md:h-20 rounded-full bg-cover bg-center\" style=\"background-image: url('https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80');\"></div>\n              </div>\n              <div class=\"flex flex-col items-center text-center gap-1\">\n                <h3 class=\"text-xl font-bold\" data-bind=\"section_08.h3_095\"></h3>\n                <span class=\"text-sm\" data-bind=\"section_08.span_096\"></span>\n              </div>\n            </div>\n            <div class=\"w-full md:w-auto shrink-0 md:shrink h-full min-h-[240px] px-4 py-6 flex flex-col items-center justify-center gap-4 bg-white text-[#0f2a4d] rounded-2xl\">\n              <div class=\"p-1.5 border-2 border-[#f6a623] bg-white rounded-full\">\n                <div class=\"w-36 h-36 md:w-20 md:h-20 rounded-full bg-cover bg-center\" style=\"background-image: url('https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=600&q=80');\"></div>\n              </div>\n              <div class=\"flex flex-col items-center text-center gap-1\">\n                <h3 class=\"text-xl font-bold\" data-bind=\"section_08.h3_097\"></h3>\n                <span class=\"text-sm\" data-bind=\"section_08.span_098\"></span>\n              </div>\n            </div>\n          </div>\n        </div>\n      </div>\n    </div>\n\n    \n    <div class=\"w-full px-6 md:px-12 flex justify-end items-center gap-3\">\n      <button id=\"team-prev\" type=\"button\" aria-label=\"Previous\" class=\"w-10 h-10 rounded-full border border-white text-white flex items-center justify-center transition\">←</button>\n      <button id=\"team-next\" type=\"button\" aria-label=\"Next\" class=\"w-10 h-10 rounded-full border border-[#f6a623] bg-[#f6a623] text-[#0f2a4d] flex items-center justify-center transition\">→</button>\n    </div>\n  </section>\n\n  \n  <section id=\"fleet-section\" class=\"w-full h-auto px-6 md:px-12 py-12 flex flex-col gap-12\">\n    \n    <div class=\"w-full flex flex-col md:flex-row items-stretch gap-8\">\n      \n      <div class=\"flex-1 flex flex-col justify-between gap-8 py-6 md:py-10\">\n        \n        <div class=\"flex flex-col gap-2\">\n          <span class=\"text-sm font-bold uppercase text-[#0f2a4d]\" data-bind=\"fleet-section.span_099\"></span>\n          <h2 class=\"text-3xl md:text-5xl font-bold text-[#f6a623]\" data-bind=\"fleet-section.h2_100\"></h2>\n          <p class=\"text-base\" data-bind=\"fleet-section.p_101\"></p>\n        </div>\n\n        \n        <div class=\"flex flex-col gap-2\">\n          <h3 class=\"text-2xl font-bold\" data-bind=\"fleet-section.h3_102\"></h3>\n          <span class=\"text-sm text-[#f6a623]\" data-bind=\"fleet-section.span_103\"></span>\n          <p class=\"text-sm\" data-bind=\"fleet-section.p_104\"></p>\n        </div>\n      </div>\n\n      \n      <div class=\"flex-1\">\n        <div class=\"w-full aspect-[4/5] md:aspect-video rounded-2xl bg-cover bg-center\" style=\"background-image: url('https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=900&q=80');\"></div>\n      </div>\n    </div>\n\n    \n    <div class=\"w-full flex flex-col md:flex-row items-stretch gap-8\">\n      \n      <div class=\"flex-1 flex flex-col justify-center\">\n        <div class=\"flex flex-col gap-2\">\n          <h3 class=\"text-2xl font-bold\" data-bind=\"fleet-section.h3_105\"></h3>\n          <span class=\"text-sm text-[#f6a623]\" data-bind=\"fleet-section.span_106\"></span>\n          <p class=\"text-sm\" data-bind=\"fleet-section.p_107\"></p>\n        </div>\n      </div>\n\n      \n      <div class=\"flex-1\">\n        <div class=\"w-full aspect-[4/5] md:aspect-video rounded-2xl bg-cover bg-center\" style=\"background-image: url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80');\"></div>\n      </div>\n    </div>\n  </section>\n\n  \n  <section id=\"faq\" class=\"w-full h-auto px-6 md:px-12 py-12 flex flex-col gap-8\">\n    <div class=\"w-full h-px bg-[#0f2a4d]\"></div>\n\n    <div class=\"w-full flex flex-col md:flex-row gap-8\">\n      \n      <div class=\"w-full md:w-[35%] shrink-0 flex flex-col gap-6\">\n        <div class=\"flex flex-col gap-2\">\n          <span class=\"text-sm font-bold uppercase text-[#f6a623]\" data-bind=\"faq.span_108\"></span>\n          <h2 class=\"text-4xl md:text-5xl font-bold\" data-bind=\"faq.h2_109\"></h2>\n          <p class=\"text-sm\" data-bind=\"faq.p_110\"></p>\n        </div>\n\n        <div class=\"bg-[#1e3963] text-white p-6 rounded-2xl flex flex-col gap-4\">\n          <svg class=\"w-8 h-8 text-[#25d366] shrink-0\" fill=\"currentColor\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M20.52 3.48A11.86 11.86 0 0012.05 0C5.49 0 .16 5.33.16 11.89c0 2.1.55 4.14 1.59 5.95L0 24l6.33-1.66a11.87 11.87 0 005.72 1.46h.01c6.55 0 11.89-5.33 11.89-11.89 0-3.18-1.24-6.16-3.43-8.43zm-8.47 18.3h-.01a9.87 9.87 0 01-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.86 9.86 0 01-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 6.99 2.9a9.82 9.82 0 012.9 7c0 5.45-4.44 9.89-9.89 9.89zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z\"/></svg>\n          <h3 class=\"text-xl font-bold\" data-bind=\"faq.h3_111\"></h3>\n          <p class=\"text-sm\" data-bind=\"faq.p_112\"></p>\n          <a href=\"#whatsapp\" class=\"w-fit inline-flex items-center gap-2 bg-[#25d366] text-white font-bold text-sm px-5 py-3 rounded-full\">\n            <svg class=\"w-4 h-4 shrink-0\" fill=\"currentColor\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M20.52 3.48A11.86 11.86 0 0012.05 0C5.49 0 .16 5.33.16 11.89c0 2.1.55 4.14 1.59 5.95L0 24l6.33-1.66a11.87 11.87 0 005.72 1.46h.01c6.55 0 11.89-5.33 11.89-11.89 0-3.18-1.24-6.16-3.43-8.43zm-8.47 18.3h-.01a9.87 9.87 0 01-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.86 9.86 0 01-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 6.99 2.9a9.82 9.82 0 012.9 7c0 5.45-4.44 9.89-9.89 9.89zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z\"/></svg>\n            <span data-bind=\"faq.span_113\"></span>\n          </a>\n        </div>\n      </div>\n\n      \n      <div id=\"faq-list\" class=\"flex-1 flex flex-col\">\n        <div class=\"bg-gray-100 rounded-2xl border border-[#ded8cc] p-5 flex flex-col gap-2\">\n          <button type=\"button\" onclick=\"toggleFaq(this)\" class=\"w-full flex justify-between items-center text-left font-bold text-base gap-4\">\n            <span data-bind=\"faq.span_114\"></span>\n            <span class=\"faq-icon w-8 h-8 rounded-full border border-[#f6a623] bg-[#f6a623] text-[#0f2a4d] flex items-center justify-center shrink-0\">−</span>\n          </button>\n          <p class=\"text-sm text-[#4a5e79]\" data-bind=\"faq.p_115\"></p>\n        </div>\n\n        <div class=\"p-5 border-b border-[#ded8cc] flex flex-col gap-2\">\n          <button type=\"button\" onclick=\"toggleFaq(this)\" class=\"w-full flex justify-between items-center text-left font-bold text-base gap-4\">\n            <span data-bind=\"faq.span_116\"></span>\n            <span class=\"faq-icon w-8 h-8 rounded-full border border-[#ded8cc] flex items-center justify-center shrink-0\">+</span>\n          </button>\n          <p class=\"hidden text-sm text-[#4a5e79]\" data-bind=\"faq.p_117\"></p>\n        </div>\n\n        <div class=\"p-5 flex flex-col gap-2\" data-faq-last=\"1\">\n          <button type=\"button\" onclick=\"toggleFaq(this)\" class=\"w-full flex justify-between items-center text-left font-bold text-base gap-4\">\n            <span data-bind=\"faq.span_118\"></span>\n            <span class=\"faq-icon w-8 h-8 rounded-full border border-[#ded8cc] flex items-center justify-center shrink-0\">+</span>\n          </button>\n          <p class=\"hidden text-sm text-[#4a5e79]\" data-bind=\"faq.p_119\"></p>\n        </div>\n      </div>\n    </div>\n  </section>\n\n  \n  <section class=\"w-full h-auto px-6 md:px-12 py-12 flex\">\n    <div\n      class=\"w-full min-h-[320px] max-h-[50vh] px-8 py-12 rounded-2xl bg-cover bg-center text-white flex flex-col items-center justify-center text-center gap-6\"\n      style=\"background-image: url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80');\"\n    >\n      <div id=\"final-cta-content\" class=\"flex flex-col items-center text-center gap-6\">\n      <h2 class=\"text-3xl md:text-5xl font-bold\" data-bind=\"section_11.h2_120\"></h2>\n      <p class=\"text-base max-w-xl\" data-bind=\"section_11.p_121\"></p>\n      <div class=\"flex flex-wrap justify-center items-center gap-4\">\n        <a href=\"#book\" class=\"bg-[#f6a623] text-[#0f2a4d] font-bold text-base px-7 py-4 rounded-full\" data-bind=\"section_11.a_122\"></a>\n        <a href=\"#whatsapp\" class=\"bg-white/25 backdrop-blur-md text-white font-bold text-base px-7 py-4 rounded-full flex items-center gap-2\">\n          <svg class=\"w-5 h-5 text-white shrink-0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" viewBox=\"0 0 24 24\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z\"/></svg>\n          <span data-bind=\"section_11.span_123\"></span>\n        </a>\n      </div>\n      </div>\n    </div>\n  </section>\n\n  \n  <footer id=\"footer-v2\" data-version=\"v2\" class=\"w-full h-auto px-6 md:px-12 py-12 bg-[#102538] text-white flex flex-col gap-10\">\n    \n    <div class=\"w-full flex flex-col md:flex-row justify-between gap-10\">\n      <div class=\"flex flex-col gap-3 max-w-sm shrink-0\">\n        <img src=\"sky-riders-native.svg\" alt=\"SkyRiders\" class=\"h-20 w-auto self-start\" />\n        <h3 class=\"text-lg font-bold text-white\" data-bind=\"footer.h3_124\"></h3>\n        <p class=\"text-sm text-[#a9b8c4]\" data-bind=\"footer.p_125\"></p>\n      </div>\n\n      <div class=\"flex flex-col sm:flex-row gap-12 md:gap-16 text-sm\">\n        <div class=\"flex flex-col gap-2.5\">\n          <strong class=\"font-bold text-white mb-1\" data-bind=\"footer.strong_126\"></strong>\n          <a href=\"location.html\" class=\"text-[#a9b8c4] hover:text-white\" data-bind=\"footer.a_127\"></a>\n          <a href=\"location.html\" class=\"text-[#a9b8c4] hover:text-white\" data-bind=\"footer.a_128\"></a>\n        </div>\n        <div class=\"flex flex-col gap-2.5\">\n          <strong class=\"font-bold text-white mb-1\" data-bind=\"footer.strong_129\"></strong>\n          <a href=\"#\" class=\"text-[#a9b8c4] hover:text-white\" data-bind=\"footer.a_130\"></a>\n          <a href=\"#about\" class=\"text-[#a9b8c4] hover:text-white\" data-bind=\"footer.a_131\"></a>\n          <a href=\"#reviews\" class=\"text-[#a9b8c4] hover:text-white\" data-bind=\"footer.a_132\"></a>\n          <a href=\"#faq\" class=\"text-[#a9b8c4] hover:text-white\" data-bind=\"footer.a_133\"></a>\n        </div>\n        <div class=\"flex flex-col gap-2.5\">\n          <strong class=\"font-bold text-white mb-1\" data-bind=\"footer.strong_134\"></strong>\n          <a href=\"#whatsapp\" class=\"flex items-center gap-2 text-[#a9b8c4] hover:text-white\">\n            <svg class=\"w-4 h-4 shrink-0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" viewBox=\"0 0 24 24\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z\"/></svg>\n            <span data-bind=\"footer.span_135\"></span>\n          </a>\n          <a href=\"mailto:info@skyriders.cr\" class=\"flex items-center gap-2 text-[#a9b8c4] hover:text-white\">\n            <svg class=\"w-4 h-4 shrink-0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" viewBox=\"0 0 24 24\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z\"/></svg>\n            <span data-bind=\"footer.span_136\"></span>\n          </a>\n          <div class=\"flex items-center gap-2 text-[#a9b8c4]\">\n            <svg class=\"w-4 h-4 shrink-0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" viewBox=\"0 0 24 24\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 21s-6-5.686-6-10a6 6 0 1112 0c0 4.314-6 10-6 10z\"/><circle cx=\"12\" cy=\"11\" r=\"2\"/></svg>\n            <span data-bind=\"footer.span_137\"></span>\n          </div>\n          <div class=\"flex items-center gap-3 mt-2\">\n            <a href=\"#instagram\" aria-label=\"Instagram\" class=\"w-9 h-9 rounded-full border border-[#4a5e79] flex items-center justify-center text-[#a9b8c4] hover:text-white\">\n              <svg class=\"w-4 h-4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" viewBox=\"0 0 24 24\"><rect x=\"2\" y=\"2\" width=\"20\" height=\"20\" rx=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/><circle cx=\"17.5\" cy=\"6.5\" r=\"1\"/></svg>\n            </a>\n            <a href=\"#facebook\" aria-label=\"Facebook\" class=\"w-9 h-9 rounded-full border border-[#4a5e79] flex items-center justify-center text-[#a9b8c4] hover:text-white\">\n              <svg class=\"w-4 h-4\" fill=\"currentColor\" viewBox=\"0 0 24 24\"><path d=\"M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z\"/></svg>\n            </a>\n            <a href=\"#youtube\" aria-label=\"YouTube\" class=\"w-9 h-9 rounded-full border border-[#4a5e79] flex items-center justify-center text-[#a9b8c4] hover:text-white\">\n              <svg class=\"w-4 h-4\" fill=\"currentColor\" viewBox=\"0 0 24 24\"><path d=\"M21.58 7.19a2.75 2.75 0 00-1.94-1.95C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.44A2.75 2.75 0 002.42 7.2 28.6 28.6 0 002 12a28.6 28.6 0 00.42 4.81 2.75 2.75 0 001.94 1.95c1.71.44 7.64.44 7.64.44s5.93 0 7.64-.44a2.75 2.75 0 001.94-1.95A28.6 28.6 0 0022 12a28.6 28.6 0 00-.42-4.81zM10 15V9l5.2 3-5.2 3z\"/></svg>\n            </a>\n          </div>\n        </div>\n      </div>\n    </div>\n\n    <div class=\"w-full h-px bg-[#4a5e79]/60\"></div>\n\n    \n    <div class=\"w-full grid grid-cols-1 lg:grid-cols-2 gap-10 text-sm\">\n      <div class=\"flex flex-col gap-3\">\n        <strong class=\"font-bold text-white text-base\" data-bind=\"footer.strong_138\"></strong>\n        <div class=\"grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5\">\n          <a href=\"#\" class=\"text-[#a9b8c4] hover:text-white flex items-center justify-between gap-3\"><span data-bind=\"footer.span_139\"></span><span class=\"text-xs text-[#6f869c] whitespace-nowrap\" data-bind=\"footer.span_140\"></span></a>\n          <a href=\"#\" class=\"text-[#a9b8c4] hover:text-white flex items-center justify-between gap-3\"><span data-bind=\"footer.span_141\"></span><span class=\"text-xs text-[#6f869c] whitespace-nowrap\" data-bind=\"footer.span_142\"></span></a>\n          <a href=\"#\" class=\"text-[#a9b8c4] hover:text-white flex items-center justify-between gap-3\"><span data-bind=\"footer.span_143\"></span><span class=\"text-xs text-[#6f869c] whitespace-nowrap\" data-bind=\"footer.span_144\"></span></a>\n          <a href=\"#\" class=\"text-[#a9b8c4] hover:text-white flex items-center justify-between gap-3\"><span data-bind=\"footer.span_145\"></span><span class=\"text-xs text-[#6f869c] whitespace-nowrap\" data-bind=\"footer.span_146\"></span></a>\n          <a href=\"#\" class=\"text-[#a9b8c4] hover:text-white flex items-center justify-between gap-3\"><span data-bind=\"footer.span_147\"></span><span class=\"text-xs text-[#6f869c] whitespace-nowrap\" data-bind=\"footer.span_148\"></span></a>\n          <a href=\"#\" class=\"text-[#a9b8c4] hover:text-white\" data-bind=\"footer.a_149\"></a>\n        </div>\n      </div>\n      <div class=\"flex flex-col gap-3\">\n        <div class=\"flex items-center gap-2\">\n          <strong class=\"font-bold text-white text-base\" data-bind=\"footer.strong_150\"></strong>\n          <span class=\"text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#f6a623]/20 text-[#f6a623] whitespace-nowrap\" data-bind=\"footer.span_151\"></span>\n        </div>\n        <div class=\"grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5\">\n          <a href=\"#\" class=\"text-[#a9b8c4] hover:text-white flex items-center justify-between gap-3\"><span data-bind=\"footer.span_152\"></span><span class=\"text-xs text-[#6f869c] whitespace-nowrap\" data-bind=\"footer.span_153\"></span></a>\n          <a href=\"#\" class=\"text-[#a9b8c4] hover:text-white flex items-center justify-between gap-3\"><span data-bind=\"footer.span_154\"></span><span class=\"text-xs text-[#6f869c] whitespace-nowrap\" data-bind=\"footer.span_155\"></span></a>\n          <a href=\"#\" class=\"text-[#a9b8c4] hover:text-white flex items-center justify-between gap-3\"><span data-bind=\"footer.span_156\"></span><span class=\"text-xs text-[#6f869c] whitespace-nowrap\" data-bind=\"footer.span_157\"></span></a>\n          <a href=\"#\" class=\"text-[#a9b8c4] hover:text-white flex items-center justify-between gap-3\"><span data-bind=\"footer.span_158\"></span><span class=\"text-xs text-[#6f869c] whitespace-nowrap\" data-bind=\"footer.span_159\"></span></a>\n          <a href=\"#\" class=\"text-[#a9b8c4] hover:text-white flex items-center justify-between gap-3\"><span data-bind=\"footer.span_160\"></span><span class=\"text-xs text-[#6f869c] whitespace-nowrap\" data-bind=\"footer.span_161\"></span></a>\n          <a href=\"#\" class=\"text-[#a9b8c4] hover:text-white\" data-bind=\"footer.a_162\"></a>\n        </div>\n      </div>\n    </div>\n\n    \n    <div class=\"w-full h-px bg-[#4a5e79]\"></div>\n\n    \n    <div class=\"w-full flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs text-[#a9b8c4]\">\n      <div data-bind=\"footer.div_163\"></div>\n      <div class=\"flex flex-wrap gap-6\">\n        <a href=\"#privacy\" class=\"hover:text-white\" data-bind=\"footer.a_164\"></a>\n        <a href=\"#terms\" class=\"hover:text-white\" data-bind=\"footer.a_165\"></a>\n        <a href=\"#safety\" class=\"hover:text-white\" data-bind=\"footer.a_166\"></a>\n      </div>\n    </div>\n  </footer>\n\n  \n  \n  \n  <div id=\"gallery-lb\" onclick=\"if(event.target===this)closeGalleryLb()\" class=\"hidden fixed inset-0 z-50 bg-black flex items-center justify-center p-0 opacity-0 transition-opacity duration-300 ease-out\">\n    <span id=\"gallery-lb-count\" class=\"absolute top-6 left-6 text-white/80 text-sm font-medium z-10\"></span>\n    <button type=\"button\" onclick=\"closeGalleryLb()\" aria-label=\"Close fullscreen\" class=\"absolute top-5 right-5 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition\"><span class=\"material-symbols-outlined text-[24px]\">close</span></button>\n    <button type=\"button\" onclick=\"stepGalleryLb(-1)\" aria-label=\"Previous image\" class=\"absolute left-5 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition\"><span class=\"material-symbols-outlined text-[24px]\">chevron_left</span></button>\n    <img id=\"gallery-lb-img\" src=\"\" alt=\"Gallery photo\" class=\"w-full h-full object-contain opacity-0 scale-95 transition-all duration-300 ease-out\" />\n    <button type=\"button\" onclick=\"stepGalleryLb(1)\" aria-label=\"Next image\" class=\"absolute right-5 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition\"><span class=\"material-symbols-outlined text-[24px]\">chevron_right</span></button>\n  </div>\n  \n  \n"
const DESIGN_SCRIPTS = [{"src":null,"dataAttrs":{},"code":"(function() {\n      const placed = document.getElementById('nav-wrap');\n      const sticky = document.getElementById('nav-wrap-sticky');\n      if (!placed || !sticky) return;\n      let lastY = window.scrollY;\n      window.addEventListener('scroll', () => {\n        const y = window.scrollY;\n        const threshold = placed.offsetHeight || 80;\n        if (y <= threshold) {\n          sticky.style.transform = 'translateY(-100%)';\n        } else if (y < lastY) {\n          sticky.style.transform = 'translateY(0)';\n        } else {\n          sticky.style.transform = 'translateY(-100%)';\n        }\n        lastY = y;\n      }, { passive: true });\n    })();"},{"src":null,"dataAttrs":{},"code":"let lastY = window.scrollY;\n    const nav = document.getElementById('main-nav');\n    const navWrap = document.getElementById('nav-wrap');\n    window.addEventListener('scroll', () => {\n      const y = window.scrollY;\n      if (y > lastY && y > 80) {\n        navWrap.classList.add('-translate-y-full');\n      } else {\n        navWrap.classList.remove('-translate-y-full');\n      }\n      lastY = y;\n    });\n\n    function toggleFaq(btn) {\n      const items = Array.from(document.querySelectorAll('#faq-list > div'));\n      const item = btn.parentElement;\n      const body = btn.nextElementSibling;\n      const icon = btn.querySelector('.faq-icon');\n      const isClosed = body.classList.contains('hidden');\n      const openIdx = items.indexOf(item);\n\n      items.forEach((el) => {\n        el.classList.remove('bg-gray-100', 'rounded-2xl', 'border', 'border-b-0');\n        if (!el.dataset.faqLast) el.classList.add('border-b', 'border-[#ded8cc]');\n        el.querySelector('p').classList.add('hidden');\n        const ic = el.querySelector('.faq-icon');\n        ic.textContent = '+';\n        ic.classList.remove('bg-[#f6a623]', 'border-[#f6a623]', 'text-[#0f2a4d]');\n        ic.classList.add('border-[#ded8cc]');\n      });\n      if (isClosed) {\n        item.classList.remove('border-b');\n        item.classList.add('bg-gray-100', 'rounded-2xl', 'border', 'border-[#ded8cc]');\n        if (item.previousElementSibling) item.previousElementSibling.classList.add('border-b-0');\n        body.classList.remove('hidden');\n        icon.textContent = '−';\n        icon.classList.add('bg-[#f6a623]', 'border-[#f6a623]', 'text-[#0f2a4d]');\n        icon.classList.remove('border-[#ded8cc]');\n      }\n    }\n\n    function initSwiper(selector, prevId, nextId, desktopSlides, darkTheme) {\n      const prev = document.getElementById(prevId);\n      const next = document.getElementById(nextId);\n      const updateBtns = (sw) => {\n        const inactive = darkTheme ? 'bg-transparent border-white text-white' : 'bg-transparent border-[#0f2a4d] text-[#0f2a4d]';\n        const active = 'bg-[#f6a623] border-[#f6a623] text-[#0f2a4d]';\n        if (prev) prev.className = `w-10 h-10 rounded-full border flex items-center justify-center transition ${sw.isBeginning ? inactive : active}`;\n        if (next) next.className = `w-10 h-10 rounded-full border flex items-center justify-center transition ${sw.isEnd ? inactive : active}`;\n        const controls = prev?.parentElement;\n        if (controls) controls.style.display = (sw.isBeginning && sw.isEnd) ? 'none' : '';\n      };\n      new Swiper(selector, {\n        slidesPerView: 1,\n        slidesPerGroup: 1,\n        spaceBetween: 24,\n        allowTouchMove: true,\n        simulateTouch: true,\n        grabCursor: true,\n        touchRatio: 1,\n        breakpoints: { 768: { slidesPerView: desktopSlides, slidesPerGroup: 1 } },\n        navigation: { prevEl: `#${prevId}`, nextEl: `#${nextId}` },\n        on: { init: updateBtns, slideChange: updateBtns, resize: updateBtns }\n      });\n    }\n    initSwiper('#loc-home-swiper', 'loc-home-prev', 'loc-home-next', 2, false);\n    initSwiper('#mtf-swiper', 'mtf-prev', 'mtf-next', 3, true);\n    (function hideMtfControlsIfLocked() {\n      const prev = document.getElementById('mtf-prev');\n      const next = document.getElementById('mtf-next');\n      const controls = prev?.parentElement;\n      const sync = () => {\n        if (!controls || !prev || !next) return;\n        const locked = prev.classList.contains('swiper-button-lock') && next.classList.contains('swiper-button-lock');\n        const bothDisabled = prev.hasAttribute('disabled') && next.hasAttribute('disabled');\n        controls.style.display = (locked || bothDisabled) ? 'none' : '';\n      };\n      setTimeout(sync, 50);\n      window.addEventListener('resize', () => setTimeout(sync, 50));\n    })();\n    (function initTeamGsapCarousel() {\n      const wrap = document.getElementById('team-carousel-wrap');\n      const track = document.getElementById('team-carousel-track');\n      const prev = document.getElementById('team-prev');\n      const next = document.getElementById('team-next');\n      if (!wrap || !track || !prev || !next) return;\n      const groupSlides = Array.from(track.children);\n      const cardSlides = Array.from(track.querySelectorAll('.md\\\\:grid > div'));\n      let idx = 0;\n      const isMobile = () => window.innerWidth < 768;\n      const getSlides = () => (isMobile() ? cardSlides : groupSlides);\n      const perView = () => (isMobile() ? 1 : 2);\n      const maxIdx = () => Math.max(0, getSlides().length - perView());\n      const active = 'border-[#f6a623] bg-[#f6a623] text-[#0f2a4d]';\n      const inactive = 'border-white text-white';\n      const update = (animate = true) => {\n        const slides = getSlides();\n        idx = Math.max(0, Math.min(idx, maxIdx()));\n        let offset = 0;\n        if (slides[idx]) {\n          const trackRect = track.getBoundingClientRect();\n          const slideRect = slides[idx].getBoundingClientRect();\n          offset = (slideRect.left - trackRect.left);\n        }\n        gsap.to(track, { x: -offset, duration: animate ? 0.45 : 0, ease: 'power3.out', overwrite: true });\n        prev.className = `w-10 h-10 rounded-full border flex items-center justify-center transition ${idx === 0 ? inactive : active}`;\n        next.className = `w-10 h-10 rounded-full border flex items-center justify-center transition ${idx >= maxIdx() ? inactive : active}`;\n        const controls = prev?.parentElement;\n        if (controls) controls.style.display = (maxIdx() <= 0) ? 'none' : '';\n      };\n      prev.addEventListener('click', () => { idx -= 1; update(true); });\n      next.addEventListener('click', () => { idx += 1; update(true); });\n      let startX = 0;\n      let startY = 0;\n      wrap.addEventListener('touchstart', (e) => {\n        startX = e.touches[0].clientX;\n        startY = e.touches[0].clientY;\n      }, { passive: true });\n      wrap.addEventListener('touchend', (e) => {\n        const dx = e.changedTouches[0].clientX - startX;\n        const dy = e.changedTouches[0].clientY - startY;\n        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {\n          idx += dx < 0 ? 1 : -1;\n          update(true);\n        }\n      }, { passive: true });\n      window.addEventListener('resize', () => update(false));\n      update(false);\n    })();\n    function openMobileMenu() {\n      const menu = document.getElementById('mobile-menu');\n      const card = document.getElementById('mobile-menu-card');\n      const cancel = document.getElementById('mobile-menu-cancel');\n      gsap.killTweensOf([menu, card, cancel]);\n      menu.classList.remove('hidden');\n      gsap.fromTo(menu, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: 'power2.out' });\n      gsap.fromTo(card, { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: 'back.out(1.7)' });\n      gsap.fromTo(cancel, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, delay: 0.08, ease: 'back.out(1.7)' });\n    }\n    function closeMobileMenu() {\n      const menu = document.getElementById('mobile-menu');\n      const card = document.getElementById('mobile-menu-card');\n      const cancel = document.getElementById('mobile-menu-cancel');\n      gsap.killTweensOf([menu, card, cancel]);\n      gsap.to([card, cancel], { y: 60, opacity: 0, duration: 0.22, ease: 'power2.in' });\n      gsap.to(menu, { opacity: 0, duration: 0.22, ease: 'power2.in', onComplete: () => {\n        menu.classList.add('hidden');\n        gsap.set([menu, card, cancel], { clearProps: 'all' });\n      } });\n    }\n    function toggleLocationsDropdown(btn) {\n      const dd = document.getElementById('locations-dropdown');\n      gsap.killTweensOf(dd);\n      if (dd.classList.contains('hidden')) {\n        if (btn && btn.getBoundingClientRect) {\n          const r = btn.getBoundingClientRect();\n          dd.style.top = (r.bottom + 10) + 'px';\n          dd.style.left = r.left + 'px';\n        }\n        dd.classList.remove('hidden');\n        gsap.fromTo(dd, { y: -10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.25, ease: 'power3.out' });\n      } else {\n        gsap.to(dd, { y: -10, opacity: 0, duration: 0.18, ease: 'power2.in', onComplete: () => {\n          dd.classList.add('hidden');\n          gsap.set(dd, { clearProps: 'all' });\n        } });\n      }\n    }\n    document.addEventListener('click', (e) => {\n      const dd = document.getElementById('locations-dropdown');\n      if (!dd || dd.classList.contains('hidden')) return;\n      if (!dd.contains(e.target) && !e.target.closest('button[onclick*=\"toggleLocationsDropdown\"]')) {\n        toggleLocationsDropdown();\n      }\n    });\n    function toggleHeroSelect(id) {\n      const menu = document.getElementById(id);\n      const otherId = id === 'loc-select-menu' ? 'dur-select-menu' : 'loc-select-menu';\n      document.getElementById(otherId).classList.add('hidden');\n      gsap.killTweensOf(menu);\n      if (menu.classList.contains('hidden')) {\n        menu.classList.remove('hidden');\n        gsap.fromTo(menu, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.25, ease: 'power3.out' });\n      } else {\n        gsap.to(menu, { y: 16, opacity: 0, duration: 0.18, ease: 'power2.in', onComplete: () => {\n          menu.classList.add('hidden');\n          gsap.set(menu, { clearProps: 'all' });\n        } });\n      }\n    }\n    function pickHeroOption(labelId, menuId, val) {\n      document.getElementById(labelId).textContent = val;\n      toggleHeroSelect(menuId);\n    }\n    gsap.registerPlugin(ScrollTrigger);\n    document.querySelectorAll('section[style*=\"background-image\"], section div[style*=\"background-image\"]').forEach((el) => {\n      if (el.closest('#team-carousel')) return;\n      const bg = el.style.backgroundImage;\n      el.style.backgroundImage = 'none';\n      el.classList.add('relative', 'overflow-hidden');\n      Array.from(el.children).forEach((ch) => {\n        if (!ch.classList.contains('absolute')) ch.classList.add('relative', 'z-10');\n      });\n      const layer = document.createElement('div');\n      layer.className = 'absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none';\n      layer.style.backgroundImage = bg;\n      el.prepend(layer);\n    });\n    function syncNavSpacer() {\n      const nw = document.getElementById('nav-wrap');\n      const sp = document.getElementById('nav-spacer');\n      const fs = document.getElementById('first-section');\n      if (!nw || !sp || !fs) return;\n      const h = nw.offsetHeight;\n      sp.style.height = h + 'px';\n      fs.style.height = `calc(100vh - ${h}px)`;\n    }\n    window.addEventListener('load', syncNavSpacer);\n    window.addEventListener('resize', syncNavSpacer);\n    syncNavSpacer();"},{"src":"https://cdn.jsdelivr.net/npm/hls.js@1","dataAttrs":{},"code":""},{"src":null,"dataAttrs":{},"code":"(function () {\n      const attachHls = (el, src, fallback) => {\n        if (!el) return;\n        if (el.canPlayType('application/vnd.apple.mpegurl')) {\n          el.src = src;\n        } else if (window.Hls && Hls.isSupported()) {\n          const hls = new Hls();\n          hls.loadSource(src);\n          hls.attachMedia(el);\n        } else {\n          el.src = fallback;\n        }\n      };\n      attachHls(document.getElementById('hero-vid-desktop'), 'media-hls/desktop/index.m3u8', 'media-hero/hero-desktop.mp4');\n      attachHls(document.getElementById('hero-vid-mobile'), 'media-hls/mobile/index.m3u8', 'media-hero/hero-mobile.mp4');\n    })();"},{"src":null,"dataAttrs":{},"code":"const _galleryLbUrls = [\n      'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=1600&q=85',\n      'https://images.unsplash.com/photo-1518182170546-07661fd94144?auto=format&fit=crop&w=1600&q=85',\n      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=85',\n      'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1600&q=85',\n      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=85',\n    ];\n    let _galleryLbIdx = 0;\n    let _galleryLbOpen = false;\n    function _renderGalleryLb() {\n      const img = document.getElementById('gallery-lb-img');\n      const count = document.getElementById('gallery-lb-count');\n      _galleryLbIdx = (_galleryLbIdx + _galleryLbUrls.length) % _galleryLbUrls.length;\n      if (img) img.src = _galleryLbUrls[_galleryLbIdx];\n      if (count) count.textContent = `${_galleryLbIdx + 1} / ${_galleryLbUrls.length}`;\n    }\n    function stepGalleryLb(delta) {\n      if (!_galleryLbOpen) return;\n      _galleryLbIdx += delta;\n      _renderGalleryLb();\n    }\n    function openGalleryLb(i) {\n      const lb = document.getElementById('gallery-lb');\n      const img = document.getElementById('gallery-lb-img');\n      if (!lb || !img || !_galleryLbUrls[i]) return;\n      _galleryLbIdx = i;\n      _galleryLbOpen = true;\n      _renderGalleryLb();\n      lb.classList.remove('hidden');\n      document.documentElement.style.overflow = 'hidden';\n      requestAnimationFrame(() => {\n        lb.classList.remove('opacity-0');\n        img.classList.remove('opacity-0', 'scale-95');\n      });\n    }\n    function closeGalleryLb() {\n      const lb = document.getElementById('gallery-lb');\n      const img = document.getElementById('gallery-lb-img');\n      if (!lb || !img) return;\n      _galleryLbOpen = false;\n      lb.classList.add('opacity-0');\n      img.classList.add('opacity-0', 'scale-95');\n      document.documentElement.style.overflow = '';\n      setTimeout(() => lb.classList.add('hidden'), 300);\n    }\n    (function initGalleryLbSwipe() {\n      const lb = document.getElementById('gallery-lb');\n      if (!lb) return;\n      let startX = 0;\n      let startY = 0;\n      lb.addEventListener('touchstart', (e) => {\n        startX = e.touches[0].clientX;\n        startY = e.touches[0].clientY;\n      }, { passive: true });\n      lb.addEventListener('touchend', (e) => {\n        const dx = e.changedTouches[0].clientX - startX;\n        const dy = e.changedTouches[0].clientY - startY;\n        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {\n          stepGalleryLb(dx < 0 ? 1 : -1);\n        }\n      }, { passive: true });\n    })();\n    document.addEventListener('keydown', (e) => {\n      if (!_galleryLbOpen) return;\n      if (e.key === 'Escape') closeGalleryLb();\n      if (e.key === 'ArrowLeft') stepGalleryLb(-1);\n      if (e.key === 'ArrowRight') stepGalleryLb(1);\n    });"},{"src":"data/bind.js","dataAttrs":{"data-page":"home"},"code":""}]

export function HomeFromDesign({ initialData }: { initialData: Record<string, unknown> }) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el || el.dataset.hydrated === '1') return
    el.dataset.hydrated = '1'
    ;(window as unknown as Record<string, unknown>).__PAYLOAD_DATA__ = initialData

    const loadAll = async () => {
      for (const s of DESIGN_SCRIPTS) {
        if (s.src) {
          await new Promise<void>((resolve) => {
            const tag = document.createElement('script')
            tag.src = s.src.startsWith('http') || s.src.startsWith('/') ? s.src : '/' + s.src
            for (const [k, v] of Object.entries(s.dataAttrs || {})) {
              tag.setAttribute(k, String(v))
            }
            tag.onload = () => resolve()
            tag.onerror = () => resolve()
            document.body.appendChild(tag)
          })
        } else if (s.code) {
          try {
            const tag = document.createElement('script')
            tag.textContent = s.code
            document.body.appendChild(tag)
          } catch (e) {
            console.warn('Design script error:', e)
          }
        }
      }

      // Wire dynamic Payload locations & tours into hero dropdowns and section 02
      const locs = (initialData.cmsLocations as Array<{ id: number | string; slug: string; title: string; eyebrow?: string; durationRange?: string; heroImage?: { url?: string; alt?: string } | string | null }>) || []
      const tours = (initialData.cmsTours as Array<{ id: number | string; slug: string; title: string; duration?: string; location?: number | string | { id: number | string } }>) || []
      const locMenu = document.getElementById('loc-select-menu')
      const durMenu = document.getElementById('dur-select-menu')
      const locLabel = document.getElementById('loc-select-label')
      const durLabel = document.getElementById('dur-select-label')

      // Ensure Book Tour CTA is a real <a> with dynamic href="/<locSlug>/<tourSlug>"
      let bookLink = document.querySelector('[data-bind="first-section.span_035"]')?.closest('a, button') as HTMLAnchorElement | HTMLButtonElement | null
      if (bookLink && bookLink.tagName === 'BUTTON') {
        const a = document.createElement('a')
        a.className = bookLink.className
        a.innerHTML = bookLink.innerHTML
        bookLink.replaceWith(a)
        bookLink = a
      }

      let selectedLocSlug = locs[0]?.slug || ''
      let selectedTourSlug = ''
      const syncBookHref = () => {
        if (!bookLink || !selectedLocSlug) return
        const target = selectedTourSlug ? `/${selectedLocSlug}/${selectedTourSlug}` : `/${selectedLocSlug}`
        bookLink.setAttribute('href', target)
      }

      const formatTourLabel = (t: { title: string; duration?: string }) =>
        t.duration ? `${t.duration} — ${t.title}` : t.title

      const renderToursForLocation = (locId?: number | string) => {
        if (!durMenu || !tours.length) return
        const filtered = locId
          ? tours.filter((t) => {
              const tid = typeof t.location === 'object' && t.location ? t.location.id : t.location
              return String(tid) === String(locId)
            })
          : tours
        durMenu.innerHTML = filtered
          .map(
            (t) =>
              `<button type="button" data-tour-slug="${t.slug}" class="w-full text-left px-3 py-2 rounded-xl text-white text-sm font-medium hover:bg-white/15">${formatTourLabel(t)}</button>`,
          )
          .join('')
        const buttons = durMenu.querySelectorAll('button')
        buttons.forEach((btn, idx) => {
          btn.addEventListener('click', () => {
            selectedTourSlug = filtered[idx]?.slug || ''
            if (durLabel) durLabel.textContent = btn.textContent || ''
            durMenu.classList.add('hidden')
            syncBookHref()
          })
        })
        if (filtered[0]) {
          selectedTourSlug = filtered[0].slug
          if (durLabel) durLabel.textContent = formatTourLabel(filtered[0])
        } else {
          selectedTourSlug = ''
        }
        syncBookHref()
      }

      if (locMenu && locs.length) {
        locMenu.innerHTML = locs
          .map(
            (l) =>
              `<button type="button" data-loc-id="${l.id}" data-loc-slug="${l.slug}" class="w-full text-left px-3 py-2 rounded-xl text-white text-sm font-medium hover:bg-white/15">${l.title}</button>`,
          )
          .join('')
        locMenu.querySelectorAll('button').forEach((btn) => {
          btn.addEventListener('click', () => {
            selectedLocSlug = btn.getAttribute('data-loc-slug') || ''
            if (locLabel) locLabel.textContent = btn.textContent || ''
            locMenu.classList.add('hidden')
            renderToursForLocation(btn.getAttribute('data-loc-id') || undefined)
          })
        })
        selectedLocSlug = locs[0].slug
        if (locLabel) locLabel.textContent = locs[0].title
        renderToursForLocation(locs[0].id)
      }

      const locSlides = document.querySelectorAll('#loc-home-swiper .swiper-slide')
      locSlides.forEach((slide, idx) => {
        const loc = locs[idx]
        if (!loc) return
        const locHeroObj = typeof loc.heroImage === 'object' && loc.heroImage ? loc.heroImage : undefined
        if (locHeroObj?.url) {
          const innerBg = slide.querySelector('div.absolute.bg-cover') as HTMLElement | null
          const target = innerBg || (slide as HTMLElement)
          target.style.backgroundImage = `url("${locHeroObj.url}")`
          if (locHeroObj.alt) {
            target.setAttribute('role', 'img')
            target.setAttribute('aria-label', locHeroObj.alt)
          }
        }
        const eyebrowEl = slide.querySelector('span.text-xs.uppercase')
        if (eyebrowEl) eyebrowEl.textContent = loc.eyebrow || loc.durationRange || ''
        const h3 = slide.querySelector('h3')
        if (h3) h3.textContent = loc.title
        const ctaEl = slide.querySelector('span.inline-flex')
        if (ctaEl) {
          const a = document.createElement('a')
          a.className = ctaEl.className
          a.textContent = 'View Flights'
          a.setAttribute('href', `/${loc.slug}`)
          ctaEl.replaceWith(a)
        }
        slide.classList.add('cursor-pointer')
        const link = slide.tagName === 'A' ? (slide as HTMLAnchorElement) : slide.querySelector('a')
        if (link) link.href = `/${loc.slug}`
        else slide.addEventListener('click', () => { window.location.href = `/${loc.slug}` })
      })

      // Ensure Reviews section has id="reviews" for footer anchor links
      document.querySelector('[data-bind="section_05.h2_065"]')?.closest('section')?.setAttribute('id', 'reviews')

      // Wire editable hero/banner/story/CTA background images (+ ALT/aria-label) from Payload
      const mediaUrl = (m: unknown): string | undefined =>
        m && typeof m === 'object' && 'url' in m && typeof (m as { url?: unknown }).url === 'string'
          ? (m as { url: string }).url
          : undefined
      const mediaAlt = (m: unknown): string | undefined =>
        m && typeof m === 'object' && 'alt' in m && typeof (m as { alt?: unknown }).alt === 'string'
          ? (m as { alt: string }).alt
          : undefined
      const setSectionBg = (el: Element | null | undefined, url: string | undefined, alt?: string) => {
        if (!el || !url) return
        const innerBg = el.querySelector('div.absolute.bg-cover') as HTMLElement | null
        const target = innerBg || (el as HTMLElement)
        target.style.backgroundImage = `url("${url}")`
        if (alt) {
          target.setAttribute('role', 'img')
          target.setAttribute('aria-label', alt)
        }
      }

      const heroPosterObj = (initialData['first-section'] as { heroPoster?: unknown } | undefined)?.heroPoster
      const heroPosterUrl = mediaUrl(heroPosterObj)
      if (heroPosterUrl) {
        const heroSec = document.getElementById('first-section')
        const heroVid = heroSec?.querySelector('video')
        if (heroVid) {
          heroVid.setAttribute('poster', heroPosterUrl)
          const pAlt = mediaAlt(heroPosterObj)
          if (pAlt) heroVid.setAttribute('aria-label', pAlt)
        } else {
          setSectionBg(heroSec, heroPosterUrl, mediaAlt(heroPosterObj))
        }
      }

      const thirdBannerObj = (initialData['third-section'] as { bannerImage?: unknown; cards?: Array<{ title?: string; description?: string; icon?: string }> } | undefined)?.bannerImage
      const thirdBannerUrl = mediaUrl(thirdBannerObj)
      if (thirdBannerUrl) {
        const thirdSec = document.querySelector('[data-bind="third-section.h2_046"]')?.closest('section')
        setSectionBg(thirdSec?.querySelector('div.bg-cover') || thirdSec, thirdBannerUrl, mediaAlt(thirdBannerObj))
      }

      // Wire Experience Section cards array (with Google Material Symbols icon)
      const thirdCards = (initialData['third-section'] as { cards?: Array<{ title?: string; description?: string; icon?: string }> } | undefined)?.cards
      if (thirdCards?.length) {
        const refH3 = document.querySelector('[data-bind="third-section.h3_049"]')
        const wrapper = refH3?.closest('.swiper-wrapper')
        const firstSlide = wrapper?.querySelector('.swiper-slide') as HTMLElement | null
        if (wrapper && firstSlide) {
          const tpl = firstSlide.cloneNode(true) as HTMLElement
          wrapper.innerHTML = ''
          thirdCards.forEach((c) => {
            const slide = tpl.cloneNode(true) as HTMLElement
            const h3 = slide.querySelector('h3')
            if (h3 && c.title) h3.textContent = c.title
            const p = slide.querySelector('p')
            if (p && c.description) p.textContent = c.description
            const iconEl = slide.querySelector('.material-symbols-outlined')
            if (iconEl) iconEl.textContent = (c.icon || 'air').trim()
            wrapper.appendChild(slide)
          })
          const swiperEl = wrapper.closest('.swiper') as (HTMLElement & { swiper?: { update?: () => void } }) | null
          swiperEl?.swiper?.update?.()
        }
      }

      const storyImgObj = (initialData.about as { storyImage?: unknown } | undefined)?.storyImage
      const storyImgUrl = mediaUrl(storyImgObj)
      if (storyImgUrl) {
        const aboutSec = document.getElementById('about')
        const aboutImg = aboutSec?.querySelector('img')
        if (aboutImg) {
          aboutImg.src = storyImgUrl
          const sAlt = mediaAlt(storyImgObj)
          if (sAlt) aboutImg.alt = sAlt
        } else {
          setSectionBg(aboutSec?.querySelector('div.bg-cover'), storyImgUrl, mediaAlt(storyImgObj))
        }
      }

      const ctaBannerObj = (initialData.section_11 as { ctaBannerImage?: unknown } | undefined)?.ctaBannerImage
      const ctaBannerUrl = mediaUrl(ctaBannerObj)
      if (ctaBannerUrl) {
        const ctaSec = document.querySelector('[data-bind="section_11.h2_120"]')?.closest('section')
        setSectionBg(ctaSec?.querySelector('div.bg-cover') || ctaSec, ctaBannerUrl, mediaAlt(ctaBannerObj))
      }

      // Shared footer, navbar, tour directory & WhatsApp links
      wireSharedLinks(initialData)

      // Wire navbar & footer links dynamically (fix all broken .html hrefs)
      document.querySelectorAll('a[href="index.html"], a[href="./index.html"]').forEach((a) => {
        a.setAttribute('href', '/')
      })
      if (locs.length) {
        const navLocLinks = document.querySelectorAll('a[href="location.html"], a[href="./location.html"]')
        navLocLinks.forEach((a, idx) => {
          const loc = locs[idx % locs.length]
          a.setAttribute('href', `/${loc.slug}`)
          a.textContent = loc.title
        })
      }
      if (tours.length) {
        const tourLinks = document.querySelectorAll('a[href="tour.html"], a[href="./tour.html"]')
        tourLinks.forEach((a, idx) => {
          const t = tours[idx % tours.length]
          const locObj = locs.find((l) => String(l.id) === String(typeof t.location === 'object' && t.location ? t.location.id : t.location))
          const locSlug = locObj?.slug || 'la-fortuna'
          a.setAttribute('href', `/${locSlug}/${t.slug}`)
        })
      }

      // Wire Stats Section array dynamically from Payload
      const sec04 = initialData.section_04 as { stats?: Array<{ value: string; label: string }> } | undefined
      if (sec04?.stats?.length) {
        const statVal = document.querySelector('[data-bind="section_04.span_056"]')
        const statsRow = statVal?.closest('div.w-full')
        if (statsRow) {
          statsRow.innerHTML = sec04.stats
            .map(
              (s) =>
                `<div class="flex-1 flex flex-col items-center"><h3 class="flex flex-col items-center gap-1"><span class="text-4xl md:text-6xl font-bold">${s.value}</span><span class="text-sm !font-normal">${s.label}</span></h3></div>`,
            )
            .join('')
        }
      }

      // Wire Reviews Section array (content swapper, not a carousel)
      const sec05 = initialData.section_05 as {
        reviews?: Array<{
          quote?: string
          author?: string
          flightLabel?: string
          avatarUrl?: string
          avatarAlt?: string
          photoUrl?: string
          photoAlt?: string
          buttonLabel?: string
          stars?: number
          rating?: string
          ratingSource?: string
          ratingNote?: string
        }>
      } | undefined
      if (sec05?.reviews?.length) {
        const list = sec05.reviews
        const qEl = document.querySelector('[data-bind="section_05.p_067"]')
        const aEl = document.querySelector('[data-bind="section_05.strong_068"]')
        const fEl = document.querySelector('[data-bind="section_05.span_069"]')
        const bEl = document.querySelector('[data-bind="section_05.button_070"]')
        const rEl = document.querySelector('[data-bind="section_05.h3_071"]')
        const sEl = document.querySelector('[data-bind="section_05.span_072"]')
        const nEl = document.querySelector('[data-bind="section_05.p_073"]')
        const avatarImg = aEl?.closest('.flex.items-center')?.querySelector('img')
        const photoDiv = bEl?.parentElement?.querySelector('div.absolute') as HTMLElement | null

        const renderStars = (container: Element | null | undefined, score: number, sizeClass: string) => {
          if (!container) return
          const filled = Math.max(0, Math.min(5, Math.floor(score)))
          container.setAttribute('aria-label', `${filled} out of 5 stars`)
          container.innerHTML = Array.from({ length: 5 }, (_, i) => {
            const on = i < filled
            return `<span class="material-symbols-outlined ${sizeClass}" style="font-variation-settings: 'FILL' ${on ? 1 : 0}; opacity: ${on ? 1 : 0.35};">star</span>`
          }).join('')
        }

        const applyReview = (idx: number) => {
          const item = list[idx % list.length]
          if (!item) return
          if (qEl && item.quote) qEl.textContent = item.quote
          if (aEl && item.author) aEl.textContent = item.author
          if (fEl && item.flightLabel !== undefined) fEl.textContent = item.flightLabel
          if (avatarImg && item.avatarUrl) avatarImg.src = item.avatarUrl
          if (avatarImg && item.avatarAlt) avatarImg.alt = item.avatarAlt
          if (photoDiv && item.photoUrl) {
            photoDiv.style.backgroundImage = `url("${item.photoUrl}")`
            if (item.photoAlt) {
              photoDiv.setAttribute('role', 'img')
              photoDiv.setAttribute('aria-label', item.photoAlt)
            }
          }
          if (bEl && item.buttonLabel) bEl.textContent = item.buttonLabel
          if (rEl && item.rating) rEl.textContent = item.rating
          if (sEl && item.ratingSource) sEl.textContent = item.ratingSource
          if (nEl && item.ratingNote) nEl.textContent = item.ratingNote
          const score = typeof item.stars === 'number' ? item.stars : parseFloat(item.rating || '5')
          const starBoxes = qEl?.closest('div.w-full')?.querySelectorAll('[aria-label*="out of 5 stars"]')
          if (starBoxes?.[0]) renderStars(starBoxes[0], item.stars ?? score, 'text-base')
          if (starBoxes?.[1]) renderStars(starBoxes[1], parseFloat(item.rating || String(score)), 'text-lg')
        }

        applyReview(0)
        if (list.length > 1) {
          let idx = 0
          window.setInterval(() => {
            idx = (idx + 1) % list.length
            applyReview(idx)
          }, 5000)
        }
      }

      // Wire Team Members array dynamically from Payload (any count: add/edit/remove)
      const sec08 = initialData.section_08 as {
        teamMembers?: Array<{ name?: string; role?: string; bio?: string; photo?: { url?: string } | string | null }>
      } | undefined
      if (sec08?.teamMembers?.length) {
        const track = document.getElementById('team-carousel-track')
        const firstCard = track?.querySelector('div.rounded-2xl') as HTMLElement | null
        if (track && firstCard) {
          const tpl = firstCard.cloneNode(true) as HTMLElement
          tpl.className = 'w-full md:w-[calc((100%-3rem)/3)] shrink-0 h-full min-h-[240px] px-4 py-6 flex flex-col items-center justify-center gap-4 bg-white text-[#0f2a4d] rounded-2xl'
          track.innerHTML = ''
          sec08.teamMembers.forEach((member) => {
            const card = tpl.cloneNode(true) as HTMLElement
            const h3 = card.querySelector('h3')
            if (h3 && member.name) h3.textContent = member.name
            const span = card.querySelector('span')
            if (span && member.role) span.textContent = member.role
            const photoObj = typeof member.photo === 'object' && member.photo ? member.photo as { url?: string; alt?: string } : undefined
            const photoUrl = photoObj?.url
            if (photoUrl) {
              const innerBg = card.querySelector('div.absolute.bg-cover') as HTMLElement | null
              if (innerBg) {
                innerBg.style.backgroundImage = `url("${photoUrl}")`
                if (photoObj?.alt) {
                  innerBg.setAttribute('role', 'img')
                  innerBg.setAttribute('aria-label', photoObj.alt)
                }
              }
              const avatarBg = card.querySelector('div.rounded-full.bg-cover') as HTMLElement | null
              if (avatarBg && !innerBg) {
                avatarBg.style.backgroundImage = `url("${photoUrl}")`
                if (photoObj?.alt) {
                  avatarBg.setAttribute('role', 'img')
                  avatarBg.setAttribute('aria-label', photoObj.alt)
                }
              }
              const avatarImg = card.querySelector('img')
              if (avatarImg) {
                avatarImg.src = photoUrl
                if (photoObj?.alt) avatarImg.alt = photoObj.alt
              }
            }
            track.appendChild(card)
          })

          // Re-bind single flat carousel controls (remove stale 2-group listeners)
          const wrap = document.getElementById('team-carousel-wrap')
          const oldPrev = document.getElementById('team-prev')
          const oldNext = document.getElementById('team-next')
          if (wrap && oldPrev && oldNext) {
            const prev = oldPrev.cloneNode(true) as HTMLButtonElement
            const next = oldNext.cloneNode(true) as HTMLButtonElement
            oldPrev.replaceWith(prev)
            oldNext.replaceWith(next)
            const slides = Array.from(track.children) as HTMLElement[]
            let idx = 0
            const perView = () => (window.innerWidth < 768 ? 1 : 3)
            const maxIdx = () => Math.max(0, slides.length - perView())
            const active = 'border-[#f6a623] bg-[#f6a623] text-[#0f2a4d]'
            const inactive = 'border-white text-white'
            const gsapRef = (window as unknown as { gsap?: { to: (t: Element, v: Record<string, unknown>) => void } }).gsap
            const update = (animate = true) => {
              idx = Math.max(0, Math.min(idx, maxIdx()))
              let offset = 0
              if (slides[idx]) {
                const trackRect = track.getBoundingClientRect()
                const slideRect = slides[idx].getBoundingClientRect()
                offset = slideRect.left - trackRect.left
              }
              if (gsapRef) {
                gsapRef.to(track, { x: -offset, duration: animate ? 0.45 : 0, ease: 'power3.out', overwrite: true })
              } else {
                track.style.transform = `translateX(${-offset}px)`
              }
              prev.className = `w-10 h-10 rounded-full border flex items-center justify-center transition ${idx === 0 ? inactive : active}`
              next.className = `w-10 h-10 rounded-full border flex items-center justify-center transition ${idx >= maxIdx() ? inactive : active}`
              const controls = prev.parentElement
              if (controls) controls.style.display = maxIdx() <= 0 ? 'none' : ''
            }
            prev.addEventListener('click', () => { idx -= 1; update(true) })
            next.addEventListener('click', () => { idx += 1; update(true) })
            let startX = 0
            let startY = 0
            wrap.addEventListener('touchstart', (e) => {
              startX = e.touches[0].clientX
              startY = e.touches[0].clientY
            }, { passive: true })
            wrap.addEventListener('touchend', (e) => {
              const dx = e.changedTouches[0].clientX - startX
              const dy = e.changedTouches[0].clientY - startY
              if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
                idx += dx < 0 ? 1 : -1
                update(true)
              }
            }, { passive: true })
            window.addEventListener('resize', () => update(false))
            update(false)
          }
        }
      }

      // Wire Gallery Images (A Glimpse From Above — #team-carousel) dynamically from Payload
      const sec06 = initialData.section_06 as {
        galleryImages?: Array<{ image?: { url?: string; alt?: string } | string | null; caption?: string }>
      } | undefined
      if (sec06?.galleryImages?.length) {
        const galleryWrap = document.getElementById('team-carousel')
        const galleryItems = galleryWrap ? Array.from(galleryWrap.children) as HTMLElement[] : []
        if (galleryWrap && galleryItems.length) {
          const tpl = galleryItems[0].cloneNode(true) as HTMLElement
          galleryWrap.innerHTML = ''
          sec06.galleryImages.forEach((item, idx) => {
            const url = typeof item.image === 'object' && item.image?.url ? item.image.url : undefined
            const alt = typeof item.image === 'object' && item.image?.alt ? item.image.alt : item.caption || ''
            const tile = tpl.cloneNode(true) as HTMLElement
            if (url) tile.style.backgroundImage = `url("${url}")`
            if (alt) tile.setAttribute('aria-label', alt)
            tile.setAttribute('onclick', `openGalleryLb(${idx})`)
            const btn = tile.querySelector('button')
            if (btn) btn.setAttribute('onclick', `event.stopPropagation();openGalleryLb(${idx})`)
            galleryWrap.appendChild(tile)
          })
        }
      }

      // Wire Fleet Section aircraft cards dynamically from Payload (any count: add/edit/remove)
      const fleetSec = initialData['fleet-section'] as {
        aircraft?: Array<{ title?: string; meta?: string; description?: string; image?: { url?: string; alt?: string } | string | null }>
      } | undefined
      if (fleetSec?.aircraft?.length) {
        const fleetSection = document.getElementById('fleet-section')
        const rows = fleetSection ? Array.from(fleetSection.children) as HTMLElement[] : []
        const firstRow = rows[0]
        const extraRowTpl = rows[1] ? (rows[1].cloneNode(true) as HTMLElement) : null
        if (fleetSection && firstRow) {
          rows.slice(1).forEach((r) => r.remove())
          fleetSec.aircraft.forEach((a, idx) => {
            const row = idx === 0 ? firstRow : (extraRowTpl ? (extraRowTpl.cloneNode(true) as HTMLElement) : null)
            if (!row) return
            const h3 = row.querySelector('h3')
            if (h3 && a.title) h3.textContent = a.title
            const spans = row.querySelectorAll('span')
            const metaSpan = idx === 0 ? spans[spans.length - 1] : spans[0]
            if (metaSpan && a.meta) metaSpan.textContent = a.meta
            const ps = row.querySelectorAll('p')
            const descP = idx === 0 ? ps[ps.length - 1] : ps[0]
            if (descP && a.description) descP.textContent = a.description
            const url = mediaUrl(a.image)
            const alt = mediaAlt(a.image)
            if (url) {
              const bgDiv = row.querySelector('div.bg-cover') as HTMLElement | null
              if (bgDiv) {
                bgDiv.style.backgroundImage = `url("${url}")`
                if (alt) {
                  bgDiv.setAttribute('role', 'img')
                  bgDiv.setAttribute('aria-label', alt)
                }
              }
            }
            if (idx > 0) fleetSection.appendChild(row)
          })
        }
      }

      // Wire FAQ items dynamically from Payload (any count: add/edit/remove)
      const faqSec = initialData.faq as {
        faqItems?: Array<{ question?: string; answer?: string }>
      } | undefined
      if (faqSec?.faqItems?.length) {
        const listEl = document.getElementById('faq-list')
        const openTpl = listEl?.children[0]?.cloneNode(true) as HTMLElement | undefined
        const closedTpl = (listEl?.children[1] || listEl?.children[0])?.cloneNode(true) as HTMLElement | undefined
        if (listEl && openTpl && closedTpl) {
          listEl.innerHTML = ''
          faqSec.faqItems.forEach((item, idx) => {
            const isLast = idx === faqSec.faqItems!.length - 1
            const card = (idx === 0 ? openTpl : closedTpl).cloneNode(true) as HTMLElement
            if (isLast && idx > 0) card.classList.remove('border-b', 'border-[#ded8cc]')
            const qSpan = card.querySelector('button span:first-child')
            if (qSpan && item.question) qSpan.textContent = item.question
            const aNode = card.querySelector('p')
            if (aNode && item.answer) aNode.textContent = item.answer
            listEl.appendChild(card)
          })
        }
      }
    }
    loadAll()
  }, [])

  return <div ref={containerRef} dangerouslySetInnerHTML={{ __html: DESIGN_HTML }} />
}
