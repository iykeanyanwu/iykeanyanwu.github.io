/* ============================================
   Main JavaScript
   - Scroll animations (IntersectionObserver)
   - Mobile hamburger menu
   ============================================ */

(function () {
  'use strict';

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
  // Mobile Hamburger Menu
  // ============================================
  function initMobileMenu() {
    const hamburger = document.querySelector('.nav__hamburger');
    const overlay = document.querySelector('.nav__mobile-overlay');
    const closeBtn = document.querySelector('.nav__mobile-close');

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

    if (closeBtn) {
      closeBtn.addEventListener('click', closeMenu);
    }

    // Close menu when clicking a link
    const overlayLinks = overlay.querySelectorAll('a');
    overlayLinks.forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
  }

  // ============================================
  // Initialize
  // ============================================
  document.addEventListener('DOMContentLoaded', () => {
    initScrollAnimations();
    initMobileMenu();
  });
})();
