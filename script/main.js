/* =============================================================
   main.js — Interatividade da landing page
   Módulos:
     1. Cursor personalizado
     2. Header ao scroll
     3. Hambúrguer / Menu mobile
     4. Scroll reveal (IntersectionObserver)
     5. Skill bars animadas
     6. Nav link ativo por seção
     7. Formulário de contato (feedback)
     8. Back to top
   ============================================================= */

'use strict';

/* ===================== 1. CURSOR PERSONALIZADO ===================== */
function initCursor() {
  const dot = document.getElementById('cursorDot');
  if (!dot) return;

  document.addEventListener('mousemove', (e) => {
    dot.style.left = e.clientX + 'px';
    dot.style.top  = e.clientY + 'px';
  });
}

/* ===================== 2. HEADER AO SCROLL ===================== */
function initHeader() {
  const header  = document.getElementById('header');
  const backTop = document.getElementById('backTop');
  if (!header) return;

  function handleScroll() {
    const scrolled = window.scrollY > 30;
    header.classList.toggle('scrolled', scrolled);

    if (backTop) {
      backTop.classList.toggle('visible', window.scrollY > 400);
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // estado inicial
}

/* ===================== 3. HAMBÚRGUER / MENU MOBILE ===================== */
function initMobileMenu() {
  const btn  = document.getElementById('hamburgerBtn');
  const menu = document.getElementById('mobileMenu');
  if (!btn || !menu) return;

  function openMenu() {
    btn.classList.add('open');
    menu.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    btn.classList.remove('open');
    menu.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  btn.addEventListener('click', () => {
    const isOpen = btn.classList.contains('open');
    isOpen ? closeMenu() : openMenu();
  });

  // Fechar ao clicar em qualquer link do menu mobile
  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  // Fechar com Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && btn.classList.contains('open')) {
      closeMenu();
    }
  });

  // Expõe closeMenu globalmente (para onclick inline, caso necessário)
  window.closeMobileMenu = closeMenu;
}

/* ===================== 4. SCROLL REVEAL ===================== */
function initScrollReveal() {
  const selector = '.reveal, .reveal-left, .reveal-right, .reveal-scale';
  const elements = document.querySelectorAll(selector);
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // anima apenas uma vez
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ===================== 5. SKILL BARS ANIMADAS ===================== */
function initSkillBars() {
  const cards = document.querySelectorAll('.skill-card');
  if (!cards.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const fill = entry.target.querySelector('.skill-bar-fill');
        if (fill) {
          // O valor de largura vem do atributo data-width no HTML
          const width = fill.dataset.width || '0.8';
          fill.style.transform = `scaleX(${width})`;
        }

        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.3 }
  );

  cards.forEach((card) => observer.observe(card));
}

/* ===================== 6. NAV LINK ATIVO POR SEÇÃO ===================== */
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            const isActive = link.getAttribute('href') === '#' + entry.target.id;
            link.classList.toggle('active', isActive);
          });
        }
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ===================== 7. FORMULÁRIO DE CONTATO ===================== */
function initContactForm() {
  const form  = document.getElementById('contactForm');
  const toast = document.getElementById('toast');
  if (!form || !toast) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Validação simples dos campos obrigatórios
    const name    = form.querySelector('#name');
    const email   = form.querySelector('#email');
    const message = form.querySelector('#message');

    if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
      showToast('⚠️ Preencha todos os campos obrigatórios.', 'error');
      return;
    }

    // Simula envio (trocar por fetch/API real em produção)
    showToast('✅ Mensagem enviada com sucesso!', 'success');
    form.reset();
  });

  function showToast(msg, type) {
    toast.textContent = msg;
    toast.classList.add('show');
    if (type === 'error') {
      toast.style.borderColor = '#e05a5a';
    } else {
      toast.style.borderColor = 'var(--accent)';
    }
    setTimeout(() => toast.classList.remove('show'), 3500);
  }
}

/* ===================== 8. BACK TO TOP ===================== */
function initBackToTop() {
  const btn = document.getElementById('backTop');
  if (!btn) return;

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ===================== INIT ===================== */
document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initHeader();
  initMobileMenu();
  initScrollReveal();
  initSkillBars();
  initActiveNav();
  initContactForm();
  initBackToTop();
});
