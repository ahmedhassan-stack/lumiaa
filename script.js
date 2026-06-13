// ============================================
// LUMINA MEDICAL CLINIC — MAIN SCRIPT
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- LANGUAGE SWITCHER ---------- */
  const html = document.documentElement;
  const langToggle = document.getElementById('langToggle');
  const langCurrent = langToggle.querySelector('.lang-current');

  // WhatsApp messages per language
  const waMessages = {
    ar: 'مرحباً، أرغب في حجز موعد',
    en: 'Hello, I would like to book an appointment'
  };

  const waBookingMessages = {
    ar: 'مرحباً، أرغب في حجز موعد في عيادة لومينا',
    en: 'Hello, I would like to book an appointment at Lumina Clinic'
  };

  function applyLanguage(lang) {
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    html.setAttribute('data-lang', lang);

    // Update all translatable elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][key]) {
        el.textContent = translations[lang][key];
      }
    });

    // Toggle button shows the OTHER language
    langCurrent.textContent = lang === 'ar' ? 'EN' : 'ع';

    // Update WhatsApp links with correct language message
    document.querySelectorAll('a[href*="wa.me"]').forEach(a => {
      const url = new URL(a.href);
      const isBookingCta = a.classList.contains('btn-lg') &&
        (a.closest('.booking') !== null);
      const msg = isBookingCta ? waBookingMessages[lang] : waMessages[lang];
      url.searchParams.set('text', msg);
      a.href = url.toString();
    });

    localStorage.setItem('lumina-lang', lang);
  }

  langToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-lang');
    const next = current === 'ar' ? 'en' : 'ar';
    applyLanguage(next);
  });

  // Initialize: default Arabic (or saved preference)
  const savedLang = localStorage.getItem('lumina-lang') || 'ar';
  applyLanguage(savedLang);


  /* ---------- HEADER SCROLL EFFECT ---------- */
  const header = document.getElementById('header');
  let lastScroll = 0;

  function onScroll() {
    const scrollY = window.scrollY;
    if (scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    lastScroll = scrollY;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();


  /* ---------- MOBILE MENU ---------- */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('open');
  });

  // Close mobile menu when a link is clicked
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('open');
    });
  });


  /* ---------- SCROLL REVEAL ANIMATIONS ---------- */
  const aosElements = document.querySelectorAll('[data-aos]');

  const aosObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.getAttribute('data-aos-delay') || 0;
        setTimeout(() => {
          entry.target.classList.add('aos-visible');
        }, parseInt(delay));
        aosObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  aosElements.forEach(el => aosObserver.observe(el));


  /* ---------- ANIMATED COUNTERS ---------- */
  const counters = document.querySelectorAll('.stat-num');

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const duration = 1800;
    const startTime = performance.now();

    function update(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);
      el.textContent = current.toLocaleString('en-US');
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target.toLocaleString('en-US');
      }
    }
    requestAnimationFrame(update);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => counterObserver.observe(el));

});
