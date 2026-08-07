/* ==========================================================================
   AGRI-TOGO - Main JavaScript Script (Vanilla JS + Lucide Icons)
   Interactive Navigation, Dark Mode, Product Filtering, Form Validation & Scroll Animations
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Init Lucide Icons if loaded
  initLucideIcons();

  // Init all main modules
  initThemeToggle();
  initMobileMenu();
  initActiveNavLink();
  initProductFilters();
  initContactFormValidation();
  initScrollReveal();
});

/* --------------------------------------------------------------------------
   0. LUCIDE ICONS INITIALIZATION
   -------------------------------------------------------------------------- */
function initLucideIcons() {
  if (typeof lucide !== 'undefined' && lucide.createIcons) {
    lucide.createIcons();
  }
}

/* --------------------------------------------------------------------------
   1. MODE SOMBRE / MODE CLAIR TOGGLE WITH LOCALSTORAGE
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  if (!themeToggleBtn) return;

  const currentTheme = localStorage.getItem('theme') || 'light';
  if (currentTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeToggleBtn.innerHTML = '<i data-lucide="sun"></i>';
    themeToggleBtn.setAttribute('title', 'Passer au mode clair');
  } else {
    document.documentElement.setAttribute('data-theme', 'light');
    themeToggleBtn.innerHTML = '<i data-lucide="moon"></i>';
    themeToggleBtn.setAttribute('title', 'Passer au mode sombre');
  }

  initLucideIcons();

  themeToggleBtn.addEventListener('click', () => {
    let theme = document.documentElement.getAttribute('data-theme');
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
      themeToggleBtn.innerHTML = '<i data-lucide="moon"></i>';
      themeToggleBtn.setAttribute('title', 'Passer au mode sombre');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
      themeToggleBtn.innerHTML = '<i data-lucide="sun"></i>';
      themeToggleBtn.setAttribute('title', 'Passer au mode clair');
    }
    initLucideIcons();
  });
}

/* --------------------------------------------------------------------------
   2. MOBILE NAVIGATION MENU (HAMBURGER)
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const navMenu = document.getElementById('nav-menu');

  if (!hamburgerBtn || !navMenu) return;

  hamburgerBtn.addEventListener('click', () => {
    hamburgerBtn.classList.toggle('active');
    navMenu.classList.toggle('active');
    const isExpanded = hamburgerBtn.classList.contains('active');
    hamburgerBtn.setAttribute('aria-expanded', isExpanded);

    if (isExpanded) {
      hamburgerBtn.innerHTML = '<i data-lucide="x"></i>';
    } else {
      hamburgerBtn.innerHTML = '<i data-lucide="menu"></i>';
    }
    initLucideIcons();
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!hamburgerBtn.contains(e.target) && !navMenu.contains(e.target)) {
      if (hamburgerBtn.classList.contains('active')) {
        hamburgerBtn.classList.remove('active');
        navMenu.classList.remove('active');
        hamburgerBtn.innerHTML = '<i data-lucide="menu"></i>';
        initLucideIcons();
      }
    }
  });
}

/* --------------------------------------------------------------------------
   3. HIGHLIGHT ACTIVE NAV LINK
   -------------------------------------------------------------------------- */
function initActiveNavLink() {
  const navLinks = document.querySelectorAll('.nav-link');
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';

  navLinks.forEach(link => {
    const linkPath = link.getAttribute('href').split('/').pop();
    if (linkPath === currentPath || (currentPath === '' && linkPath === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/* --------------------------------------------------------------------------
   4. PRODUCT DYNAMIC FILTERING (NOS PRODUITS)
   -------------------------------------------------------------------------- */
function initProductFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');

  if (filterBtns.length === 0 || productCards.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      productCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.5s ease forward';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   5. CONTACT FORM VALIDATION
   -------------------------------------------------------------------------- */
function initContactFormValidation() {
  const contactForm = document.getElementById('contact-form');
  const successAlert = document.getElementById('form-success-alert');

  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;

    // Form fields
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');

    // Reset previous error states
    clearFormErrors();

    // Validate Name
    if (!nameInput.value.trim()) {
      showError(nameInput, 'Le nom est obligatoire.');
      isValid = false;
    }

    // Validate Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim()) {
      showError(emailInput, 'L\'adresse email est obligatoire.');
      isValid = false;
    } else if (!emailRegex.test(emailInput.value.trim())) {
      showError(emailInput, 'Veuillez saisir une adresse email valide.');
      isValid = false;
    }

    // Validate Subject
    if (!subjectInput.value.trim()) {
      showError(subjectInput, 'Le sujet est obligatoire.');
      isValid = false;
    }

    // Validate Message
    if (!messageInput.value.trim()) {
      showError(messageInput, 'Le message ne peut pas être vide.');
      isValid = false;
    } else if (messageInput.value.trim().length < 10) {
      showError(messageInput, 'Le message doit contenir au moins 10 caractères.');
      isValid = false;
    }

    // If form is valid
    if (isValid) {
      if (successAlert) {
        successAlert.style.display = 'flex';
        successAlert.innerHTML = `<i data-lucide="check-circle"></i> <span>Merci <strong>${nameInput.value.trim()}</strong>, votre message a été envoyé avec succès à la coopérative ! Nous vous répondrons sous 24h.</span>`;
        initLucideIcons();
      }
      contactForm.reset();

      // Auto hide success alert after 6s
      setTimeout(() => {
        if (successAlert) successAlert.style.display = 'none';
      }, 6000);
    }
  });

  function showError(inputElement, message) {
    const parent = inputElement.parentElement;
    parent.classList.add('error');
    const errorDisplay = parent.querySelector('.error-msg');
    if (errorDisplay) {
      errorDisplay.textContent = message;
    }
  }

  function clearFormErrors() {
    const formGroups = contactForm.querySelectorAll('.form-group');
    formGroups.forEach(group => group.classList.remove('error'));
    if (successAlert) successAlert.style.display = 'none';
  }
}

/* --------------------------------------------------------------------------
   6. SCROLL REVEAL ANIMATIONS
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');

  if (revealElements.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, {
    threshold: 0.15
  });

  revealElements.forEach(el => observer.observe(el));
}
