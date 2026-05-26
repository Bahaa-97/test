/* ================================================
   ديكورات الجبس - Luxury Portfolio JavaScript
   ================================================ */

'use strict';

// ===== DOM HELPERS =====
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

// ===== PAGE LOADER =====
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = $('#pageLoader');
    if (loader) {
      loader.classList.add('hidden');
      loader.addEventListener('transitionend', () => loader.remove(), { once: true });
    }
  }, 1800);
});

// ===== NAVBAR =====
const navbar = $('#navbar');
const navToggle = $('#navToggle');
const navLinks = $('#navLinks');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  // Sticky styles
  if (scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Scroll-to-top button
  const scrollTopBtn = $('#scrollTop');
  if (scrollTopBtn) {
    if (scrollY > 400) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  }

  lastScroll = scrollY;
}, { passive: true });

// Mobile nav toggle
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.classList.toggle('active');
    navToggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });
}

// Close mobile nav on link click
$$('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', false);
    document.body.style.overflow = '';
  });
});

// Scroll to top
const scrollTopBtn = $('#scrollTop');
if (scrollTopBtn) {
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===== HERO PARTICLES =====
function createParticles() {
  const container = $('#heroParticles');
  if (!container) return;

  const count = 30;
  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    const size = Math.random() * 4 + 1;
    particle.style.cssText = `
      left: ${Math.random() * 100}%;
      width: ${size}px;
      height: ${size}px;
      animation-duration: ${Math.random() * 12 + 8}s;
      animation-delay: ${Math.random() * 10}s;
      opacity: ${Math.random() * 0.5 + 0.2};
    `;
    container.appendChild(particle);
  }
}
createParticles();

// ===== REVEAL ON SCROLL (Intersection Observer) =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger children if possible
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -50px 0px'
});

$$('.reveal-up, .reveal-left, .reveal-right').forEach((el, i) => {
  el.dataset.delay = (i % 4) * 80;
  revealObserver.observe(el);
});

// ===== PORTFOLIO FILTER =====
const filterBtns = $$('.filter-btn');
const portfolioItems = $$('.portfolio-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active button
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    portfolioItems.forEach(item => {
      const category = item.dataset.category;
      if (filter === 'all' || category === filter) {
        item.classList.remove('hide');
        item.style.animation = 'fadeInUp 0.5s ease both';
      } else {
        item.classList.add('hide');
      }
    });
  });
});

// ===== LIGHTBOX =====
const lightbox = $('#lightbox');
const lbImg = $('#lbImg');
const lbInfo = $('#lbInfo');
const lbClose = $('#lbClose');
const lbPrev = $('#lbPrev');
const lbNext = $('#lbNext');
const lbBackdrop = $('#lightboxBackdrop');

const portfolioData = [
  { src: 'images/portfolio_ceiling1.png', title: 'سقف LED عصري', cat: 'سقوف مودرن', desc: 'تصميم هندسي مع إضاءة كوف ذهبية' },
  { src: 'images/portfolio_bedroom.png', title: 'غرفة نوم ملكية', cat: 'غرف نوم', desc: 'بالتفاصيل الذهبية واللمسات الفاخرة' },
  { src: 'images/portfolio_tv_wall.png', title: 'جدار TV معاصر', cat: 'ديكورات TV', desc: 'تصميم عصري مع إضاءة خلفية' },
  { src: 'images/portfolio_royal.png', title: 'زخارف عربية فاخرة', cat: 'نقوش ملكية', desc: 'نقوش إسلامية حفر يدوي دقيق' },
  { src: 'images/portfolio_led.png', title: 'جلسة LED محيطية', cat: 'إضاءة مخفية', desc: 'إضاءة أمبيانت ساحرة' },
  { src: 'images/portfolio_ceiling2.png', title: 'سقف مجلس فاخر', cat: 'سقوف مودرن', desc: 'تصميم طبقي مع إضاءة ذهبية' },
];

let currentLbIndex = 0;

function openLightbox(index) {
  currentLbIndex = index;
  updateLightboxImage();
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

function updateLightboxImage() {
  const data = portfolioData[currentLbIndex];
  if (!data) return;

  lbImg.style.opacity = '0';
  lbImg.style.transform = 'scale(0.95)';

  setTimeout(() => {
    lbImg.src = data.src;
    lbImg.alt = data.title;
    lbInfo.innerHTML = `<strong style="color: var(--gold); font-size: 0.75rem; letter-spacing: 2px;">${data.cat}</strong><br><span style="font-size: 1rem; font-weight: 700;">${data.title}</span><br><span style="font-size: 0.85rem; opacity: 0.7;">${data.desc}</span>`;

    lbImg.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    lbImg.style.opacity = '1';
    lbImg.style.transform = 'scale(1)';
  }, 150);
}

// Attach zoom buttons
$$('.port-zoom').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const index = parseInt(btn.dataset.index);
    openLightbox(index);
  });
});

// Click on portfolio item also opens lightbox
portfolioItems.forEach((item, index) => {
  item.addEventListener('click', () => openLightbox(index));
});

if (lbClose) lbClose.addEventListener('click', closeLightbox);
if (lbBackdrop) lbBackdrop.addEventListener('click', closeLightbox);

if (lbPrev) {
  lbPrev.addEventListener('click', () => {
    currentLbIndex = (currentLbIndex - 1 + portfolioData.length) % portfolioData.length;
    updateLightboxImage();
  });
}

if (lbNext) {
  lbNext.addEventListener('click', () => {
    currentLbIndex = (currentLbIndex + 1) % portfolioData.length;
    updateLightboxImage();
  });
}

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    if (e.key === 'ArrowLeft') {
      currentLbIndex = (currentLbIndex + 1) % portfolioData.length;
    } else {
      currentLbIndex = (currentLbIndex - 1 + portfolioData.length) % portfolioData.length;
    }
    updateLightboxImage();
  }
});

// ===== BEFORE / AFTER SLIDER =====
(function initComparisonSlider() {
  const container = $('#comparisonContainer');
  const afterEl = $('#comparisonAfter');
  const slider = $('#comparisonSlider');
  if (!container || !afterEl || !slider) return;

  let isDragging = false;
  let position = 50; // percentage

  function updateSlider(percent) {
    position = Math.max(5, Math.min(95, percent));
    afterEl.style.clipPath = `inset(0 ${100 - position}% 0 0)`;
    slider.style.left = `${position}%`;
  }

  function getPercent(clientX) {
    const rect = container.getBoundingClientRect();
    return ((clientX - rect.left) / rect.width) * 100;
  }

  // Mouse events
  container.addEventListener('mousedown', (e) => {
    isDragging = true;
    updateSlider(getPercent(e.clientX));
    container.style.cursor = 'ew-resize';
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    updateSlider(getPercent(e.clientX));
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
    container.style.cursor = 'ew-resize';
  });

  // Touch events
  container.addEventListener('touchstart', (e) => {
    isDragging = true;
    updateSlider(getPercent(e.touches[0].clientX));
  }, { passive: true });

  window.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    updateSlider(getPercent(e.touches[0].clientX));
  }, { passive: true });

  window.addEventListener('touchend', () => { isDragging = false; });

  // Initial position
  updateSlider(50);
})();

// ===== ANIMATED COUNTERS =====
function animateCounter(el, target, duration = 2000) {
  const start = performance.now();
  const startVal = 0;

  function update(time) {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    // Easing: easeOutExpo
    const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
    const current = Math.round(startVal + (target - startVal) * ease);
    el.textContent = current.toLocaleString('ar');
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const numEl = entry.target.querySelector('.stat-number');
      if (numEl && !numEl.dataset.animated) {
        numEl.dataset.animated = 'true';
        const target = parseInt(numEl.dataset.target);
        animateCounter(numEl, target, 2200);
      }
    }
  });
}, { threshold: 0.4 });

$$('.stat-item').forEach(item => statsObserver.observe(item));

// ===== TESTIMONIALS SLIDER =====
(function initTestimonialsSlider() {
  const track = $('#testimonialsTrack');
  const dots = $$('.test-dot');
  const prevBtn = $('#testPrev');
  const nextBtn = $('#testNext');

  if (!track) return;

  const cards = $$('.testimonial-card', track);
  let current = 0;
  let cardsVisible = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1;
  let autoplayTimer;

  function getCardWidth() {
    if (!cards[0]) return 0;
    const style = getComputedStyle(cards[0]);
    return cards[0].offsetWidth + parseInt(style.marginLeft || 0) + parseInt(style.marginRight || 0);
  }

  function goTo(index) {
    const max = cards.length - cardsVisible;
    current = Math.max(0, Math.min(index, max));
    const offset = current * (100 / cardsVisible);
    track.style.transform = `translateX(${offset}%)`;

    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  function autoplay() {
    autoplayTimer = setInterval(() => {
      const max = cards.length - cardsVisible;
      goTo(current >= max ? 0 : current + 1);
    }, 4000);
  }

  function resetAutoplay() {
    clearInterval(autoplayTimer);
    autoplay();
  }

  if (prevBtn) prevBtn.addEventListener('click', () => { goTo(current - 1); resetAutoplay(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { goTo(current + 1); resetAutoplay(); });

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      goTo(parseInt(dot.dataset.index));
      resetAutoplay();
    });
  });

  // Touch swipe
  let touchStartX = 0;
  track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      goTo(diff > 0 ? current + 1 : current - 1);
      resetAutoplay();
    }
  }, { passive: true });

  // Update on resize
  window.addEventListener('resize', () => {
    cardsVisible = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1;
    goTo(0);
  });

  goTo(0);
  autoplay();
})();

// ===== CONTACT FORM =====
const contactForm = $('#contactForm');
const formSuccess = $('#formSuccess');
const formSubmitBtn = $('#formSubmitBtn');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Simulate form submission
    formSubmitBtn.disabled = true;
    formSubmitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الإرسال...';

    setTimeout(() => {
      formSubmitBtn.innerHTML = '<i class="fas fa-check"></i> تم الإرسال';
      formSuccess.classList.add('show');
      contactForm.reset();

      setTimeout(() => {
        formSubmitBtn.disabled = false;
        formSubmitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> إرسال الرسالة';
        formSuccess.classList.remove('show');
      }, 5000);
    }, 1500);
  });
}

// ===== SMOOTH SCROLL for Nav Links =====
$$('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ===== LAZY LOADING (native + polyfill fallback) =====
if ('IntersectionObserver' in window) {
  const lazyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
        }
        img.classList.add('loaded');
        lazyObserver.unobserve(img);
      }
    });
  }, { rootMargin: '200px' });

  $$('img[loading="lazy"]').forEach(img => lazyObserver.observe(img));
}

// ===== ACTIVE NAV LINK on scroll =====
const sections = $$('section[id]');
const navLinkEls = $$('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinkEls.forEach(link => {
        link.classList.remove('active-nav');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active-nav');
        }
      });
    }
  });
}, { threshold: 0.35 });

sections.forEach(s => sectionObserver.observe(s));

// Add active-nav CSS dynamically
const activeNavStyle = document.createElement('style');
activeNavStyle.textContent = '.nav-link.active-nav { color: var(--gold) !important; }';
document.head.appendChild(activeNavStyle);

// ===== SERVICE CARDS - Reveal Stagger =====
$$('.service-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 80}ms`;
});

// ===== PORTFOLIO - Image hover parallax =====
$$('.portfolio-item').forEach(item => {
  item.addEventListener('mousemove', (e) => {
    const rect = item.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const img = item.querySelector('img');
    if (img) {
      img.style.transform = `scale(1.08) translate(${x * 8}px, ${y * 8}px)`;
    }
  });

  item.addEventListener('mouseleave', () => {
    const img = item.querySelector('img');
    if (img) {
      img.style.transform = '';
    }
  });
});

// ===== HEADER PARALLAX =====
const heroImg = document.querySelector('.hero-img');
window.addEventListener('scroll', () => {
  if (heroImg && window.scrollY < window.innerHeight) {
    heroImg.style.transform = `scale(1) translateY(${window.scrollY * 0.3}px)`;
  }
}, { passive: true });

// ===== RIPPLE EFFECT ON BUTTONS =====
$$('.btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      left: ${e.clientX - rect.left - size/2}px;
      top: ${e.clientY - rect.top - size/2}px;
      background: rgba(255,255,255,0.2);
      border-radius: 50%;
      transform: scale(0);
      animation: rippleAnim 0.6s ease-out;
      pointer-events: none;
    `;
    this.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  });
});

const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes rippleAnim {
    to { transform: scale(2.5); opacity: 0; }
  }
`;
document.head.appendChild(rippleStyle);

console.log('✦ ديكورات الجبس — Luxury Portfolio Loaded Successfully');
