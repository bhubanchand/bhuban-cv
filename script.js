(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer = window.matchMedia('(pointer: fine)').matches;

  /* --------------------------------------------------------------------------
     1. Scroll Progress, Header State & Timeline Spine Fill
     -------------------------------------------------------------------------- */
  const scrollBar = document.getElementById('scrollProgressBar');
  const siteHeader = document.getElementById('siteHeader');
  const timelineWrapper = document.querySelector('.timeline-wrapper');
  const timelineFill = document.getElementById('timelineFill');

  const updateScrollUI = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

    if (scrollBar) scrollBar.style.width = `${progress.toFixed(2)}%`;
    if (siteHeader) siteHeader.classList.toggle('is-scrolled', scrollTop > 16);

    if (timelineWrapper && timelineFill) {
      const rect = timelineWrapper.getBoundingClientRect();
      const viewportMid = window.innerHeight * 0.55;
      const total = rect.height;
      if (total > 0) {
        const covered = Math.min(total, Math.max(0, viewportMid - rect.top));
        timelineFill.style.height = `${((covered / total) * 100).toFixed(1)}%`;
      }
    }
  };

  let scrollTicking = false;
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(() => {
        updateScrollUI();
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  }, { passive: true });
  updateScrollUI();

  /* --------------------------------------------------------------------------
     2. Interactive Global Footprint Map Pins & 3D Tilt
     -------------------------------------------------------------------------- */
  const hubData = {
    cambridge: {
      prefix: 'Current Role:',
      org: 'Digital Growth Specialist at SourceTrace',
      status: 'Current'
    },
    nairobi: {
      prefix: 'Current Role:',
      org: 'Digital Marketing Strategist at Renga Technologies',
      status: 'Concurrent'
    },
    bengaluru: {
      prefix: 'Previous Hub:',
      org: 'Channel & ABM at InstaSafe · Aurigastar',
      status: '2024 — 2025'
    }
  };

  const mapPins = document.querySelectorAll('.map-pin[data-hub-node]');
  const hubPrefix = document.getElementById('hubPrefix');
  const hubOrg = document.getElementById('hubOrg');
  const hubStatus = document.getElementById('hubStatus');

  const selectHub = (key) => {
    const data = hubData[key];
    if (!data) return;

    mapPins.forEach((pin) => {
      pin.style.opacity = pin.dataset.hubNode === key ? '1' : '0.6';
    });

    if (hubPrefix) hubPrefix.textContent = data.prefix;
    if (hubOrg) hubOrg.textContent = data.org;
    if (hubStatus) hubStatus.textContent = data.status;
  };

  mapPins.forEach((pin) => {
    pin.addEventListener('click', () => selectHub(pin.dataset.hubNode));
  });
  selectHub('cambridge');

  // Subtle 3D Tilt on Atlas Card (Desktop fine pointer only)
  const atlasCard = document.getElementById('atlasCard');
  if (atlasCard && hasFinePointer && !prefersReducedMotion) {
    atlasCard.addEventListener('mousemove', (e) => {
      const rect = atlasCard.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      atlasCard.style.transform = `perspective(900px) rotateY(${(x * 5).toFixed(2)}deg) rotateX(${(-y * 5).toFixed(2)}deg)`;
    });

    atlasCard.addEventListener('mouseleave', () => {
      atlasCard.style.transform = '';
    });
  }

  /* --------------------------------------------------------------------------
     3. Cursor-Tracking Sheen on Spotlight Cards
     -------------------------------------------------------------------------- */
  if (hasFinePointer && !prefersReducedMotion) {
    document.querySelectorAll('.spotlight-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
      });
    });
  }

  /* --------------------------------------------------------------------------
     4. IntersectionObserver Scroll Reveals
     -------------------------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal-on-scroll');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* --------------------------------------------------------------------------
     5. Animated Metric Counters
     -------------------------------------------------------------------------- */
  const counterEls = document.querySelectorAll('[data-count]');
  const animateCounter = (el) => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    if (!Number.isFinite(target) || prefersReducedMotion) {
      el.textContent = target.toLocaleString() + suffix;
      return;
    }

    const duration = 1100;
    const start = performance.now();

    const step = (now) => {
      const elapsed = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      const current = Math.round(target * eased);
      el.textContent = current.toLocaleString() + suffix;
      if (elapsed < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counterEls.forEach((el) => counterObserver.observe(el));
  } else {
    counterEls.forEach((el) => {
      el.textContent = Number(el.dataset.count).toLocaleString() + (el.dataset.suffix || '');
    });
  }

  /* --------------------------------------------------------------------------
     6. View Transitions Helper + Experience & Certification Filters
     -------------------------------------------------------------------------- */
  const withViewTransition = (fn) => {
    if (typeof document.startViewTransition === 'function' && !prefersReducedMotion) {
      document.startViewTransition(fn);
    } else {
      fn();
    }
  };

  const expFilterButtons = document.querySelectorAll('[data-filter]');
  const expCards = document.querySelectorAll('.exp-card');

  expFilterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      expFilterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      withViewTransition(() => {
        expCards.forEach((card) => {
          const tags = (card.dataset.tags || '').split(' ');
          const show = filter === 'all' || tags.includes(filter);
          card.classList.toggle('is-hidden', !show);
          if (show) card.classList.add('is-visible');
        });
      });

      requestAnimationFrame(updateScrollUI);
    });
  });

  const certFilterButtons = document.querySelectorAll('[data-cert-filter]');
  const certCards = document.querySelectorAll('.cert-card');

  certFilterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.certFilter;
      certFilterButtons.forEach((b) => b.classList.toggle('is-active', b === btn));

      withViewTransition(() => {
        certCards.forEach((card) => {
          const cats = (card.dataset.certCat || '').split(' ');
          const show = filter === 'all' || cats.includes(filter);
          card.classList.toggle('is-hidden', !show);
          if (show) card.classList.add('is-visible');
        });
      });
    });
  });

  /* --------------------------------------------------------------------------
     7. Skill Card -> Experience Cross-Highlighting
     -------------------------------------------------------------------------- */
  const skillCards = document.querySelectorAll('.skill-card[data-skill-group]');
  let activeSkillGroup = null;

  skillCards.forEach((skillCard) => {
    skillCard.addEventListener('click', () => {
      const group = skillCard.dataset.skillGroup;
      activeSkillGroup = activeSkillGroup === group ? null : group;

      skillCards.forEach((c) => {
        const selected = c.dataset.skillGroup === activeSkillGroup;
        c.classList.toggle('is-selected', selected);
        const cue = c.querySelector('.skill-card__cue');
        if (cue) {
          cue.textContent = selected
            ? 'Active filter · Click to clear ✓'
            : 'Click to highlight matching roles →';
        }
      });

      expCards.forEach((expCard) => {
        if (!activeSkillGroup) {
          expCard.classList.remove('is-highlighted', 'is-dimmed');
          return;
        }
        const skills = (expCard.dataset.skills || '').split(' ');
        const match = skills.includes(activeSkillGroup);
        expCard.classList.toggle('is-highlighted', match);
        expCard.classList.toggle('is-dimmed', !match);
      });

      if (activeSkillGroup) {
        const expSection = document.getElementById('experience');
        if (expSection) {
          expSection.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }
      }
    });
  });

  /* --------------------------------------------------------------------------
     8. Mobile Drawer & Scroll-Spy Navigation
     -------------------------------------------------------------------------- */
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  const setDrawerOpen = (open) => {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!isOpen);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setDrawerOpen(false);
      }
    });
  }

  const navLinks = document.querySelectorAll('.nav-link[data-section]');
  const sections = Array.from(navLinks)
    .map((link) => document.getElementById(link.dataset.section))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length > 0) {
    const spyObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.dataset.section === id);
          });
        }
      });
    }, {
      rootMargin: '-35% 0px -55% 0px'
    });

    sections.forEach((sec) => spyObserver.observe(sec));
  }

})();
