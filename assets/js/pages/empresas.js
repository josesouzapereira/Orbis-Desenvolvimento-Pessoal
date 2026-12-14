/* Diretório de empresas */
(function () {
  const O = window.Orbis; const D = O.data; const { $, $$, esc, norm } = O;
  const sectors = [...new Set(D.companies.map((c) => c.sector))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const p = O.params();
  const st = { q: p.get('q') || '', sector: p.get('setor') || '', sort: p.get('ordem') || 'jobs' };

  $('#csector').insertAdjacentHTML('beforeend', sectors.map((s) => `<option>${esc(s)}</option>`).join(''));
  $('#sectorChips').innerHTML = ['', ...sectors].map((s) => `<button type="button" data-s="${esc(s)}" aria-pressed="false">${s ? esc(s) : 'Todos'} <span class="text-xs">(${s ? D.companies.filter((c) => c.sector === s).length : D.companies.length})</span></button>`).join('');

  function render() {
    $('#cq').value = st.q; $('#csector').value = st.sector; $('#csort').value = st.sort;
    $$('#sectorChips button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.s === st.sector));
    let list = D.companies.filter((c) => (!st.sector || c.sector === st.sector) && (!st.q || norm(c.name + ' ' + c.sector + ' ' + c.city).includes(norm(st.q))));
    const sorts = {
      jobs: (a, b) => O.jobsOf(b.slug).length - O.jobsOf(a.slug).length || a.name.localeCompare(b.name, 'pt-BR'),
      name: (a, b) => a.name.localeCompare(b.name, 'pt-BR'),
      rating: (a, b) => (O.companyRating(b.slug) || 0) - (O.companyRating(a.slug) || 0)
    };
    list = list.sort(sorts[st.sort]);
    $('#ccount').textContent = O.plural(list.length, 'empresa encontrada', 'empresas encontradas');
    $('#companies').innerHTML = list.length ? list.map(O.companyCard).join('') : O.emptyState('building', 'Nenhuma empresa encontrada', 'Tente buscar por outro nome ou setor.');
    const u = new URLSearchParams(); if (st.q) u.set('q', st.q); if (st.sector) u.set('setor', st.sector); if (st.sort !== 'jobs') u.set('ordem', st.sort);
    history.replaceState(null, '', location.pathname + (u.toString() ? '?' + u : ''));
  }
  $('#cq').addEventListener('input', O.debounce(() => { st.q = $('#cq').value.trim(); render(); }, 200));
  $('#csector').addEventListener('change', () => { st.sector = $('#csector').value; render(); });
  $('#csort').addEventListener('change', () => { st.sort = $('#csort').value; render(); });
  $('#sectorChips').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { st.sector = b.dataset.s; render(); } });
  render();
})();
