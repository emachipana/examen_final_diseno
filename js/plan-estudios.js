document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('courseSearchInput');
  const clearBtn = document.getElementById('courseSearchClear');
  const resultStatus = document.getElementById('courseFilterStatus');
  const courseItems = document.querySelectorAll('.curriculum-course-item');
  const tabTriggers = document.querySelectorAll('#curriculumTabs button[data-bs-toggle="tab"]');

  if (!searchInput || courseItems.length === 0) return;

  const filterCourses = () => {
    const query = searchInput.value.trim().toLowerCase();
    const activePane = document.querySelector('#curriculumTabContent .tab-pane.active');
    if (!activePane) return;

    const activeItems = activePane.querySelectorAll('.curriculum-course-item');
    let visibleCount = 0;

    activeItems.forEach((item) => {
      const title = (item.dataset.courseTitle || '').toLowerCase();
      const area = (item.dataset.courseArea || '').toLowerCase();
      const matches = !query || title.includes(query) || area.includes(query);

      item.classList.toggle('d-none', !matches);
      if (matches) visibleCount += 1;
    });

    if (clearBtn) {
      clearBtn.classList.toggle('d-none', query.length === 0);
    }

    if (resultStatus) {
      if (!query) {
        resultStatus.textContent = `Mostrando las ${activeItems.length} asignaturas de esta etapa.`;
      } else if (visibleCount === 0) {
        resultStatus.textContent = `No se encontraron asignaturas para "${searchInput.value.trim()}" en esta etapa.`;
      } else {
        resultStatus.textContent = `Se encontraron ${visibleCount} de ${activeItems.length} asignaturas para "${searchInput.value.trim()}".`;
      }
    }
  };

  searchInput.addEventListener('input', filterCourses);

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      filterCourses();
      searchInput.focus();
    });
  }

  tabTriggers.forEach((tabBtn) => {
    tabBtn.addEventListener('shown.bs.tab', filterCourses);
  });

  filterCourses();
});
