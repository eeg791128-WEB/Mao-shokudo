/* ========================================
   毛食堂 MAO SHOKUDO - Main Script
   ======================================== */

(function () {
  'use strict';

  /* ---------- Header Scroll Effect ---------- */
  const header = document.getElementById('header');
  let lastScrollY = 0;

  function handleHeaderScroll() {
    const scrollY = window.scrollY;
    if (scrollY > 50) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }
    lastScrollY = scrollY;
  }

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });

  /* ---------- Mobile Menu Toggle ---------- */
  const hamburger = document.getElementById('hamburger');
  const mainNav = document.getElementById('mainNav');

  if (hamburger && mainNav) {
    hamburger.addEventListener('click', function () {
      const isOpen = hamburger.classList.toggle('active');
      mainNav.classList.toggle('active');
      hamburger.setAttribute('aria-expanded', isOpen);
    });

    /* Close menu when clicking a nav link */
    mainNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('active');
        mainNav.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Smooth Scroll for Anchor Links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        var headerHeight = document.querySelector('.header').offsetHeight;
        var targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    });
  });

  /* ---------- Intersection Observer - Fade In ---------- */
  var observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.1
  };

  var fadeInObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        fadeInObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  /* Apply fade-in to sections */
  var fadeElements = document.querySelectorAll(
    '.features__item, .product-card, .brand-story__value, .scenarios__content, .scenarios__gallery, .cta__inner'
  );

  fadeElements.forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    fadeInObserver.observe(el);
  });

  /* Inject fade-in CSS */
  var style = document.createElement('style');
  style.textContent = '.is-visible { opacity: 1 !important; transform: translateY(0) !important; }';
  document.head.appendChild(style);

  /* ---------- Cart Badge (Demo) ---------- */
  var cartBadge = document.querySelector('.header__cart-badge');
  if (cartBadge) {
    cartBadge.textContent = '0';
  }

  /* ---------- Touch Feedback ---------- */
  function addTouchFeedback(elements) {
    elements.forEach(function(el) {
      el.addEventListener('touchstart', function() {}, { passive: true });
    });
  }
  addTouchFeedback(document.querySelectorAll('.btn, .product-card, .features__item'));

  /* ---------- Close Menu on Resize ---------- */
  var mediaQuery = window.matchMedia('(min-width: 769px)');
  function handleResize(e) {
    if (e.matches && hamburger && mainNav) {
      hamburger.classList.remove('active');
      mainNav.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  }
  mediaQuery.addEventListener('change', handleResize);

  /* ---------- Prevent Zoom on Input Focus (iOS) ---------- */
  var viewportMeta = document.querySelector('meta[name="viewport"]');
  function preventZoom() {
    var inputs = document.querySelectorAll('input, textarea, select');
    inputs.forEach(function(input) {
      input.addEventListener('focus', function() {
        if (viewportMeta) {
          viewportMeta.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0');
        }
      });
      input.addEventListener('blur', function() {
        if (viewportMeta) {
          viewportMeta.setAttribute('content', 'width=device-width, initial-scale=1.0');
        }
      });
    });
  }
  preventZoom();

  /* ---------- Lazy Load Images ---------- */
  if ('IntersectionObserver' in window) {
    var imageObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          var img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
          }
          imageObserver.unobserve(img);
        }
      });
    }, { rootMargin: '100px' });

    document.querySelectorAll('img[data-src]').forEach(function(img) {
      imageObserver.observe(img);
    });
  }

})();
