/* ============================================
   Main JavaScript
   - Scroll animations (IntersectionObserver)
   - Scroll-triggered video playback
   - Mobile hamburger menu
   ============================================ */

(function () {
  'use strict';

  // ============================================
  // Mobile motion animation renderer
  // The SVG renderer re-renders the full 1920x1080 scene (incl. blur
  // drop-shadow) every frame, which stalls on mobile GPUs. Use the
  // lighter canvas renderer on touch devices; keep SVG on desktop.
  // Must run during parse, before the deferred player script loads.
  // ============================================
  var simpleMotion = document.getElementById('simple-motion');
  var isTouch = window.matchMedia('(pointer: coarse)').matches;
  var isSmallScreen = window.matchMedia('(max-width: 768px)').matches;
  if (simpleMotion && (isTouch || isSmallScreen)) {
    simpleMotion.setAttribute('renderer', 'canvas');
  }

  // ============================================
  // Scroll Animation with IntersectionObserver
  // ============================================
  function initScrollAnimations() {
    const elements = document.querySelectorAll('.animate-on-scroll');

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.1,
      }
    );

    elements.forEach((el) => observer.observe(el));
  }

  // ============================================
  // Scroll-triggered Video Playback
  // ============================================
  function initVideoPlayback() {
    const videos = document.querySelectorAll('video[playsinline]');

    if (!videos.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting) {
            const promise = video.play();
            if (promise && promise.catch) {
              promise.catch(() => {});
            }
          } else {
            video.pause();
          }
        });
      },
      {
        root: null,
        rootMargin: '0px',
        threshold: 0.25,
      }
    );

    videos.forEach((video) => observer.observe(video));
  }

  // ============================================
  // Mobile Hamburger Menu
  // ============================================
  function initMobileMenu() {
    const hamburger = document.querySelector('.nav__hamburger');
    const overlay = document.querySelector('.nav__mobile-overlay');

    if (!hamburger || !overlay) return;

    function openMenu() {
      hamburger.classList.add('is-active');
      overlay.classList.add('is-open');
    }

    function closeMenu() {
      hamburger.classList.remove('is-active');
      overlay.classList.remove('is-open');
    }

    hamburger.addEventListener('click', () => {
      if (overlay.classList.contains('is-open')) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    const overlayLinks = overlay.querySelectorAll('a');
    overlayLinks.forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
  }

  // ============================================
  // Dynamic Copyright Year
  // ============================================
  function initCopyrightYear() {
    const yearEl = document.querySelector('.footer__year');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  }

  // ============================================
  // Initialize
  // ============================================
  document.addEventListener('DOMContentLoaded', () => {
    initScrollAnimations();
    initVideoPlayback();
    initMobileMenu();
    initCopyrightYear();
  });
})();
