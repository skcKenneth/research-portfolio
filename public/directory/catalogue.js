// Filters use a single set of keys for both languages. Old, translated links remain valid.
for (const catalogue of document.querySelectorAll('[data-catalog-kind="project"]')) {
  const form = catalogue.querySelector('[data-catalog-filters]');
  const selects = Array.from(form.querySelectorAll('select'));
  const cards = Array.from(catalogue.querySelectorAll('[data-project-card]'));
  const count = catalogue.querySelector('[data-catalog-count]');
  const empty = catalogue.querySelector('[data-catalog-empty]');
  const switcher = document.querySelector('[data-language-switch]');
  const zh = catalogue.dataset.locale === 'zh-Hant';
  const aliases = JSON.parse(catalogue.dataset.filterAliases || '{}');
  if (switcher) switcher.dataset.catalogLanguageManaged = 'true';
  // Keep the native selects, their translated labels and stable submitted keys.
  // A separate, unnamed field only narrows the option list.
  const clearQueries = [];
  for (const select of selects.filter(s => s.name === 'topic' || s.name === 'method')) {
    const label = select.closest('label');
    const title = label.firstChild.textContent.trim();
    const options = Array.from(select.options).slice(1);
    const needle = document.createElement('input');
    const status = document.createElement('small');
    const box = document.createElement('div');
    box.className = 'project-lookup';
    needle.type = 'search';
    needle.autocomplete = 'off';
    needle.placeholder = zh ? '搜尋' + title : 'Find a ' + title.toLowerCase();
    needle.setAttribute('aria-label', needle.placeholder);
    status.setAttribute('role', 'status');
    status.id = 'lookup-' + select.name;
    needle.setAttribute('aria-describedby', status.id);
    label.before(box);
    box.append(label, needle, status);
    const norm = value => value.normalize('NFKC').toLowerCase().trim();
    function narrow() {
      const words = norm(needle.value).split(/\s+/);
      const matches = options.filter(option => {
        const text = norm(option.label + ' ' + option.value);
        option.hidden = !words.every(word => text.includes(word));
        return !option.hidden;
      });
      const n = matches.length;
      status.hidden = !needle.value.trim();
      status.textContent = !n ? (zh ? '沒有相符選項' : 'No matching options') :
        n === 1 ? (zh ? '按 Enter 選擇' : 'Enter to select') + ' · ' + matches[0].label :
        zh ? n + ' 項符合，按 ↓ 選擇' : n + ' matches · ↓ to choose';
      return matches;
    }
    function clear() { needle.value = ''; narrow(); }
    needle.addEventListener('input', narrow);
    needle.addEventListener('keydown', event => {
      if (event.isComposing) return;
      if (event.key === 'Escape') { event.preventDefault(); clear(); }
      if (event.key === 'ArrowDown') { event.preventDefault(); select.focus(); }
      if (event.key === 'Enter') {
        event.preventDefault();
        const opts = narrow();
        if (opts.length === 1) {
          select.value = opts[0].value;
          clear();
          apply(true);
          select.focus();
        } else if (opts.length) select.focus();
      }
    });
    select.addEventListener('change', clear);
    clearQueries.push(clear);
    clear();
  }

  function apply(push = false) {
    const { topic, method, status, availability } = Object.fromEntries(new FormData(form));
    let matches = 0;
    for (const card of cards) {
      const record = card.dataset;
      const visible = (!topic || record.topic.split('|').includes(topic)) &&
        (!method || record.method.split('|').includes(method)) &&
        (!status || record.status === status) &&
        (!availability || record[availability] === 'true');
      card.hidden = !visible;
      if (visible) matches++;
    }
    count.textContent = zh ? `顯示 ${matches} / ${cards.length} 個專案` :
      `Showing ${matches} of ${cards.length} projects.`;
    empty.hidden = matches > 0;
    const target = new URL(location.href);
    const alternate = switcher ? new URL(switcher.href) : null;
    for (const { name, value } of selects) {
      for (const url of [target, alternate]) {
        if (!url) continue;
        if (value) url.searchParams.set(name, value);
        else url.searchParams.delete(name);
      }
    }
    if (alternate) {
      alternate.hash = target.hash;
      switcher.href = alternate.href;
    }
    if (push && location.href !== target.href) history.pushState(null, '', target);
  }
  function restore() {
    clearQueries.forEach(clear => clear());
    const params = new URLSearchParams(location.search);
    for (const field of selects) {
      const key = params.get(field.name) || '';
      const options = Array.from(field.options);
      field.value = options.find(o => o.value === key)?.value ??
        aliases[field.name]?.[key] ?? options.find(o => o.text === key)?.value ?? '';
      if (field.selectedIndex < 0) field.selectedIndex = 0;
    }
    apply();
  }
  form.addEventListener('change', e => { if (e.target.matches('select')) apply(true); });
  form.addEventListener('submit', e => { e.preventDefault(); apply(true); });
  form.addEventListener('reset', e => {
    e.preventDefault();
    clearQueries.forEach(clear => clear());
    selects.forEach(s => { s.value = ''; });
    apply(true);
    selects[0].focus();
  });
  window.addEventListener('popstate', restore);
  window.addEventListener('pageshow', e => { if (e.persisted) restore(); });
  restore();
}
