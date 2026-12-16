(() => {
  const buttons = [...document.querySelectorAll('[data-interest]')];
  const list = document.getElementById('project-list');
  const projects = [...document.querySelectorAll('.project[data-areas]')];
  const status = document.getElementById('interest-status');
  const clear = document.getElementById('clear-interests');
  const toolbar = document.querySelector('.research-interests');
  const anchor = document.querySelector('.interest-anchor');
  const research = document.getElementById('research');
  if (!list || !status || !clear || !toolbar) return;
  const selected = new Set();

  function render() {
    buttons.forEach(button => {
      button.setAttribute('aria-pressed', String(selected.has(button.dataset.interest)));
    });
    const related = [], remaining = [];
    projects.forEach(project => {
      const matches = project.dataset.areas.split(/\s+/).some(area => selected.has(area));
      project.classList.toggle('is-highlighted', matches);
      (matches ? related : remaining).push(project);
    });
    // Keep original publication order within each group and restore it on clear.
    const ordered = [...related, ...remaining];
    if (ordered.some((project, index) => list.children[index] !== project)) {
      list.replaceChildren(...ordered);
    }
    const chinese = document.documentElement.lang === 'zh-CN';
    status.textContent = selected.size
      ? (chinese ? `${related.length} / ${projects.length} 个项目已高亮并置顶` : `${related.length} of ${projects.length} projects highlighted and shown first`)
      : (chinese ? '点击方向，相关项目高亮并置顶 · 可多选' : 'Select areas to highlight and bring related projects to the top');
    clear.hidden = selected.size === 0;
  }
  function showResults() {
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    research.scrollIntoView({block: 'start', behavior});
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    const area = button.dataset.interest;
    if (selected.has(area)) selected.delete(area);
    else selected.add(area);
    render();
    showResults();
  }));
  clear.addEventListener('click', () => {
    selected.clear();
    buttons[0]?.focus({preventScroll: true});
    render();
    showResults();
  });
  document.addEventListener('languagechange', render);
  if ('ResizeObserver' in window) {
    new ResizeObserver(() => {
      document.documentElement.style.setProperty('--toolbar-height', `${toolbar.offsetHeight}px`);
    }).observe(toolbar);
  }
  if (anchor && 'IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      toolbar.classList.toggle('is-stuck', entry.boundingClientRect.top < 0 && !entry.isIntersecting);
    }).observe(anchor);
  }
  render();
})();
