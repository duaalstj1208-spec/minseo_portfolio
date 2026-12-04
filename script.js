document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      nav.classList.toggle('open');
    });
  }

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
  const workModal = document.getElementById('workModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalContent = workModal ? workModal.querySelector('.modal-content.popup-detail') || workModal.querySelector('.modal-content') : null;

  let worksData = [];

  fetch('./data.json')
    .then((res) => res.json())
    .then((data) => {
      worksData = Array.isArray(data) ? data : [];
    })
    .catch((err) => {
      console.error('data.json 불러오기 실패:', err);
    });

  document.addEventListener('workCardsLoaded', (e) => {
    if (Array.isArray(e.detail) && e.detail.length) {
      worksData = e.detail;
    }
  });

  function renderPopupDetailHTML(item) {
    const header = item.header || {};
    const meta = header.meta || {};
    const bgObj = item.backgroundAndObjective || {};
    const backgroundList = Array.isArray(bgObj.background) ? bgObj.background : [];
    const objectiveList = Array.isArray(bgObj.objective) ? bgObj.objective : [];
    const conceptList = Array.isArray(item.conceptAndMessage) ? item.conceptAndMessage : [];
    const typo = item.fontAndTypography || {};
    const fonts = Array.isArray(typo.fonts) ? typo.fonts : [];
    const techniques = Array.isArray(typo.techniques) ? typo.techniques : [];
    const colors = Array.isArray(item.colorSystem) ? item.colorSystem : [];
    const graphics = Array.isArray(item.graphicStyle) ? item.graphicStyle : [];

    const mediaHTML = item.video
      ? `
        <iframe width="100%" height="100%" src="${item.video}" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      `
      : item.image
        ? `<img id="modalImage" width="100%" height="100%" src="${item.image}" alt="${header.title || ''}" />`
        : '';

    const fontsHTML = fonts
      .map(
        (f) => `
          <div>
            <h5>${f.role || ''}</h5>
            ${f.name ? `<p><strong>${f.name}</strong>${f.summary ? ` ${f.summary}` : ''}</p>` : ''}
            ${f.description ? `<p class="sub-note">${f.description}</p>` : ''}
          </div>
        `
      )
      .join('');

    const techniquesHTML = techniques
      .map(
        (t) => `
          <div>
            <h5>${t.title || ''}</h5>
            <p class="sub-note">${t.description || ''}</p>
          </div>
        `
      )
      .join('');

    const colorsHTML = colors
      .map(
        (c) => `
          <li>
            <span class="color-name">${c.name || ''}</span>
            <span class="color-swatch" style="background:${c.hex || '#cccccc'};"></span>
            <span class="color-hex">${c.hex || ''}</span>
          </li>
        `
      )
      .join('');

    const graphicsHTML = graphics
      .map(
        (g) => `
          <li><strong>${g.category || ''}:</strong> ${g.description || ''}</li>
        `
      )
      .join('');

    return `
      <button class="modal-close" id="modalClose" aria-label="닫기">&times;</button>

      <!-- 1. 상단 영상/비주얼 중심 영역 -->
      <div class="popup-video-stage">
        <div class="video-frame">
          ${mediaHTML}
          ${header.visualOverlay ? `<div class="video-overlay-tag">${header.visualOverlay}</div>` : ''}
        </div>

        <div class="popup-video-header">
          <div class="popup-title-group">
            ${header.kicker ? `<span class="popup-kicker">${header.kicker}</span>` : ''}
            <h3 id="modalTitle">${header.title || ''}</h3>
            ${header.tagline ? `<p id="modalDesc" class="popup-tagline">${header.tagline}</p>` : ''}
          </div>

          <dl class="popup-meta-inline">
            ${meta.project ? `<div><dt>PROJECT</dt><dd>${meta.project}</dd></div>` : ''}
            ${meta.tools ? `<div><dt>TOOLS</dt><dd>${meta.tools}</dd></div>` : ''}
            ${meta.period ? `<div><dt>PERIOD</dt><dd>${meta.period}</dd></div>` : ''}
          </dl>
        </div>
      </div>

      <!-- BACKGROUND & OBJECTIVE -->
      <section class="popup-section">
        <h4 class="popup-heading">BACKGROUND &amp;<br />OBJECTIVE</h4>
        <div class="popup-body-stack">
          <div class="popup-block">
            <h5>BACKGROUND</h5>
            <ul>${backgroundList.map((txt) => `<li>${txt}</li>`).join('')}</ul>
          </div>
          <div class="popup-block">
            <h5>OBJECTIVE</h5>
            <ul>${objectiveList.map((txt) => `<li>${txt}</li>`).join('')}</ul>
          </div>
        </div>
      </section>

      <!-- Concept & Message -->
      <section class="popup-section">
        <h4 class="popup-heading">Concept &amp;<br />Message</h4>
        <div class="popup-body-stack">
          ${conceptList.map((txt) => `<p>${txt}</p>`).join('')}
        </div>
      </section>

      <!-- Font & Typography -->
      <section class="popup-section">
        <h4 class="popup-heading">Font &amp;<br />Typography</h4>
        <div class="popup-body-stack">
          ${fontsHTML ? `<div class="popup-two-col">${fontsHTML}</div>` : ''}
          ${techniquesHTML ? `<div class="popup-two-col">${techniquesHTML}</div>` : ''}
        </div>
      </section>

      <!-- 하단 블루 밴드: Color System & Graphic Style -->
      <section class="popup-bottom-band">
        <div class="popup-color-col">
          <h4>Color System</h4>
          <ul class="color-list">${colorsHTML}</ul>
        </div>

        <div class="popup-graphic-col">
          <h4>Graphic Style</h4>
          <ul class="graphic-list">${graphicsHTML}</ul>
        </div>
      </section>
    `;
  }

  function openModal(item) {
    if (!workModal || !modalContent || !item) return;

    modalContent.innerHTML = renderPopupDetailHTML(item);
    modalContent.scrollTop = 0;

    const closeBtn = document.getElementById('modalClose');
    if (closeBtn) {
      closeBtn.addEventListener('click', closeModal);
    }

    workModal.classList.add('open');
    workModal.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    if (!workModal) return;

    const videoEl = document.getElementById('modalVideo');
    if (videoEl) {
      videoEl.pause();
    }

    workModal.classList.remove('open');
    workModal.setAttribute('aria-hidden', 'true');
  }

  document.addEventListener('click', (e) => {
    const card = e.target.closest('.work-card');
    if (!card) return;

    const idx = Number(card.dataset.index);
    const targetItem = worksData[idx];
    if (targetItem) {
      openModal(targetItem);
    }
  });

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', closeModal);
  }

  // Focus Form Button
  const focusFormBtn = document.getElementById('focusFormBtn');
  const nameInput = document.getElementById('nameInput');

  if (focusFormBtn && nameInput) {
    focusFormBtn.addEventListener('click', () => {
      nameInput.focus();
    });
  }

  // Contact Form Submit
  const contactForm = document.getElementById('contactForm');
  const toast = document.getElementById('toast');

  if (contactForm && toast) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      toast.classList.add('show');
      contactForm.reset();

      setTimeout(() => {
        toast.classList.remove('show');
      }, 3000);
    });
  }
});