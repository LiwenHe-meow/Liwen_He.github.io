(() => {
  const buttons = [...document.querySelectorAll('[data-interest]')];
  const projects = [...document.querySelectorAll('.project[data-areas]')];
  const status = document.getElementById('interest-status');
  const clear = document.getElementById('clear-interests');
  if (!status || !clear) return;
  const selected = new Set();

  function render() {
    let count = 0;
    buttons.forEach(button => {
      button.setAttribute('aria-pressed', String(selected.has(button.dataset.interest)));
    });
    projects.forEach(project => {
      const related = project.dataset.areas.split(/\s+/).some(area => selected.has(area));
      project.classList.toggle('is-highlighted', related);
      if (related) count += 1;
    });
    const chinese = document.documentElement.lang === 'zh-CN';
    status.textContent = selected.size
      ? (chinese ? `已高亮 ${count} / ${projects.length} 个项目 · 列表完整保留` : `${count} of ${projects.length} projects highlighted · all projects remain visible`)
      : (chinese ? '点击方向，高亮相关项目 · 可多选' : 'Select one or more areas to highlight related projects');
    clear.hidden = selected.size === 0;
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    const area = button.dataset.interest;
    if (selected.has(area)) selected.delete(area);
    else selected.add(area);
    render();
  }));
  clear.addEventListener('click', () => {
    selected.clear();
    // Move focus before hiding the focused clear button.
    buttons[0]?.focus({preventScroll: true});
    render();
  });
  document.addEventListener('languagechange', render);
  render();
})();
