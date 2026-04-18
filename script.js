/* ───────────────────────────────────────────
   ARTE — FERNANDO SERRANO ISAZA
   script.js
─────────────────────────────────────────── */

(function () {
  'use strict';

  // ─── INTERSECTION OBSERVER: fade-in artworks ───────────────────────────
  const artworks = document.querySelectorAll('.artwork');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger children in the same viewport batch
          const siblings = [...entry.target.parentElement.children];
          const idx = siblings.indexOf(entry.target);
          const delay = (idx % 4) * 90; // stagger up to 4 per row

          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);

          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );

  artworks.forEach((el) => observer.observe(el));


  // ─── CHAPTER INTRO: fade on scroll ─────────────────────────────────────
  const chapterIntros = document.querySelectorAll('.chapter-intro');

  const introObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          introObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  chapterIntros.forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    introObserver.observe(el);
  });


  // ─── ACTIVE NAV HIGHLIGHT on scroll ────────────────────────────────────
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.hero-nav a');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.style.color =
              link.getAttribute('href') === `#${id}`
                ? 'var(--gold)'
                : '';
          });
        }
      });
    },
    { threshold: 0.3 }
  );

  sections.forEach((s) => sectionObserver.observe(s));


  // ─── ARTWORK FRAME: cursor change ──────────────────────────────────────
  document.querySelectorAll('.artwork-frame').forEach((frame) => {
    frame.style.cursor = 'crosshair';
  });


  // ─── SUBTLE PARALLAX on hero deco ──────────────────────────────────────
  const heroDeco = document.querySelector('.hero-deco');
  if (heroDeco) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      heroDeco.style.transform = `translateY(calc(-50% + ${scrolled * 0.12}px))`;
    }, { passive: true });
  }


  // ─── CHAPTER NUMBER: counter animation ─────────────────────────────────
  const chapterNumbers = document.querySelectorAll('.chapter-number');
  const numObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          numObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  chapterNumbers.forEach((num) => {
    num.style.opacity = '0';
    num.style.transition = 'opacity 1.2s ease';
    numObserver.observe(num);
  });

})();
