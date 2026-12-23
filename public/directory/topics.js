// Both publishers derive this small public file from their bilingual listings.
// Static links stay usable if either count file is missing or out of date.
const nodes = [...document.querySelectorAll('[data-topic-total], [data-topic-choices]')];
const zh = document.documentElement.lang.startsWith('zh');
const sites = ['research-blog', 'educational-blog'];
const labels = zh ? ['研究網誌', '教育網誌'] : ['Research Blog', 'Educational Blog'];
const prefix = zh ? '/zh/' : '/';
const original = nodes.map(el => el.cloneNode(true));
let updateId = 0;

async function fetchTopics(site, signal) {
  const res = await fetch('/' + site + '/directory/topics.json', {
    signal, cache: 'no-cache', credentials: 'omit', referrerPolicy: 'no-referrer'
  });
  if (!res.ok) throw Error('Missing topic counts');
  const data = await res.json();
  if (data.version !== 1 || data.site !== site || !data.topics) throw Error('Unexpected topic format');
  return data.topics;
}

function show(el, files) {
  const topic = el.dataset.topicTotal || el.dataset.topicChoices;
  const rows = files.map(file => file[topic]);
  if (rows.some(row => !Array.isArray(row) || row.length !== 2 ||
      row.some(n => !Number.isSafeInteger(n) || n < 0))) return;
  const total = rows[0][0] + rows[1][0];
  const archived = rows[0][1] + rows[1][1];
  if (el.hasAttribute('data-topic-total')) {
    el.textContent = zh ? '現行 ' + total + ' 篇 · 典藏 ' + archived + ' 篇'
      : total + ' current · ' + archived + ' archived';
    return;
  }
  const links = [];
  for (const group of [0, 1]) {
    // If there are current articles, start with those. Archive links are explicit.
    for (const [i, site] of sites.entries()) {
      if (!rows[i][group]) continue;
      const a = document.createElement('a');
      a.href = '/' + site + prefix + 'writing/?topic=' + encodeURIComponent(topic) + (group ? '&archive=1' : '');
      const n = rows[i][group];
      if (group) {
        a.className = 'kc-archive-choice';
        a.textContent = zh ? labels[i] + '（包括 ' + n + ' 篇典藏）' : labels[i] + ' (include ' + n + ' archived)';
      } else {
        a.textContent = labels[i] + ' · ' + n + (zh ? ' 篇 →' : (n === 1 ? ' article →' : ' articles →'));
      }
      links.push(a);
    }
  }
  if (links.length) el.replaceChildren(...links);
  else {
    const other = document.createElement('a');
    other.href = '/research-portfolio' + prefix + 'topics/';
    other.textContent = zh ? '瀏覽其他主題 →' : 'Explore other topics →';
    el.replaceChildren(other);
  }
}

async function update() {
  const id = ++updateId;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 7000);
  nodes.forEach((el, index) => el.replaceChildren(...original[index].cloneNode(true).childNodes));
  try {
    const files = await Promise.all(sites.map(site => fetchTopics(site, controller.signal)));
    if (id === updateId) nodes.forEach(el => show(el, files));
  } catch {
    // No partial totals. Both static blog links stay available.
  } finally { clearTimeout(timeout); }
}
if (nodes.length) {
  update();
  window.addEventListener('pageshow', event => { if (event.persisted) update(); });
}
