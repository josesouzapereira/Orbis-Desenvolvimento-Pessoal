(function () {
  const O = window.Orbis; const A = O.data.articles; const { $, $$, esc, norm, icon } = O;
  const cats = ['Todos', ...new Set(A.map((a) => a.category))];
  let cat = O.params().get('categoria') || 'Todos'; let q = '';
  $('#catChips').innerHTML = cats.map((c) => `<button type="button" data-c="${esc(c)}" aria-pressed="false">${esc(c)}</button>`).join('');
  function render() {
    $$('#catChips button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.c === cat));
    const list = A.filter((a) => (cat === 'Todos' || a.category === cat) && (!q || norm(a.title + ' ' + a.excerpt + ' ' + a.category).includes(norm(q))));
    const showFeatured = cat === 'Todos' && !q && list.length;
    const f = list[0];
    $('#featured').innerHTML = showFeatured ? `<article class="card card-hover article-card" style="display:grid;grid-template-columns:1.1fr 1fr" id="featCard"><div class="article-cover cover-${f.cover}" style="aspect-ratio:auto;min-height:260px">${icon(f.icon)}</div><div class="article-body" style="padding:36px;justify-content:center"><span class="badge badge-primary" style="align-self:flex-start">Destaque · ${esc(f.category)}</span><h3 style="font-size:1.6rem"><a href="artigo.html?slug=${f.slug}">${esc(f.title)}</a></h3><p style="font-size:1rem">${esc(f.excerpt)}</p><div class="article-meta"><span>${O.fmtDate(f.date)}</span><span>·</span><span>${O.readTime(f.body)} min de leitura</span></div></div></article>` : '';
    const rest = showFeatured ? list.slice(1) : list;
    $('#articles').innerHTML = rest.length ? rest.map(O.articleCard).join('') : (showFeatured ? '' : `<div style="grid-column:1/-1">${O.emptyState('file', 'Nenhum artigo encontrado', 'Tente outra palavra-chave ou categoria.')}</div>`);
  }
  $('#catChips').addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (b) { cat = b.dataset.c; render(); } });
  $('#aq').addEventListener('input', O.debounce(() => { q = $('#aq').value.trim(); render(); }, 200));
  render();
})();
