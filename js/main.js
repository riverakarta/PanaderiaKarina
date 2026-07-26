/**
 * LÓGICA PRINCIPAL DE LA APLICACIÓN
 * Panadería Artesanal "Masa & Origen"
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initMobileMenu();
  initScrollObserver();
  initFormValidation();
  initActiveNavLink();
});

/**
 * 1. CAMBIO DE MODO CLARO / OSCURO (CON PERSISTENCIA)
 */
function initThemeToggle() {
  const themeBtn = document.getElementById('theme-toggle-btn');
  const themeIcon = document.getElementById('theme-icon');
  if (!themeBtn) return;

  // Cargar preferencia guardada o verificar preferencia del sistema
  const savedTheme = localStorage.getItem('bakery_theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    document.documentElement.classList.add('dark-theme');
    if (themeIcon) themeIcon.textContent = '☀️';
    themeBtn.setAttribute('aria-label', 'Cambiar a modo claro');
  } else {
    document.documentElement.classList.remove('dark-theme');
    if (themeIcon) themeIcon.textContent = '🌙';
    themeBtn.setAttribute('aria-label', 'Cambiar a modo oscuro');
  }

  // Alternar tema al hacer clic
  themeBtn.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark-theme');
    const newTheme = isDark ? 'dark' : 'light';
    localStorage.setItem('bakery_theme', newTheme);

    if (themeIcon) {
      themeIcon.textContent = isDark ? '☀️' : '🌙';
    }
    themeBtn.setAttribute('aria-label', isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  });
}

/**
 * 2. MENÚ HAMBURGUESA RESPONSIVE PARA MÓVIL
 */
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');
  if (!menuBtn || !navLinks) return;

  menuBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    menuBtn.textContent = isOpen ? '✕' : '☰';
  });

  // Cerrar menú al hacer clic en cualquier enlace
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.textContent = '☰';
    });
  });
}

/**
 * 3. ANIMACIONES DISCRETAS AL HACER SCROLL (INTERSECTION OBSERVER)
 */
function initScrollObserver() {
  const reveals = document.querySelectorAll('.reveal:not(.active)');
  if (!reveals.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        obs.unobserve(entry.target); // Animación de entrada única
      }
    });
  }, observerOptions);

  reveals.forEach(el => observer.observe(el));
}

window.initScrollObserver = initScrollObserver;

/**
 * 4. VALIDACIÓN DE FORMULARIOS CON FEEDBACK VISIBLE Y ACCESIBLE
 */
function initFormValidation() {
  const contactForm = document.getElementById('contact-form');
  const newsletterForm = document.getElementById('newsletter-form');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      // Campo Nombre
      const nameInput = document.getElementById('contact-name');
      if (nameInput) {
        if (nameInput.value.trim().length < 2) {
          showError(nameInput, 'Por favor, ingresa tu nombre completo.');
          isValid = false;
        } else {
          clearError(nameInput);
        }
      }

      // Campo Email
      const emailInput = document.getElementById('contact-email');
      if (emailInput) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value.trim())) {
          showError(emailInput, 'Ingresa un correo electrónico válido.');
          isValid = false;
        } else {
          clearError(emailInput);
        }
      }

      // Campo Mensaje
      const messageInput = document.getElementById('contact-message');
      if (messageInput) {
        if (messageInput.value.trim().length < 10) {
          showError(messageInput, 'El mensaje debe tener al menos 10 caracteres.');
          isValid = false;
        } else {
          clearError(messageInput);
        }
      }

      if (isValid) {
        const alertSuccess = document.getElementById('form-success-alert');
        if (alertSuccess) {
          alertSuccess.style.display = 'block';
        }
        contactForm.reset();
        setTimeout(() => {
          if (alertSuccess) alertSuccess.style.display = 'none';
        }, 5000);
      }
    });
  }

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('input[type="email"]');
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailInput || !emailRegex.test(emailInput.value.trim())) {
        alert('Por favor, ingresa un correo electrónico válido.');
        return;
      }

      alert('✨ ¡Gracias por suscribirte a nuestro boletín de pan recién horneado!');
      newsletterForm.reset();
    });
  }
}

function showError(inputElement, message) {
  inputElement.classList.add('is-invalid');
  const errorElement = inputElement.parentElement.querySelector('.form-error-msg');
  if (errorElement) {
    errorElement.textContent = message;
  }
}

function clearError(inputElement) {
  inputElement.classList.remove('is-invalid');
}

/**
 * 5. RESALTADO ACTIVO DE ENLACES SEGÚN LA PÁGINA ACTUAL
 */
function initActiveNavLink() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const linkHref = link.getAttribute('href');
    if (linkHref === currentPath || (currentPath === '' && linkHref === 'index.html')) {
      link.classList.add('active');
    }
  });
}
