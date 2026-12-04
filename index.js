// index.js
async function loadJsonData() {
    const container = document.querySelector('.work-track');

    try {
    const response = await fetch('./data.json');
    const items = await response.json();

    container.innerHTML = items.map(item => `
         <article class="work-card" data-title="캐릭터 숏폼 콘텐츠" data-desc="3D 캐릭터와 UI 요소를 결합하여 친근한 스토리를 전달하는 콘텐츠입니다.">
          <div class="work-thumb thumb-3">
            <img src="${item.image}">
          </div>
        </article>
    `).join('');

    } catch (error) {
    console.error('데이터를 불러오는 중 오류 발생:', error);
    container.innerHTML = `<p style="color: red;">데이터를 불러오지 못했습니다.</p>`;
    }
}

loadJsonData();