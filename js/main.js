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

    if (!hamburger || !overlay) return;

    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('is-active');
      overlay.classList.toggle('is-open');
      document.body.style.overflow = overlay.classList.contains('is-open')
        ? 'hidden'
        : '';
    });

    // Close menu when clicking a link
    const overlayLinks = overlay.querySelectorAll('a');
    overlayLinks.forEach((link) => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('is-active');
        overlay.classList.remove('is-open');
        document.body.style.overflow = '';
      });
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
