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
  form.addEventListener('change', () => apply(true));
  form.addEventListener('submit', e => { e.preventDefault(); apply(true); });
  form.addEventListener('reset', e => {
    e.preventDefault();
    selects.forEach(s => { s.value = ''; });
    apply(true);
    selects[0].focus();
  });
  window.addEventListener('popstate', restore);
  window.addEventListener('pageshow', e => { if (e.persisted) restore(); });
  restore();
}
