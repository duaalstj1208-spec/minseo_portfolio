const projectList = document.querySelector('.project');

async function loadProjects() {
  try {
    const response = await fetch('data.json');
    const projects = await response.json();

    projectList.innerHTML = projects
      .map(
        (item) => `
          
            <div>
                <img src="${item.image}" alt="">
                ${item.title}
                ${item.id}
            </div>
        `
      )
      .join('');
  } catch (error) {
    console.error('JSON 불러오기 실패:', error);
    projectList.textContent = '작품 목록을 불러오지 못했습니다.';
  }
}

loadProjects();
