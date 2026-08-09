/* ============================================
   Main JavaScript
   - Scroll animations (IntersectionObserver)
   - Scroll-triggered video playback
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
  // Scroll-triggered Video Playback
  // ============================================
  function initDesktopVideoQuality() {
    const video = document.getElementById('simple-motion-video');

    // The mobile source (single <source>, no media query) is what keeps
    // autoplay reliable on touch devices. Upgrade to the 1920x1080 source
    // only on desktop viewports, where muted autoplay is unrestricted.
    if (!video || !window.matchMedia('(min-width: 769px)').matches) return;

    video.src = 'assets/videos/simple-motion-desktop.mp4';
    video.load();
  }

  // ============================================
  // Scroll-triggered Video Playback
  // ============================================
  function initVideoPlayback() {
    const videos = document.querySelectorAll('video[playsinline]');

    if (!videos.length || !('IntersectionObserver' in window)) return;

    const tryPlay = (video) => {
      video.muted = true; // ensure muted so autoplay is always allowed
      const promise = video.play();
      if (promise && promise.catch) {
        promise.catch(() => {});
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting) {
            video.dataset.visible = '1';
            tryPlay(video);
          } else {
            video.dataset.visible = '';
            if (video.currentTime > 0 && !video.paused) {
              video.pause();
            }
          }
        });
      },
      {
        root: null,
        rootMargin: '0px',
        threshold: 0.25,
      }
    );

    const gestureEvents = ['pointerdown', 'touchstart', 'click', 'keydown'];

    const unlockOnGesture = () => {
      gestureEvents.forEach((eventName) => {
        document.removeEventListener(eventName, unlockOnGesture, true);
      });
      videos.forEach((video) => {
        video.dataset.visible = '1';
        tryPlay(video);
      });
    };

    videos.forEach((video) => {
      video.defaultMuted = true;
      video.muted = true;
      video.playsInline = true;
      video.preload = 'auto';

      video.addEventListener('loadeddata', () => {
        if (video.paused || video.currentTime === 0) tryPlay(video);
      });

      observer.observe(video);
    });

    gestureEvents.forEach((eventName) => {
      document.addEventListener(eventName, unlockOnGesture, true);
    });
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
    initDesktopVideoQuality();
    initVideoPlayback();
    initMobileMenu();
    initCopyrightYear();
  });
})();
