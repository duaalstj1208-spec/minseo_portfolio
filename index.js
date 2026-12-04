// index.js
async function loadJsonData() {
  const band = document.querySelector('.work-band');
  const container = document.querySelector('.work-track');
  if (!band || !container) return;

  try {
    const response = await fetch('./data.json');
    const items = await response.json();

    container.innerHTML = items.map((item, index) => {
      const header = item.header || {};
      const title = header.title || item.title || '';
      const desc = header.tagline || item.description || '';
      const badge = header.meta?.tools || header.kicker || item.badge || '';
      const themeClass = item.theme || '';

      return `
        <article
          class="work-card"
          data-index="${index}"
          ${item.id ? `data-id="${item.id}"` : ''}
          data-title="${title}"
          data-desc="${desc}"
        >
          <div class="work-thumb ${themeClass}">
            <img src="${item.image}" alt="${title}" draggable="false" />
            ${badge ? `<div class="thumb-badge">${badge}</div>` : ''}
          </div>
        </article>
      `;
    }).join('');

    initWorkSlider(band, container);
    document.dispatchEvent(new CustomEvent('workCardsLoaded', { detail: items }));
  } catch (error) {
    console.error('데이터를 불러오는 중 오류 발생:', error);
    container.innerHTML = `<p style="color: #fff;">데이터를 불러오지 못했습니다.</p>`;
  }
}

function initWorkSlider(band, track) {
  let currentOffset = 0;
  let isDragging = false;
  let movedDistance = 0;
  let startX = 0;
  let dragStartOffset = 0;

  // 기존 버튼이 남아 있다면 제거
  band.querySelectorAll('.work-slider-btn').forEach((btn) => btn.remove());

function getMaxOffset() {
  const bandWidth = band.clientWidth;
  const trackWidth = track.scrollWidth;
  const trackStyle = getComputedStyle(track);
  const padRight = parseFloat(trackStyle.paddingRight) || 0;
  return Math.max(0, trackWidth + padRight - bandWidth);
}

  function setOffset(nextOffset, smooth = true) {
    const maxOffset = getMaxOffset();
    currentOffset = Math.max(0, Math.min(nextOffset, maxOffset));
    track.style.transition = smooth ? 'transform 0.35s ease' : 'none';
    track.style.transform = `translateX(${-currentOffset}px)`;
  }

  // 마우스 / 터치 드래그 슬라이드
  track.addEventListener('pointerdown', (e) => {
    if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
    isDragging = true;
    movedDistance = 0;
    startX = e.clientX;
    dragStartOffset = currentOffset;
    track.style.transition = 'none';
  });

  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const deltaX = e.clientX - startX;
    movedDistance = Math.abs(deltaX);
    setOffset(dragStartOffset - deltaX, false);
  });

  window.addEventListener('pointerup', () => {
    if (!isDragging) return;
    isDragging = false;
    track.style.transition = 'transform 0.35s ease';
    setOffset(currentOffset, true);

    if (movedDistance > 6) {
      const preventClick = (clickEvent) => {
        clickEvent.preventDefault();
        clickEvent.stopPropagation();
      };
      track.addEventListener('click', preventClick, { capture: true, once: true });
      setTimeout(() => {
        track.removeEventListener('click', preventClick, { capture: true });
      }, 0);
    }
  });

  window.addEventListener('resize', () => {
    setOffset(currentOffset, false);
  });
}

loadJsonData();