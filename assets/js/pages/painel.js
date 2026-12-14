/* Painel do candidato */
(function () {
  const O = window.Orbis; const D = O.data; const { $, esc, icon } = O;
  if (!O.requireAuth()) return;
  O.renderDashNav('painel');

  function render() {
    const u = O.user();
    const apps = u.applications.filter((a) => a.status !== 'retirada');
    const interviews = apps.filter((a) => a.status === 'entrevista').length;
    const comp = O.profileCompleteness(u);
    const hour = new Date().getHours();
    const greet = hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite';
    const appliedIds = new Set(apps.map((a) => a.jobId));
    const rec = D.jobs.filter((j) => !appliedIds.has(j.id)).map((j) => ({ j, s: O.matchScore(j, u) })).sort((a, b) => b.s - a.s || a.j.daysAgo - b.j.daysAgo).slice(0, 4);
    const tools = O.store.get('tools', {});
    const recent = O.store.get('recentJobs', []).map(O.getJob).filter(Boolean).slice(0, 4);

    $('#dash').innerHTML = `
      <div class="dash-title">
        <div><h1>${greet}, ${esc(u.name.split(' ')[0])}!</h1><p>Aqui está o resumo da sua jornada profissional.</p></div>
        <a href="vagas.html" class="btn">${icon('search')}Buscar vagas</a>
      </div>

      <div class="kpis">
        <a class="card card-hover kpi" href="candidaturas.html"><span class="icon-box">${icon('send')}</span><div><strong>${apps.length}</strong><small>Candidaturas ativas</small></div></a>
        <a class="card card-hover kpi" href="candidaturas.html?status=entrevista"><span class="icon-box" style="background:var(--success-bg);color:var(--success)">${icon('calendar')}</span><div><strong>${interviews}</strong><small>Em entrevista</small></div></a>
        <a class="card card-hover kpi" href="candidaturas.html?tab=salvas"><span class="icon-box" style="background:var(--warning-bg);color:var(--warning)">${icon('bookmark')}</span><div><strong>${u.saved.length}</strong><small>Vagas salvas</small></div></a>
        <a class="card card-hover kpi" href="perfil.html"><span class="icon-box">${icon('user')}</span><div><strong>${comp.pct}%</strong><small>Perfil completo</small></div></a>
      </div>

      <div class="grid" style="grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);align-items:start" id="dashGrid">
        <div class="grid" style="gap:24px">
          <section class="card">
            <div class="card-head"><h2>Candidaturas recentes</h2><a href="candidaturas.html" class="link-arrow text-sm">Ver todas ${icon('arrow')}</a></div>
            ${apps.length ? apps.slice(0, 4).map((a) => { const j = O.getJob(a.jobId); if (!j) return ''; const c = O.getCompany(j.company); const st = O.STATUS[a.status];
              return `<div class="app-row">${O.logoHTML(c, 'sm')}<div><h3><a href="vaga.html?id=${encodeURIComponent(j.id)}">${esc(j.title)}</a></h3><p>${esc(c.name)} · ${O.timeAgo(a.date)}</p></div><span class="badge ${st.cls}">${st.label}</span></div>`; }).join('')
              : O.emptyState('send', 'Nenhuma candidatura ainda', 'Encontre uma vaga que combine com você e candidate-se em poucos cliques.', '<a class="btn" href="vagas.html">Explorar vagas</a>')}
          </section>

          <section class="card">
            <div class="card-head"><h2>Recomendadas para você</h2><a href="vagas.html?sort=match" class="link-arrow text-sm">Ver mais ${icon('arrow')}</a></div>
            ${comp.pct < 50 ? `<div class="alert mb-2">${icon('info')}<p>Adicione habilidades e áreas de interesse no <a href="perfil.html">seu perfil</a> para recomendações mais precisas.</p></div>` : ''}
            ${rec.map(({ j, s }) => { const c = O.getCompany(j.company); return `<div class="app-row">${O.logoHTML(c, 'sm')}<div><h3><a href="vaga.html?id=${encodeURIComponent(j.id)}">${esc(j.title)}</a></h3><p>${esc(c.name)} · ${esc(j.city)} · ${esc(O.salaryText(j))}</p></div><span class="badge ${s >= 70 ? 'badge-success' : s >= 50 ? 'badge-warning' : ''}">${s}% compatível</span></div>`; }).join('')}
          </section>

          ${recent.length ? `<section class="card"><div class="card-head"><h2>Vistas recentemente</h2></div>${recent.map((j) => { const c = O.getCompany(j.company); return `<div class="app-row">${O.logoHTML(c, 'sm')}<div><h3><a href="vaga.html?id=${encodeURIComponent(j.id)}">${esc(j.title)}</a></h3><p>${esc(c.name)} · ${esc(j.city)}</p></div><span class="text-sm fw-600">${esc(O.salaryText(j))}</span></div>`; }).join('')}</section>` : ''}
        </div>

        <div class="grid" style="gap:24px">
          <section class="card">
            <div class="flex items-center gap-3 mb-2"><div class="ring" style="--p:${comp.pct};--size:84px"><span style="font-size:1.15rem">${comp.pct}%</span></div><div><h2 style="font-size:1.1rem;margin:0">Força do perfil</h2><p class="text-sm text-muted mb-0">${comp.pct === 100 ? 'Perfil completo! Você está pronto(a) para se destacar.' : 'Perfis completos recebem mais retorno das empresas.'}</p></div></div>
            <ul class="checklist">${comp.items.map((i) => `<li class="${i.done ? 'done' : ''}"><a href="${i.href}"><span class="ck">${icon('check')}</span><span class="t">${i.label}</span></a></li>`).join('')}</ul>
          </section>

          <section class="card" id="alertas">
            <div class="card-head"><h2>Alertas de vagas</h2><a href="vagas.html" class="btn btn-ghost btn-sm">${icon('plus')}Novo</a></div>
            ${u.alerts.length ? u.alerts.map((a) => { const q = new URLSearchParams(); if (a.q) q.set('q', a.q); if (a.city) q.set('city', a.city); if (a.area) q.set('area', a.area); if (a.level) q.set('level', a.level);
              const label = [a.q && `“${a.q}”`, a.area, a.city].filter(Boolean).join(' · ') || 'Todas as vagas';
              return `<div class="app-row" style="grid-template-columns:auto 1fr auto"><span class="icon-box sm">${icon('bell')}</span><div><h3><a href="vagas.html?${q}">${esc(label)}</a></h3><p>${esc(a.freq || 'Semanalmente')} · criado ${O.timeAgo(a.created)}</p></div><button class="btn btn-ghost btn-icon btn-sm" data-del-alert="${a.id}" aria-label="Excluir alerta">${icon('trash')}</button></div>`; }).join('')
              : '<p class="text-sm text-muted mb-0">Crie alertas na busca de vagas para ser avisado(a) de novas oportunidades.</p>'}
          </section>

          <section class="card">
            <div class="card-head"><h2>Seu desenvolvimento</h2></div>
            <div class="grid" style="gap:16px">
              ${tool('compass', 'Orientação de carreira', tools.orientacao ? 'Diagnóstico concluído' : 'Diagnóstico pendente', tools.orientacao ? 100 : 0, 'orientacao-carreira.html')}
              ${tool('book', 'Trilha de habilidades', `${tools.habilidades || 0}% do plano concluído`, tools.habilidades || 0, 'desenvolvimento-habilidades.html')}
              ${tool('chat', 'Preparação para entrevistas', tools.entrevista != null ? `Última simulação: ${tools.entrevista}%` : 'Faça uma simulação', tools.entrevista || 0, 'preparacao-entrevistas.html')}
            </div>
          </section>
        </div>
      </div>`;
    O.hydrateIcons($('#dash'));
  }
  function tool(ico, title, sub, pct, href) {
    return `<a href="${href}" style="color:inherit;display:block"><div class="flex items-center gap-2 mb-1"><span class="icon-box sm">${icon(ico)}</span><div style="flex:1"><strong class="text-sm" style="display:block">${title}</strong><span class="text-xs text-muted">${sub}</span></div></div><div class="progress"><span style="width:${pct}%"></span></div></a>`;
  }

  $('#dash').addEventListener('click', (e) => {
    const b = e.target.closest('[data-del-alert]'); if (!b) return;
    O.updateUser((u) => { u.alerts = u.alerts.filter((a) => a.id !== b.dataset.delAlert); });
    O.toast('Alerta excluído', '', 'info', 2500); render();
  });
  render();
  if (location.hash === '#alertas') setTimeout(() => $('#alertas').scrollIntoView({ behavior: 'smooth' }), 100);
})();
