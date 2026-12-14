/* Busca de vagas */
(function () {
  const O = window.Orbis; const D = O.data; const { $, $$, esc, norm, icon } = O;
  const PER_PAGE = 12;
  const LEVELS = ['Iniciante', 'Júnior', 'Pleno', 'Sênior'];
  const LEVEL_LABEL = { Iniciante: 'Iniciante / sem experiência', 'Júnior': 'Júnior', Pleno: 'Pleno', 'Sênior': 'Sênior' };

  const state = { q: '', city: '', area: [], level: [], modality: [], date: '', salary: '', hasSalary: false, pcd: false, notApplied: false, sort: 'relevance', page: 1, view: O.store.get('jobsView', 'grid') };

  // Lê filtros da URL
  const p = O.params();
  state.q = p.get('q') || '';
  state.city = p.get('city') || '';
  ['area', 'level', 'modality'].forEach((k) => { state[k] = p.getAll(k).flatMap((v) => v.split(',')).filter(Boolean); });
  state.date = p.get('date') || ''; state.salary = p.get('salary') || '';
  state.hasSalary = p.get('hasSalary') === '1'; state.pcd = p.get('pcd') === '1'; state.notApplied = p.get('notApplied') === '1';
  state.sort = p.get('sort') || 'relevance'; state.page = Math.max(1, parseInt(p.get('page'), 10) || 1);
  if (state.sort === 'match' && !O.isLogged()) state.sort = 'relevance';

  // Monta opções
  const count = (key, val) => D.jobs.filter((j) => j[key] === val).length;
  const cities = [...new Set(D.jobs.map((j) => j.city))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  $('#city').insertAdjacentHTML('beforeend', cities.map((c) => `<option value="${esc(c)}">${esc(c)} (${count('city', c)})</option>`).join(''));
  const areas = [...new Set(D.jobs.map((j) => j.area))].sort((a, b) => count('area', b) - count('area', a));
  const checks = (name, list, labels = {}) => list.map((v, i) => `<label class="check" ${name === 'area' && i >= 6 ? 'data-extra hidden' : ''}><span class="lbl"><input type="checkbox" name="${name}" value="${esc(v)}"><span>${esc(labels[v] || v)}</span></span><span class="count" data-count="${name}:${esc(v)}">${count(name, v)}</span></label>`).join('');
  $('#fArea').innerHTML = checks('area', areas);
  $('#fLevel').innerHTML = checks('level', LEVELS, LEVEL_LABEL);
  $('#fModality').innerHTML = checks('modality', ['Presencial', 'Híbrido', 'Remoto'].filter((m) => count('modality', m)));
  const moreBtn = $('#moreAreas');
  moreBtn.addEventListener('click', () => {
    const hidden = $$('[data-extra]').some((x) => x.hidden);
    $$('[data-extra]').forEach((x) => { x.hidden = !hidden; });
    moreBtn.textContent = hidden ? 'Mostrar menos' : 'Ver todas as áreas';
  });
  if (!O.isLogged()) { $('#sort option[value=match]').remove(); $('#fNotApplied').closest('label').hidden = true; }

  // Preenche controles com o estado
  function syncControls() {
    $('#q').value = state.q; $('#city').value = state.city; $('#fDate').value = state.date; $('#fSalary').value = state.salary;
    $('#fHasSalary').checked = state.hasSalary; $('#fPcd').checked = state.pcd; $('#fNotApplied').checked = state.notApplied; $('#sort').value = state.sort;
    ['area', 'level', 'modality'].forEach((k) => $$(`input[name=${k}]`).forEach((i) => { i.checked = state[k].includes(i.value); }));
    if (state.area.some((a) => areas.indexOf(a) >= 6)) $$('[data-extra]').forEach((x) => { x.hidden = false; });
    $$('[data-view]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.view === state.view));
  }

  // Filtragem
  function matches(j, skip) {
    const c = O.getCompany(j.company);
    if (state.q) {
      const hay = norm(`${j.title} ${j.area} ${c.name} ${j.city} ${j.skills.join(' ')} ${j.description}`);
      if (!norm(state.q).split(/\s+/).every((w) => hay.includes(w))) return false;
    }
    if (skip !== 'city' && state.city && j.city !== state.city) return false;
    if (skip !== 'area' && state.area.length && !state.area.includes(j.area)) return false;
    if (skip !== 'level' && state.level.length && !state.level.includes(j.level)) return false;
    if (skip !== 'modality' && state.modality.length && !state.modality.includes(j.modality)) return false;
    if (state.date && j.daysAgo >= +state.date) return false;
    if (state.salary && (!j.salary || j.salary.max < +state.salary)) return false;
    if (state.hasSalary && !j.salary) return false;
    if (state.pcd && !j.pcd) return false;
    if (state.notApplied && O.application(j.id)) return false;
    return true;
  }
  function relevance(j) {
    let s = 100 - j.daysAgo * 2;
    if (state.q) { const t = norm(j.title); norm(state.q).split(/\s+/).forEach((w) => { if (t.includes(w)) s += 40; }); }
    if (O.isLogged()) s += (O.matchScore(j) || 0) / 2;
    return s;
  }
  function results() {
    const list = D.jobs.filter((j) => matches(j));
    const by = {
      relevance: (a, b) => relevance(b) - relevance(a),
      recent: (a, b) => a.daysAgo - b.daysAgo,
      salary: (a, b) => (b.salary ? b.salary.max : 0) - (a.salary ? a.salary.max : 0),
      match: (a, b) => (O.matchScore(b) || 0) - (O.matchScore(a) || 0)
    };
    return list.sort(by[state.sort] || by.relevance);
  }

  // URL
  function pushUrl() {
    const u = new URLSearchParams();
    if (state.q) u.set('q', state.q); if (state.city) u.set('city', state.city);
    ['area', 'level', 'modality'].forEach((k) => { if (state[k].length) u.set(k, state[k].join(',')); });
    if (state.date) u.set('date', state.date); if (state.salary) u.set('salary', state.salary);
    if (state.hasSalary) u.set('hasSalary', '1'); if (state.pcd) u.set('pcd', '1'); if (state.notApplied) u.set('notApplied', '1');
    if (state.sort !== 'relevance') u.set('sort', state.sort); if (state.page > 1) u.set('page', state.page);
    const qs = u.toString();
    history.replaceState(null, '', location.pathname + (qs ? '?' + qs : ''));
  }

  // Chips de filtros ativos
  function chips() {
    const c = [];
    if (state.q) c.push(['q', null, `“${state.q}”`]);
    if (state.city) c.push(['city', null, state.city]);
    ['area', 'level', 'modality'].forEach((k) => state[k].forEach((v) => c.push([k, v, v])));
    const dates = { 1: 'Últimas 24h', 3: 'Últimos 3 dias', 7: 'Última semana', 14: 'Últimas 2 semanas' };
    if (state.date) c.push(['date', null, dates[state.date]]);
    if (state.salary) c.push(['salary', null, 'A partir de ' + O.money(state.salary)]);
    if (state.hasSalary) c.push(['hasSalary', null, 'Com salário']);
    if (state.pcd) c.push(['pcd', null, 'PcD']);
    if (state.notApplied) c.push(['notApplied', null, 'Sem minhas candidaturas']);
    $('#activeFilters').innerHTML = c.map(([k, v, l]) => `<button type="button" data-k="${k}" data-v="${esc(v || '')}" aria-label="Remover filtro ${esc(l)}">${esc(l)}${icon('x')}</button>`).join('');
    const n = c.filter(([k]) => k !== 'q').length;
    $('#filterCount').hidden = !n; $('#filterCount').textContent = n;
  }
  $('#activeFilters').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const k = b.dataset.k;
    if (Array.isArray(state[k])) state[k] = state[k].filter((x) => x !== b.dataset.v);
    else if (typeof state[k] === 'boolean') state[k] = false; else state[k] = '';
    state.page = 1; syncControls(); render();
  });

  // Contadores dinâmicos de cada opção (respeitam os outros filtros)
  function updateCounts() {
    ['area', 'level', 'modality'].forEach((k) => {
      $$(`[data-count^="${k}:"]`).forEach((el) => {
        const v = el.dataset.count.slice(k.length + 1);
        el.textContent = D.jobs.filter((j) => j[k] === v && matches(j, k)).length;
      });
    });
  }

  function pagination(total) {
    const pages = Math.ceil(total / PER_PAGE);
    const nav = $('#pagination');
    if (pages <= 1) { nav.innerHTML = ''; return; }
    const cur = state.page; const btns = [];
    btns.push(`<button type="button" data-page="${cur - 1}" ${cur === 1 ? 'disabled' : ''} aria-label="Página anterior">${icon('left')}</button>`);
    for (let i = 1; i <= pages; i++) {
      if (i === 1 || i === pages || Math.abs(i - cur) <= 1) btns.push(`<button type="button" data-page="${i}" ${i === cur ? 'aria-current="page"' : ''} aria-label="Página ${i}">${i}</button>`);
      else if (Math.abs(i - cur) === 2) btns.push('<span class="ellipsis">…</span>');
    }
    btns.push(`<button type="button" data-page="${cur + 1}" ${cur === pages ? 'disabled' : ''} aria-label="Próxima página">${icon('right')}</button>`);
    nav.innerHTML = btns.join('');
  }
  $('#pagination').addEventListener('click', (e) => {
    const b = e.target.closest('[data-page]'); if (!b || b.disabled) return;
    state.page = +b.dataset.page; render();
    $('.results-bar').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  function render() {
    const list = results();
    const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
    if (state.page > pages) state.page = pages;
    const slice = list.slice((state.page - 1) * PER_PAGE, state.page * PER_PAGE);
    $('#resultCount').textContent = list.length ? `${O.plural(list.length, 'vaga encontrada', 'vagas encontradas')}` : 'Nenhuma vaga encontrada';
    const box = $('#results');
    box.className = state.view === 'list' ? 'grid job-list' : 'grid grid-2';
    box.innerHTML = slice.length ? slice.map((j) => O.jobCard(j, { match: O.isLogged() })).join('')
      : O.emptyState('search', 'Nenhuma vaga com esses filtros', 'Tente remover alguns filtros ou buscar por outro termo. Você também pode criar um alerta para ser avisado quando surgir uma vaga assim.', '<button type="button" class="btn btn-outline" id="emptyClear">Limpar filtros</button>');
    if (!slice.length) { box.className = 'grid'; const b = $('#emptyClear'); if (b) b.addEventListener('click', clearAll); }
    pagination(list.length); chips(); updateCounts(); pushUrl();
    document.title = (state.q ? `Vagas de ${state.q}` : 'Vagas de emprego') + (state.city ? ` em ${state.city}` : ' em Catanduva e região') + ' | Orbis';
  }

  function clearAll() {
    Object.assign(state, { q: '', city: '', area: [], level: [], modality: [], date: '', salary: '', hasSalary: false, pcd: false, notApplied: false, page: 1 });
    syncControls(); render();
  }

  // Eventos
  $('#searchForm').addEventListener('submit', (e) => { e.preventDefault(); state.q = $('#q').value.trim(); state.city = $('#city').value; state.page = 1; render(); });
  $('#q').addEventListener('input', O.debounce(() => { state.q = $('#q').value.trim(); state.page = 1; render(); }, 300));
  $('#city').addEventListener('change', () => { state.city = $('#city').value; state.page = 1; render(); });
  $('#filters').addEventListener('change', (e) => {
    const t = e.target;
    if (['area', 'level', 'modality'].includes(t.name)) state[t.name] = $$(`input[name=${t.name}]:checked`).map((i) => i.value);
    if (t.id === 'fDate') state.date = t.value;
    if (t.id === 'fSalary') state.salary = t.value;
    if (t.id === 'fHasSalary') state.hasSalary = t.checked;
    if (t.id === 'fPcd') state.pcd = t.checked;
    if (t.id === 'fNotApplied') state.notApplied = t.checked;
    state.page = 1; render();
  });
  $('#sort').addEventListener('change', () => { state.sort = $('#sort').value; state.page = 1; render(); });
  $('#clearFilters').addEventListener('click', clearAll);
  $$('[data-view]').forEach((b) => b.addEventListener('click', () => { state.view = b.dataset.view; O.store.set('jobsView', state.view); syncControls(); render(); }));

  // Filtros no celular
  const filters = $('#filters');
  const setF = (open) => { filters.classList.toggle('open', open); document.body.classList.toggle('no-scroll', open); };
  $('#openFilters').addEventListener('click', () => setF(true));
  $('#closeFilters').addEventListener('click', () => setF(false));
  $('#applyFiltersMobile').addEventListener('click', () => setF(false));

  // Alerta de vagas
  $('#createAlert').addEventListener('click', () => {
    if (!O.isLogged()) { O.toast('Entre para criar alertas', `<a href="${O.loginUrl()}">Fazer login</a> ou <a href="cadastro.html">criar conta</a>.`, 'info'); return; }
    const desc = [state.q && `“${state.q}”`, state.area.join(', '), state.city].filter(Boolean).join(' · ') || 'Todas as vagas';
    const { el, close } = O.modal({
      title: 'Criar alerta de vagas', subtitle: 'Avisaremos você quando surgirem novas vagas com estes critérios.', size: 'sm',
      body: `<div class="alert mb-2">${icon('bell')}<p><strong>${esc(desc)}</strong>${state.level.length ? '<br>Nível: ' + esc(state.level.join(', ')) : ''}</p></div>
        <div class="field"><label for="alFreq">Frequência</label><select class="select" id="alFreq"><option>Diariamente</option><option selected>Semanalmente</option></select></div>`,
      footer: '<button class="btn btn-outline" data-close>Cancelar</button><button class="btn" data-ok>Criar alerta</button>'
    });
    $('[data-ok]', el).addEventListener('click', () => {
      O.updateUser((u) => { u.alerts.unshift({ id: O.uid(), q: state.q, city: state.city, area: state.area.join(','), level: state.level.join(','), freq: $('#alFreq', el).value, created: new Date().toISOString() }); });
      close(); O.toast('Alerta criado', 'Gerencie seus alertas no <a href="painel.html#alertas">painel</a>.');
    });
  });

  syncControls();
  render();
  O.reveal();
})();
