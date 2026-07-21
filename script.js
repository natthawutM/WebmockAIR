/* ============================================
   AERO MINI — Landing Page Scripts
   ============================================ */

(function () {
  'use strict';

  // ============================================
  // DOM REFERENCES
  // ============================================
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const navLinkItems = document.querySelectorAll('[data-nav-link]');
  const revealElements = document.querySelectorAll('.reveal');
  const sections = document.querySelectorAll('section[id]');

  // ============================================
  // STICKY NAVIGATION
  // ============================================
  function handleScroll() {
    if (!nav) return;

    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }

    // Update active nav link based on scroll position
    updateActiveNavLink();
  }

  // ============================================
  // ACTIVE NAVIGATION LINK
  // ============================================
  function updateActiveNavLink() {
    if (!sections.length || !navLinkItems.length) return;

    let currentSection = '';
    const scrollPos = window.scrollY + 150;

    sections.forEach(function (section) {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinkItems.forEach(function (link) {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href && href === '#' + currentSection) {
        link.classList.add('active');
      }
    });
  }

  // ============================================
  // MOBILE MENU
  // ============================================
  function toggleMobileMenu() {
    if (!navToggle || !navLinks) return;

    const isOpen = navLinks.classList.contains('open');

    navLinks.classList.toggle('open');
    navToggle.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(!isOpen));

    // Prevent body scroll when menu is open
    if (!isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }

  function closeMobileMenu() {
    if (!navToggle || !navLinks) return;

    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  // ============================================
  // SCROLL REVEAL (IntersectionObserver)
  // ============================================
  function initScrollReveal() {
    if (!revealElements.length) return;

    // Check for reduced motion preference
    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (prefersReducedMotion.matches) {
      // Show all elements immediately without animation
      revealElements.forEach(function (el) {
        el.classList.add('revealed');
      });
      return;
    }

    var observerOptions = {
      root: null,
      rootMargin: '0px 0px -60px 0px',
      threshold: 0.15
    };

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  }

  // ============================================
  // SMOOTH SCROLL FOR NAV LINKS
  // ============================================
  function handleNavLinkClick(e) {
    var href = this.getAttribute('href');
    if (!href || href.charAt(0) !== '#') return;

    var target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();

    // Close mobile menu if open
    closeMobileMenu();

    // Smooth scroll to target
    var offsetTop = target.offsetTop - 80;
    window.scrollTo({
      top: offsetTop,
      behavior: 'smooth'
    });
  }

  // ============================================
  // EVENT LISTENERS
  // ============================================
  function init() {
    // Scroll handler (throttled with rAF)
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });

    // Mobile menu toggle
    if (navToggle) {
      navToggle.addEventListener('click', toggleMobileMenu);
    }

    // Nav link clicks — smooth scroll
    navLinkItems.forEach(function (link) {
      link.addEventListener('click', handleNavLinkClick);
    });

    // Also handle footer and other anchor links
    var allAnchorLinks = document.querySelectorAll('a[href^="#"]');
    allAnchorLinks.forEach(function (link) {
      // Skip if already handled as nav link
      if (link.hasAttribute('data-nav-link')) return;

      link.addEventListener('click', function (e) {
        var href = this.getAttribute('href');
        if (!href || href === '#') return;

        var target = document.querySelector(href);
        if (!target) return;

        e.preventDefault();
        var offsetTop = target.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      });
    });

    // Close mobile menu on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeMobileMenu();
      }
    });

    // Close mobile menu on click outside
    document.addEventListener('click', function (e) {
      if (!navLinks || !navToggle) return;
      if (navLinks.classList.contains('open') &&
          !navLinks.contains(e.target) &&
          !navToggle.contains(e.target)) {
        closeMobileMenu();
      }
    });

    // Initialize scroll reveal
    initScrollReveal();

    // Run initial scroll check
    handleScroll();
  }

  // ============================================
  // DOM READY
  // ============================================
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
