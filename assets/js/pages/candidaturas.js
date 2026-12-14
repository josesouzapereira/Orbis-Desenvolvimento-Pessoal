/* Candidaturas e vagas salvas */
(function () {
  const O = window.Orbis; const { $, $$, esc, icon } = O;
  if (!O.requireAuth()) return;
  const p = O.params();
  let status = p.get('status') || 'todas';
  const FLOW = O.STATUS_FLOW;

  function steps(a) {
    if (a.status === 'retirada') return `<ol class="steps"><li class="done">Enviada</li><li class="rejected">Retirada por você</li></ol>`;
    const idx = FLOW.indexOf(a.status);
    const labels = ['Enviada', 'Em análise', 'Entrevista', 'Resultado'];
    return `<ol class="steps" aria-label="Etapas do processo">${labels.map((l, i) => `<li class="${i < idx ? 'done' : i === idx ? 'done current' : ''}" ${i === idx ? 'aria-current="step"' : ''}>${l}</li>`).join('')}</ol>`;
  }

  function next(a) {
    return {
      enviada: 'A empresa ainda não abriu sua candidatura. Enquanto isso, que tal revisar seu perfil?',
      analise: 'Seu perfil está sendo analisado pelo time de recrutamento.',
      entrevista: 'Você foi convidado(a) para entrevista! A empresa entrará em contato pelo telefone ou e-mail cadastrados. <a href="preparacao-entrevistas.html">Prepare-se aqui</a>.',
      finalizada: 'O processo seletivo foi encerrado.',
      retirada: 'Você retirou esta candidatura.'
    }[a.status];
  }

  function render() {
    const u = O.user();
    O.renderDashNav($('#t-saved').getAttribute('aria-selected') === 'true' ? 'salvas' : 'candidaturas');
    const all = u.applications;
    $('#cApps').textContent = all.filter((a) => a.status !== 'retirada').length;
    $('#cSaved').textContent = u.saved.length;

    const opts = [['todas', 'Todas'], ['enviada', 'Enviadas'], ['analise', 'Em análise'], ['entrevista', 'Entrevista'], ['retirada', 'Retiradas']];
    $('#statusChips').innerHTML = opts.map(([k, l]) => { const n = k === 'todas' ? all.length : all.filter((a) => a.status === k).length; return `<button type="button" data-st="${k}" aria-pressed="${status === k}">${l} (${n})</button>`; }).join('');
    const list = all.filter((a) => status === 'todas' || a.status === status);
    $('#appList').innerHTML = list.length ? list.map((a) => {
      const j = O.getJob(a.jobId); if (!j) return '';
      const c = O.getCompany(j.company); const st = O.STATUS[a.status];
      return `<article class="card app-card">
        <div class="app-card-head">${O.logoHTML(c)}<div class="grow"><h3><a href="vaga.html?id=${encodeURIComponent(j.id)}">${esc(j.title)}</a></h3><div class="text-sm text-muted">${esc(c.name)} · ${esc(j.city)}, SP · ${esc(j.modality)}</div></div><span class="badge ${st.cls}">${st.label}</span></div>
        ${steps(a)}
        <div class="alert mt-3" style="font-size:.88rem">${icon(a.status === 'entrevista' ? 'calendar' : 'info')}<p>${next(a)}</p></div>
        ${a.message ? `<details class="mt-2"><summary class="text-sm fw-600" style="cursor:pointer">Sua mensagem para a empresa</summary><p class="text-sm text-muted mt-1 mb-0" style="white-space:pre-wrap">${esc(a.message)}</p></details>` : ''}
        <div class="app-card-foot"><span>Candidatura enviada em ${O.fmtDate(a.date, { day: '2-digit', month: 'short', year: 'numeric' })} · atualizada ${O.timeAgo(a.history[a.history.length - 1].date)}</span>
          <div class="flex gap-1">${a.status !== 'retirada' ? `<button class="btn btn-ghost btn-sm text-danger" data-withdraw="${a.id}">${icon('x')}Retirar candidatura</button>` : `<button class="btn btn-ghost btn-sm" data-remove="${a.id}">${icon('trash')}Remover do histórico</button>`}<a class="btn btn-outline btn-sm" href="vaga.html?id=${encodeURIComponent(j.id)}">Ver vaga</a></div></div>
      </article>`;
    }).join('') : O.emptyState('send', status === 'todas' ? 'Você ainda não se candidatou' : 'Nenhuma candidatura com este status', 'Explore as vagas abertas e encontre a oportunidade ideal para você.', '<a href="vagas.html" class="btn">Explorar vagas</a>');

    const saved = u.saved.map(O.getJob).filter(Boolean);
    $('#savedList').innerHTML = saved.length ? saved.map((j) => O.jobCard(j, { match: true })).join('') : `<div style="grid-column:1/-1">${O.emptyState('bookmark', 'Nenhuma vaga salva', 'Use o ícone de marcador nas vagas para salvá-las e decidir depois.', '<a href="vagas.html" class="btn">Explorar vagas</a>')}</div>`;
  }

  const select = O.bindTabs($('.tabs'), (t) => {
    const saved = t.id === 't-saved';
    history.replaceState(null, '', saved ? '?tab=salvas' : location.pathname);
    O.renderDashNav(saved ? 'salvas' : 'candidaturas');
  });
  $('#statusChips').addEventListener('click', (e) => { const b = e.target.closest('[data-st]'); if (b) { status = b.dataset.st; render(); } });
  $('#appList').addEventListener('click', async (e) => {
    const w = e.target.closest('[data-withdraw]');
    if (w) {
      const ok = await O.confirm({ title: 'Retirar candidatura?', text: 'A empresa deixará de ver seu perfil para esta vaga. Você poderá se candidatar novamente depois.', confirmText: 'Retirar', danger: true });
      if (!ok) return;
      O.updateUser((u) => { const a = u.applications.find((x) => x.id === w.dataset.withdraw); if (a) { a.status = 'retirada'; a.history.push({ status: 'retirada', date: new Date().toISOString() }); } });
      O.toast('Candidatura retirada', '', 'info'); render();
    }
    const r = e.target.closest('[data-remove]');
    if (r) { O.updateUser((u) => { u.applications = u.applications.filter((x) => x.id !== r.dataset.remove); }); render(); }
  });
  document.addEventListener('orbis:saved', () => setTimeout(render, 0));

  if (p.get('tab') === 'salvas') select($('#t-saved'));
  render();
})();
