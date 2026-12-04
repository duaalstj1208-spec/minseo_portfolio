setTimeout(() => {
  
  // Mobile Menu Toggle
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  
  menuToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
  });
  
  // Active Nav Link on Scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  
  window.addEventListener('scroll', () => {
    let current = 'home';
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
  
    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
  
  // Work Card Modal
  const workCards = document.querySelectorAll('.work-card');
  const workModal = document.getElementById('workModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalClose = document.getElementById('modalClose');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  
  workCards.forEach((card) => {
    card.addEventListener('click', () => {
      modalTitle.textContent = card.dataset.title;
      modalDesc.textContent = card.dataset.desc;
      workModal.classList.add('open');
      workModal.setAttribute('aria-hidden', 'false');
    });
  });
  
  function closeModal() {
    workModal.classList.remove('open');
    workModal.setAttribute('aria-hidden', 'true');
  }
  
  modalClose.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', closeModal);
  
  // Focus Form Button
  const focusFormBtn = document.getElementById('focusFormBtn');
  const nameInput = document.getElementById('nameInput');
  
  focusFormBtn.addEventListener('click', () => {
    nameInput.focus();
  });
  
  // Contact Form Submit
  const contactForm = document.getElementById('contactForm');
  const toast = document.getElementById('toast');
  
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    toast.classList.add('show');
    contactForm.reset();
  
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  });
}, 500);

