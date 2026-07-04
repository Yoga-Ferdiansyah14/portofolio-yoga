// ============================================================
//  MAIN.JS — Portfolio Ahmad Yoga Ferdiansyah
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  // ── Lenis Smooth Scroll ─────────────────────────────────
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // https://www.desmos.com/calculator/brs54l4xou
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
  })

  function raf(time) {
    lenis.raf(time)
    requestAnimationFrame(raf)
  }

  requestAnimationFrame(raf)

  // ── Loading Screen ──────────────────────────────────────
  const loadingScreen = document.getElementById('loading-screen');
  setTimeout(() => {
    loadingScreen?.classList.add('hidden');
    document.body.style.overflow = '';
  }, 1600);
  document.body.style.overflow = 'hidden';


  // ── Build DOM from Config ───────────────────────────────
  buildNav();
  buildHero();
  buildAbout();
  buildSkills();
  buildProjects();
  buildExperience();
  buildContact();
  buildFooter();
  buildFloatingSocial();
  buildStars();


  // ── Scroll Progress ─────────────────────────────────────
  const progressBar = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const pct = total > 0 ? (scrolled / total) * 100 : 0;
    if (progressBar) progressBar.style.width = pct + '%';
  }, { passive: true });


  // ── Navbar Scroll Effect ─────────────────────────────────
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar?.classList.toggle('scrolled', window.scrollY > 50);
    updateActiveNav();
  }, { passive: true });


  // ── Scroll To Top ────────────────────────────────────────
  const scrollTopBtn = document.getElementById('scroll-top');
  window.addEventListener('scroll', () => {
    scrollTopBtn?.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  scrollTopBtn?.addEventListener('click', () => {
    lenis.scrollTo(0);
  });


  // ── Dark / Light Mode ────────────────────────────────────
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  document.getElementById('btn-theme')?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateThemeIcon(next);
  });


  // ── Mobile Menu ──────────────────────────────────────────
  const hamburger = document.getElementById('btn-hamburger');
  const mobileMenu = document.getElementById('nav-mobile');

  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu?.classList.toggle('open');
    document.body.style.overflow = mobileMenu?.classList.contains('open') ? 'hidden' : '';
  });

  document.querySelectorAll('#nav-mobile .nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger?.classList.remove('active');
      mobileMenu?.classList.remove('open');
      document.body.style.overflow = '';
    });
  });


  // ── Reveal on Scroll ─────────────────────────────────────
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        revealObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
    revealObserver.observe(el);
  });


  // ── Typing Effect (Hero) ──────────────────────────────────
  const typingEl = document.getElementById('typing-text');
  if (typingEl) {
    const words = [
      'Flutter & Laravel Developer',
      'Mobile App Engineer',
      'Full Stack Developer',
      'AI API Integrator',
      'Software Engineer',
    ];
    let wi = 0, ci = 0, deleting = false;
    const type = () => {
      const word = words[wi];
      typingEl.textContent = deleting ? word.slice(0, --ci) : word.slice(0, ++ci);
      if (!deleting && ci === word.length) {
        setTimeout(() => { deleting = true; }, 2000);
      } else if (deleting && ci === 0) {
        deleting = false;
        wi = (wi + 1) % words.length;
      }
      setTimeout(type, deleting ? 60 : 100);
    };
    type();
  }


  // ── Project Filter ────────────────────────────────────────
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      document.querySelectorAll('.project-card').forEach(card => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.style.display = show ? '' : 'none';
        if (show) {
          card.style.animation = 'fadeInCard 0.4s ease forwards';
        }
      });
    });
  });


  // ── Button Ripple ─────────────────────────────────────────
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position:absolute; width:300px; height:300px; border-radius:50%;
        background:rgba(255,255,255,0.2); pointer-events:none;
        left:${e.clientX - rect.left - 150}px; top:${e.clientY - rect.top - 150}px;
        transform:scale(0); animation:rippleAnim 0.6s ease forwards;
      `;
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });


  // ── Image Lightbox ────────────────────────────────────────
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');

  document.querySelectorAll('[data-lightbox]').forEach(el => {
    el.addEventListener('click', () => {
      const src = el.dataset.lightbox;
      if (lightboxImg && src) {
        lightboxImg.src = src;
        lightbox?.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

  function closeLightbox() {
    lightbox?.classList.remove('open');
    document.body.style.overflow = '';
  }


  // ── Stat Counter Animation ────────────────────────────────
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const el = e.target;
        const target = parseFloat(el.dataset.target);
        const isFloat = target % 1 !== 0;
        let current = 0;
        const step = target / 60;
        const timer = setInterval(() => {
          current = Math.min(current + step, target);
          el.textContent = isFloat ? current.toFixed(2) : Math.floor(current);
          if (current >= target) clearInterval(timer);
        }, 16);
        statObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.stat-value[data-target]').forEach(el => {
    statObserver.observe(el);
  });


  // ── Smooth Scroll (anchor links) ──────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const targetId = a.getAttribute('href');
      if (targetId === '#') return;
      
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target);
      }
    });
  });

}); // end DOMContentLoaded


// ── Helper: Update Theme Icon ──────────────────────────────
function updateThemeIcon(theme) {
  const icon = document.querySelector('#btn-theme i');
  if (icon) {
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }
}


// ── Helper: Active Nav Indicator ──────────────────────────
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
}


// ── BUILD: Navigation ──────────────────────────────────────
function buildNav() {
  const logo = document.getElementById('nav-logo');
  if (logo) logo.textContent = CONFIG.nickname;

  const linksWrap = document.getElementById('nav-links');
  if (linksWrap) {
    CONFIG.navLinks.forEach(link => {
      const a = document.createElement('a');
      a.href = link.href;
      a.className = 'nav-link';
      a.textContent = link.label;
      linksWrap.appendChild(a);
    });
  }

  const mobileLinksWrap = document.getElementById('nav-mobile-links');
  if (mobileLinksWrap) {
    CONFIG.navLinks.forEach(link => {
      const a = document.createElement('a');
      a.href = link.href;
      a.className = 'nav-link';
      a.textContent = link.label;
      mobileLinksWrap.appendChild(a);
    });
  }

  const navCvBtn = document.getElementById('nav-cv-btn');
  if (navCvBtn && CONFIG.cvUrl) {
    navCvBtn.href = CONFIG.cvUrl;
  }
}


// ── BUILD: Hero ────────────────────────────────────────────
function buildHero() {
  const el = id => document.getElementById(id);

  if (el('hero-name'))    el('hero-name').textContent = CONFIG.name;
  if (el('hero-tagline')) el('hero-tagline').textContent = CONFIG.tagline;
  if (el('hero-desc'))    el('hero-desc').textContent = CONFIG.summary;

  // Photo
  const photoWrap = el('hero-photo');
  if (photoWrap) {
    if (CONFIG.photo) {
      const img = document.createElement('img');
      img.src = CONFIG.photo;
      img.alt = CONFIG.name;
      img.className = 'hero-photo-img';
      img.loading = 'lazy';
      img.onerror = () => {
        img.replaceWith(createPhotoFallback());
      };
      photoWrap.appendChild(img);
    } else {
      photoWrap.appendChild(createPhotoFallback());
    }
  }

  // CV Button
  const cvBtn = el('hero-cv-btn');
  if (cvBtn && CONFIG.cvUrl) cvBtn.href = CONFIG.cvUrl;
}

function createPhotoFallback() {
  const div = document.createElement('div');
  div.className = 'hero-photo-fallback';
  div.textContent = CONFIG.photoFallback;
  return div;
}


// ── BUILD: About ───────────────────────────────────────────
function buildAbout() {
  // Stats
  const statsWrap = document.getElementById('about-stats');
  if (statsWrap) {
    CONFIG.stats.forEach((s, i) => {
      const card = document.createElement('div');
      card.className = `stat-card glass-card reveal delay-${i + 1}`;
      card.innerHTML = `
        <div class="stat-value" data-target="${s.value}">${s.value}${s.suffix}</div>
        <div class="stat-label">${s.label}</div>
      `;
      statsWrap.appendChild(card);
    });
  }

  // Info Items
  const infoWrap = document.getElementById('about-info');
  const infoItems = [
    { icon: 'fas fa-university', label: 'Universitas', value: CONFIG.university },
    { icon: 'fas fa-book',       label: 'Jurusan',     value: CONFIG.major },
    { icon: 'fas fa-map-marker-alt', label: 'Domisili', value: CONFIG.location },
    { icon: 'fas fa-calendar',   label: 'Est. Lulus',  value: CONFIG.graduationYear },
  ];

  if (infoWrap) {
    infoItems.forEach((item, i) => {
      const el = document.createElement('div');
      el.className = `info-item glass-card reveal delay-${i + 1}`;
      el.innerHTML = `
        <div class="info-icon"><i class="${item.icon}"></i></div>
        <div>
          <div class="info-label">${item.label}</div>
          <div class="info-value">${item.value}</div>
        </div>
      `;
      infoWrap.appendChild(el);
    });
  }
}


// ── BUILD: Skills ──────────────────────────────────────────
function buildSkills() {
  const wrap = document.getElementById('skills-grid');
  if (!wrap) return;

  CONFIG.skillGroups.forEach((group, i) => {
    const card = document.createElement('div');
    card.className = `skill-card glass-card reveal delay-${(i % 3) + 1}`;
    card.innerHTML = `
      <div class="skill-card-header">
        <div class="skill-card-icon"><i class="${group.icon}"></i></div>
        <div class="skill-card-title">${group.category}</div>
      </div>
      <div class="skill-tags">
        ${group.skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}
      </div>
    `;
    wrap.appendChild(card);
  });
}


// ── BUILD: Projects ────────────────────────────────────────
function buildProjects() {
  const wrap = document.getElementById('projects-grid');
  if (!wrap) return;

  const icons = { web: '🌐', mobile: '📱', ai: '🤖' };

  CONFIG.projects.forEach((proj, i) => {
    const card = document.createElement('div');
    card.className = `project-card glass-card reveal delay-${(i % 3) + 1}`;
    card.dataset.category = proj.category;

    const imgContent = proj.image
      ? `<img src="${proj.image}" alt="${proj.title}" loading="lazy">`
      : `<div class="project-img-placeholder">${icons[proj.category] || '💻'}</div>`;

    const githubBtn = proj.github
      ? `<a href="${proj.github}" target="_blank" class="overlay-btn" title="GitHub"><i class="fab fa-github"></i></a>`
      : '';
    const demoBtn = proj.demo
      ? `<a href="${proj.demo}" target="_blank" class="overlay-btn" title="Live Demo"><i class="fas fa-external-link-alt"></i></a>`
      : '';
    const previewBtn = proj.image
      ? `<button class="overlay-btn" data-lightbox="${proj.image}" title="Preview"><i class="fas fa-expand"></i></button>`
      : '';

    card.innerHTML = `
      <div class="project-img-wrap">
        ${imgContent}
        <div class="project-overlay">
          ${githubBtn}${demoBtn}${previewBtn}
        </div>
        ${proj.featured ? '<span class="project-badge">Featured</span>' : ''}
      </div>
      <div class="project-body">
        <div class="project-category">${proj.category}</div>
        <h3 class="project-title">${proj.title}</h3>
        <p class="project-desc">${proj.description}</p>
        <div class="project-tech">
          ${proj.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
        </div>
      </div>
    `;
    wrap.appendChild(card);
  });
}


// ── BUILD: Experience ──────────────────────────────────────
function buildExperience() {
  const timeline = document.getElementById('timeline');
  if (timeline) {
    CONFIG.experiences.forEach((exp, i) => {
      const item = document.createElement('div');
      item.className = `timeline-item reveal delay-${i + 1}`;
      item.innerHTML = `
        <div class="timeline-icon"><i class="${exp.icon}"></i></div>
        <div class="timeline-content glass-card">
          <div class="timeline-year">${exp.year}</div>
          <h3 class="timeline-title">${exp.title}</h3>
          <p class="timeline-org">${exp.organization}</p>
          <p class="timeline-desc">${exp.description}</p>
        </div>
      `;
      timeline.appendChild(item);
    });
  }

  const targetsWrap = document.getElementById('targets-grid');
  if (targetsWrap) {
    CONFIG.internshipTargets.forEach((t, i) => {
      const span = document.createElement('span');
      span.className = `target-tag reveal delay-${i + 1}`;
      span.innerHTML = `<i class="fas fa-briefcase"></i> ${t}`;
      targetsWrap.appendChild(span);
    });
  }
}


// ── BUILD: Contact ─────────────────────────────────────────
function buildContact() {
  const contactWrap = document.getElementById('contact-info');
  if (contactWrap) {
    const items = [
      { icon: 'fas fa-envelope', label: 'Email', value: CONFIG.email, href: 'mailto:' + CONFIG.email },
      { icon: 'fas fa-phone',    label: 'Phone', value: CONFIG.phone, href: 'tel:' + CONFIG.phone },
      { icon: 'fas fa-map-marker-alt', label: 'Location', value: CONFIG.location, href: null },
    ];
    items.forEach(item => {
      const el = document.createElement('a');
      el.href = item.href || '#';
      el.className = 'contact-item glass-card reveal';
      el.style.textDecoration = 'none';
      el.innerHTML = `
        <div class="contact-icon"><i class="${item.icon}"></i></div>
        <div>
          <div class="contact-label">${item.label}</div>
          <div class="contact-value">${item.value}</div>
        </div>
      `;
      contactWrap.appendChild(el);
    });
  }

  const socialsWrap = document.getElementById('socials-grid');
  if (socialsWrap) {
    CONFIG.socials.forEach((s, i) => {
      const a = document.createElement('a');
      a.href = s.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.className = 'social-card glass-card reveal';
      a.style.setProperty('--social-color', s.color);
      a.innerHTML = `
        <i class="${s.icon}" style="color:${s.color}"></i>
        <div class="social-card-name">${s.name}</div>
      `;
      socialsWrap.appendChild(a);
    });
  }
}


// ── BUILD: Footer ──────────────────────────────────────────
function buildFooter() {
  const logo = document.getElementById('footer-logo');
  if (logo) logo.textContent = CONFIG.name;

  const copy = document.getElementById('footer-copy');
  const year = new Date().getFullYear();
  if (copy) copy.innerHTML = `© ${year} <span>${CONFIG.name}</span>. Crafted with love & code.`;
}


// ── BUILD: Floating Social ─────────────────────────────────
function buildFloatingSocial() {
  const wrap = document.getElementById('floating-social');
  if (!wrap) return;
  const show = ['GitHub', 'LinkedIn', 'Email'];
  CONFIG.socials.filter(s => show.includes(s.name)).forEach(s => {
    const a = document.createElement('a');
    a.href = s.url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.className = 'float-btn';
    a.title = s.name;
    a.innerHTML = `<i class="${s.icon}"></i>`;
    wrap.appendChild(a);
  });
}


// ── BUILD: Stars Background ────────────────────────────────
function buildStars() {
  const wrap = document.getElementById('stars-bg');
  if (!wrap) return;
  for (let i = 0; i < 80; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    const size = Math.random() * 2.5 + 0.5;
    star.style.cssText = `
      width:${size}px; height:${size}px;
      top:${Math.random() * 100}%;
      left:${Math.random() * 100}%;
      --dur:${Math.random() * 4 + 2}s;
      --delay:${Math.random() * 4}s;
      opacity:${Math.random() * 0.5};
    `;
    wrap.appendChild(star);
  }
}


// ── CSS: Ripple keyframe (injected) ───────────────────────
const style = document.createElement('style');
style.textContent = `
  @keyframes rippleAnim {
    from { transform: scale(0); opacity: 1; }
    to   { transform: scale(1); opacity: 0; }
  }
  @keyframes fadeInCard {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(style);
