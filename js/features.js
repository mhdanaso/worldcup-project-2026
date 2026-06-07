/**
 * FIFA World Cup 2026 — Extra Features
 * Countdown timer, theme toggle, browser notifications, and more
 */

(function () {
  'use strict';

  // ─── Countdown Timer ────────────────────────────────
  const TOURNAMENT_START = new Date('2026-06-11T01:00:00Z'); // Opening match UTC
  const TOURNAMENT_END = new Date('2026-07-19T23:00:00Z'); // Final UTC

  function updateCountdown() {
    const now = new Date();
    const daysEl = document.getElementById('countdown-days');
    const hoursEl = document.getElementById('countdown-hours');
    const minutesEl = document.getElementById('countdown-minutes');
    const secondsEl = document.getElementById('countdown-seconds');
    const labelEl = document.getElementById('countdown-label');

    if (!daysEl) return;

    let target;
    let label;

    if (now < TOURNAMENT_START) {
      target = TOURNAMENT_START;
      label = 'until the tournament begins';
    } else if (now > TOURNAMENT_END) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minutesEl.textContent = '00';
      secondsEl.textContent = '00';
      labelEl.textContent = 'The tournament has concluded! 🏆';
      return;
    } else {
      // Tournament is ongoing — countdown to next match
      const nextMatch = findNextMatch();
      if (nextMatch) {
        target = new Date(`${nextMatch.dateUTC}T${nextMatch.timeUTC}:00Z`);
        const homeTeam = typeof TEAMS !== 'undefined' && TEAMS[nextMatch.home] ? TEAMS[nextMatch.home].name : nextMatch.homeLabel || 'TBD';
        const awayTeam = typeof TEAMS !== 'undefined' && TEAMS[nextMatch.away] ? TEAMS[nextMatch.away].name : nextMatch.awayLabel || 'TBD';
        label = `until ${homeTeam} vs ${awayTeam}`;
      } else {
        daysEl.textContent = '00';
        hoursEl.textContent = '00';
        minutesEl.textContent = '00';
        secondsEl.textContent = '00';
        labelEl.textContent = 'All matches completed! 🏆';
        return;
      }
    }

    const diff = target - now;
    if (diff <= 0) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minutesEl.textContent = '00';
      secondsEl.textContent = '00';
      labelEl.textContent = 'Match is starting! 🔥';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    animateNumber(daysEl, days);
    animateNumber(hoursEl, hours);
    animateNumber(minutesEl, minutes);
    animateNumber(secondsEl, seconds);
    labelEl.textContent = label;
  }

  function animateNumber(el, value) {
    const formatted = value.toString().padStart(2, '0');
    if (el.textContent !== formatted) {
      el.textContent = formatted;
      el.classList.add('pop');
      setTimeout(() => el.classList.remove('pop'), 300);
    }
  }

  function findNextMatch() {
    if (typeof GROUP_MATCHES === 'undefined' || typeof KNOCKOUT_MATCHES === 'undefined') return null;

    const now = new Date();
    const allMatches = [...GROUP_MATCHES, ...KNOCKOUT_MATCHES]
      .filter(m => m.status === 'upcoming')
      .sort((a, b) => {
        const dateA = new Date(`${a.dateUTC}T${a.timeUTC}:00Z`);
        const dateB = new Date(`${b.dateUTC}T${b.timeUTC}:00Z`);
        return dateA - dateB;
      });

    return allMatches.find(m => {
      const matchDate = new Date(`${m.dateUTC}T${m.timeUTC}:00Z`);
      return matchDate > now;
    }) || allMatches[0];
  }

  // Start countdown
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // ─── Theme Toggle ───────────────────────────────────
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');

  // Load saved theme
  const savedTheme = localStorage.getItem('wc2026_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  if (themeIcon) themeIcon.textContent = savedTheme === 'dark' ? '☾' : '☀';

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('wc2026_theme', next);
      themeIcon.textContent = next === 'dark' ? '☾' : '☀';

      // Animate toggle
      themeToggle.classList.add('rotating');
      setTimeout(() => themeToggle.classList.remove('rotating'), 500);

      if (typeof showToast === 'function') {
        showToast(`Switched to ${next === 'dark' ? 'Dark' : 'Light'} mode`, 'info');
      }
    });
  }

  // ─── Smooth Scroll for Nav Links ────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const target = document.querySelector(targetId);
      if (target) {
        const navHeight = document.getElementById('main-nav').offsetHeight;
        const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 20;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ─── Active Section Detection ───────────────────────
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function highlightActiveNav() {
    const scrollY = window.scrollY;
    const navHeight = document.getElementById('main-nav').offsetHeight;

    sections.forEach(section => {
      const sectionTop = section.offsetTop - navHeight - 100;
      const sectionBottom = sectionTop + section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionBottom) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('data-section') === sectionId) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', throttle(highlightActiveNav, 100));

  // ─── Match Day Quick Jump ───────────────────────────
  // Today's matches indicator
  function highlightTodayMatches() {
    const today = new Date();
    const todayIST = new Date(today.getTime() + (5.5 * 60 * 60 * 1000));
    const todayKey = `${todayIST.getUTCFullYear()}-${pad2(todayIST.getUTCMonth() + 1)}-${pad2(todayIST.getUTCDate())}`;

    document.querySelectorAll('.match-day').forEach(el => {
      // Check if the day title includes today's date
      const title = el.querySelector('.match-day-title');
      if (title) {
        // Add 'today' class for visual indicator
        const dayText = title.textContent;
        const todayFormatted = formatDateCheck(todayIST);
        if (dayText.includes(todayFormatted)) {
          el.classList.add('today');
          const badge = document.createElement('span');
          badge.className = 'today-badge';
          badge.textContent = 'TODAY';
          if (!el.querySelector('.today-badge')) {
            title.appendChild(badge);
          }
        }
      }
    });
  }

  function formatDateCheck(date) {
    return date.getUTCDate().toString();
  }

  function pad2(n) {
    return n.toString().padStart(2, '0');
  }

  // Run after initial render
  setTimeout(highlightTodayMatches, 500);

  // ─── Notification Permission ────────────────────────
  function requestNotificationPermission() {
    if ('Notification' in window && Notification.permission === 'default') {
      // We could prompt but let's not be intrusive
      // Only request when user explicitly opts in
    }
  }

  function sendMatchNotification(match) {
    if ('Notification' in window && Notification.permission === 'granted') {
      const homeTeam = typeof TEAMS !== 'undefined' && TEAMS[match.home] ? TEAMS[match.home] : { name: 'TBD', flag: '' };
      const awayTeam = typeof TEAMS !== 'undefined' && TEAMS[match.away] ? TEAMS[match.away] : { name: 'TBD', flag: '' };

      new Notification('⚽ Match Starting Soon!', {
        body: `${homeTeam.flag} ${homeTeam.name} vs ${awayTeam.name} ${awayTeam.flag}`,
        icon: '🏆',
        tag: `match-${match.id}`
      });
    }
  }

  // ─── Keyboard Shortcuts ─────────────────────────────
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;

    switch (e.key) {
      case '/':
        e.preventDefault();
        document.getElementById('search-input').focus();
        break;
      case 't':
        if (!e.ctrlKey && !e.metaKey) {
          const themeBtn = document.getElementById('theme-toggle');
          if (themeBtn) themeBtn.click();
        }
        break;
    }
  });

  // ─── Performance: Throttle / Debounce ───────────────
  function throttle(func, wait) {
    let timeout = null;
    let lastArgs = null;

    return function (...args) {
      lastArgs = args;
      if (!timeout) {
        timeout = setTimeout(() => {
          func.apply(this, lastArgs);
          timeout = null;
        }, wait);
      }
    };
  }

  // ─── Parallax Effect on Hero ────────────────────────
  window.addEventListener('scroll', throttle(() => {
    const hero = document.querySelector('.hero');
    if (hero) {
      const scrolled = window.scrollY;
      if (scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.3}px)`;
        hero.style.opacity = 1 - (scrolled / window.innerHeight) * 0.5;
      }
    }
  }, 16));

  // ─── Animated Stats Counter ─────────────────────────
  function animateStatCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(el => {
      const target = parseInt(el.textContent);
      if (isNaN(target) || el.dataset.animated) return;

      el.dataset.animated = 'true';
      let current = 0;
      const increment = Math.max(1, Math.floor(target / 40));
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        el.textContent = current;
      }, 30);
    });
  }

  // Observe hero stats for animation trigger
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateStatCounters();
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) statsObserver.observe(heroStats);

  // ─── Easter Egg ─────────────────────────────────────
  let konamiSequence = [];
  const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight'];

  document.addEventListener('keydown', (e) => {
    konamiSequence.push(e.key);
    if (konamiSequence.length > konamiCode.length) {
      konamiSequence = konamiSequence.slice(-konamiCode.length);
    }
    if (JSON.stringify(konamiSequence) === JSON.stringify(konamiCode)) {
      if (typeof showToast === 'function') {
        showToast('⚽ GOOOAL! You found the easter egg! 🏆🎉', 'success');
      }
      document.body.classList.add('party-mode');
      setTimeout(() => document.body.classList.remove('party-mode'), 5000);
      konamiSequence = [];
    }
  });

  // ─── Service Worker Registration (for PWA capabilities) ─
  // Disabled for simplicity; can be enabled for offline support

  // ─── Mobile Bottom Navigation ───────────────────────
  const bottomNav = document.getElementById('bottom-nav');
  if (bottomNav) {
    const bottomItems = bottomNav.querySelectorAll('.bottom-nav-item');

    // Map sections for scroll tracking
    const sectionMap = [
      { id: 'hero', selector: '.hero' },
      { id: 'schedule', selector: '#schedule' },
      { id: 'h2h', selector: '#h2h' },
      { id: 'predictions', selector: '#predictions' },
      { id: 'favorites-section', selector: '#favorites-section' },
    ];

    function setActiveBottom(sectionId) {
      bottomItems.forEach(item => {
        item.classList.toggle('active', item.dataset.section === sectionId);
      });
    }

    // Click handlers
    bottomItems.forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        const section = item.dataset.section;
        setActiveBottom(section);

        if (section === 'hero') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const el = document.getElementById(section);
          if (el) {
            const offset = 60; // top navbar height
            const y = el.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({ top: y, behavior: 'smooth' });
          }
        }
      });
    });

    // Scroll-based active tracking
    const observerOptions = { rootMargin: '-20% 0px -60% 0px' };
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id || (entry.target.classList.contains('hero') ? 'hero' : null);
          if (id) setActiveBottom(id);
        }
      });
    }, observerOptions);

    sectionMap.forEach(({ selector }) => {
      const el = document.querySelector(selector);
      if (el) sectionObserver.observe(el);
    });
  }

  console.log('🏆 FIFA World Cup 2026 — Features loaded successfully');
  console.log('💡 Tip: Press "/" to search, "t" to toggle theme');
})();
