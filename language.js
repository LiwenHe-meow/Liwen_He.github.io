(() => {
  const button = document.getElementById('language-toggle');
  const saved = (() => { try { return localStorage.getItem('academic-language'); } catch { return null; } })();
  const requested = new URLSearchParams(location.search).get('lang');
  let language = (requested || saved) === 'zh' ? 'zh' : 'en';
  function apply() {
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-en]').forEach(el => { el.textContent = el.dataset[language]; });
    button.textContent = language === 'zh' ? 'EN' : '中文';
    button.setAttribute('aria-label', language === 'zh' ? 'Switch to English' : '切换为中文');
    document.title = language === 'zh' ? '何丽雯 | 研究与发表' : 'Liwen He | Research';
    try { localStorage.setItem('academic-language', language); } catch {}
    document.dispatchEvent(new Event('languagechange'));
  }
  button.addEventListener('click', () => { language = language === 'en' ? 'zh' : 'en'; apply(); });
  apply();
})();
