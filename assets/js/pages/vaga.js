/* Detalhe da vaga */
(function () {
  const O = window.Orbis; const D = O.data; const { $, esc, icon } = O;
  const id = O.params().get('id');
  const job = O.getJob(id);
  const root = $('#jobRoot');

  if (!job) {
    document.title = 'Vaga não encontrada | Orbis';
    root.innerHTML = `<section class="section"><div class="container">${O.emptyState('search', 'Vaga não encontrada', 'Esta vaga pode ter sido encerrada ou o endereço está incorreto. Veja outras oportunidades abertas.', '<a class="btn" href="vagas.html">Ver vagas abertas</a>')}</div></section>`;
    return;
  }

  const c = O.getCompany(job.company);
  document.title = `${job.title} — ${c.name} | Orbis`;
  const meta = document.querySelector('meta[name=description]'); if (meta) meta.content = `${job.title} em ${job.city}/SP — ${c.name}. ${job.description}`;

  function render() {
    const user = O.user();
    const app = O.application(job.id);
    const saved = O.isSaved(job.id);
    const score = O.matchScore(job);
    const matched = O.matchedSkills(job);
    const similar = D.jobs.filter((j) => j.id !== job.id && (j.area === job.area || j.title === job.title)).sort((a, b) => a.daysAgo - b.daysAgo).slice(0, 3);
    const more = O.jobsOf(c.slug).filter((j) => j.id !== job.id);

    root.innerHTML = `
    <section class="page-hero">
      <div class="container">
        <nav aria-label="Trilha de navegação"><ol class="breadcrumb"><li><a href="index.html">Início</a></li><li><a href="vagas.html">Vagas</a></li><li><a href="vagas.html?area=${encodeURIComponent(job.area)}">${esc(job.area)}</a></li><li aria-current="page">${esc(job.title)}</li></ol></nav>
        <div class="detail-head">
          ${O.logoHTML(c, 'lg')}
          <div style="flex:1;min-width:0">
            <div class="tags mb-1">${O.isNew(job) ? '<span class="badge badge-primary">Nova</span>' : ''}${job.pcd ? `<span class="badge badge-outline">${icon('wheelchair')} Vaga afirmativa PcD</span>` : ''}${app ? `<span class="badge badge-success">${icon('check')} Você se candidatou</span>` : ''}</div>
            <h1>${esc(job.title)}</h1>
            <div class="job-company"><a href="empresa.html?id=${encodeURIComponent(c.slug)}">${esc(c.name)}</a> · ${esc(job.city)}, ${esc(job.state)} · ${esc(O.postedText(job))}</div>
            <div class="detail-actions">
              ${app ? `<a class="btn btn-lg" href="candidaturas.html">${icon('send')}Acompanhar candidatura</a>` : `<button class="btn btn-lg" id="applyBtn">${icon('send')}Candidatar-se</button>`}
              <button class="btn btn-outline btn-lg" data-save="${esc(job.id)}" aria-pressed="${saved}">${icon('bookmark')}<span data-save-label>${saved ? 'Salva' : 'Salvar'}</span></button>
              <button class="btn btn-ghost btn-lg" id="shareBtn">${icon('share')}Compartilhar</button>
            </div>
          </div>
        </div>
        <div class="detail-facts">
          <div class="fact"><small>Salário</small><strong>${esc(O.salaryText(job))}</strong></div>
          <div class="fact"><small>Modalidade</small><strong>${esc(job.modality)}</strong></div>
          <div class="fact"><small>Nível</small><strong>${esc(job.level)}</strong></div>
          <div class="fact"><small>Contrato</small><strong>${esc(job.contract)}</strong></div>
          <div class="fact"><small>Jornada</small><strong>${esc(job.schedule)}</strong></div>
          <div class="fact"><small>Vagas</small><strong>${job.vacancies}</strong></div>
        </div>
      </div>
    </section>

    <section class="section-sm">
      <div class="container detail-layout">
        <article class="card card-pad-lg prose">
          <h2>Sobre a vaga</h2>
          <p>${esc(job.description)} A ${esc(c.name)} busca ${job.vacancies > 1 ? `${job.vacancies} profissionais` : 'um(a) profissional'} para atuar como <strong>${esc(job.title)}</strong> em ${esc(job.city)}/SP, em regime ${esc(job.contract)} e modalidade ${esc(job.modality.toLowerCase())}.</p>
          <h2>Principais responsabilidades</h2>
          <ul>${job.responsibilities.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>
          <h2>Requisitos</h2>
          <ul class="check-list">${job.requirements.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>
          <h2>Competências desejadas</h2>
          <div class="tags">${job.skills.map((s) => `<span class="tag ${matched.includes(s) ? 'match' : ''}">${matched.includes(s) ? '✓ ' : ''}${esc(s)}</span>`).join('')}</div>
          <h2>Benefícios</h2>
          <ul class="check-list">${job.benefits.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
          <h2>Local de trabalho</h2>
          <p>${icon('pin', 'inline-ic')} ${esc(job.city)}, ${esc(job.state)} — ${esc(job.modality)}. ${job.modality === 'Híbrido' ? 'Parte da semana em trabalho remoto, conforme alinhamento com a liderança.' : 'Atividades realizadas nas instalações da empresa.'}</p>
          <hr>
          <div class="flex justify-between items-center wrap gap-2">
            <span class="text-sm text-subtle">Código da vaga: ${esc(job.id.toUpperCase())}</span>
            <button class="btn btn-ghost btn-sm" id="reportBtn">${icon('flag')}Denunciar vaga</button>
          </div>
        </article>

        <aside class="sticky-side">
          <div class="card">
            ${user ? `
              <div class="match-box"><div class="ring" style="--p:${score}"><span>${score}%</span></div><div><strong>Compatibilidade com seu perfil</strong><p class="text-sm text-muted mb-0">${matched.length ? `Você tem ${matched.length} de ${job.skills.length} competências pedidas.` : 'Adicione habilidades ao seu perfil para melhorar este índice.'}</p></div></div>
              <a href="perfil.html#habilidades" class="btn btn-soft btn-sm btn-block mt-2">Melhorar meu perfil</a>`
              : `<h3 class="card-title">Veja sua compatibilidade</h3><p class="text-sm text-muted">Crie sua conta grátis para saber o quanto seu perfil combina com esta vaga e se candidatar em poucos cliques.</p><a href="cadastro.html?next=${encodeURIComponent('vaga.html?id=' + job.id)}" class="btn btn-block">Criar conta grátis</a><a href="${O.loginUrl()}" class="btn btn-ghost btn-block mt-1">Já tenho conta</a>`}
          </div>
          <div class="card">
            <div class="flex items-center gap-3 mb-2">${O.logoHTML(c)}<div><h3 class="card-title" style="margin:0">${esc(c.name)}</h3><span class="text-sm text-muted">${esc(c.sector)}</span></div></div>
            <p class="text-sm text-muted">${esc(c.about)}</p>
            <a href="empresa.html?id=${encodeURIComponent(c.slug)}" class="link-arrow">Ver página da empresa ${icon('arrow')}</a>
            ${more.length ? `<hr style="margin:16px 0"><p class="text-sm fw-600 mb-1">Outras vagas na empresa</p><ul style="list-style:none;padding:0;margin:0;display:grid;gap:8px">${more.slice(0, 4).map((j) => `<li><a href="vaga.html?id=${encodeURIComponent(j.id)}" class="text-sm">${esc(j.title)}</a></li>`).join('')}</ul>` : ''}
          </div>
          <div class="card">
            <h3 class="card-title">Dica Orbis</h3>
            <p class="text-sm text-muted">Antes de se candidatar, pratique as perguntas mais comuns de entrevista no nosso simulador.</p>
            <a href="preparacao-entrevistas.html#simulador" class="link-arrow">Treinar entrevista ${icon('arrow')}</a>
          </div>
        </aside>
      </div>
    </section>

    ${similar.length ? `<section class="section-sm section-alt"><div class="container"><div class="section-head-row"><div><h2 style="font-size:1.5rem">Vagas semelhantes</h2></div><a class="btn btn-outline btn-sm" href="vagas.html?area=${encodeURIComponent(job.area)}">Ver mais em ${esc(job.area)}</a></div><div class="grid grid-3">${similar.map((j) => O.jobCard(j, { match: !!user })).join('')}</div></div></section>` : ''}

    <div class="no-print" style="position:fixed;left:0;right:0;bottom:0;z-index:250;padding:12px 16px;background:var(--bg-elevated);border-top:1px solid var(--border);display:none" id="mobileApplyBar">
      ${app ? '<a class="btn btn-block" href="candidaturas.html">Acompanhar candidatura</a>' : '<button class="btn btn-block" data-apply>Candidatar-se</button>'}
    </div>`;

    const ab = $('#applyBtn'); if (ab) ab.addEventListener('click', () => O.openApply(job.id, render));
    const mab = $('[data-apply]'); if (mab) mab.addEventListener('click', () => O.openApply(job.id, render));
    $('#shareBtn').addEventListener('click', () => O.share(`${job.title} — ${c.name}`));
    $('#reportBtn').addEventListener('click', report);

    // Barra fixa de candidatura no celular
    const bar = $('#mobileApplyBar');
    const mq = window.matchMedia('(max-width: 640px)');
    const upd = () => { bar.style.display = mq.matches ? 'block' : 'none'; document.body.style.paddingBottom = mq.matches ? '72px' : ''; };
    upd(); mq.addEventListener ? mq.addEventListener('change', upd) : mq.addListener(upd);
  }

  function report() {
    const { el, close } = O.modal({
      title: 'Denunciar vaga', subtitle: 'Sua denúncia é anônima e será analisada pela nossa equipe.', size: 'sm',
      body: `<form id="repForm" novalidate><fieldset style="border:0;padding:0;margin:0;display:grid;gap:8px"><legend class="label mb-1">Motivo</legend>
        ${['Vaga falsa ou golpe', 'Cobrança de taxas do candidato', 'Conteúdo discriminatório', 'Informações incorretas', 'Outro motivo'].map((r, i) => `<label class="check"><input type="radio" name="reason" value="${r}" ${i === 0 ? 'checked' : ''}><span>${r}</span></label>`).join('')}</fieldset>
        <div class="field mt-2"><label for="repTxt">Detalhes <span class="opt">(opcional)</span></label><textarea class="textarea" id="repTxt" maxlength="500"></textarea></div></form>`,
      footer: '<button class="btn btn-outline" data-close>Cancelar</button><button class="btn btn-danger" data-ok>Enviar denúncia</button>'
    });
    $('[data-ok]', el).addEventListener('click', () => {
      const list = O.store.get('reports', []);
      list.push({ job: job.id, reason: $('input[name=reason]:checked', el).value, text: $('#repTxt', el).value, date: new Date().toISOString() });
      O.store.set('reports', list); close(); O.toast('Denúncia enviada', 'Obrigado por ajudar a manter a Orbis segura.');
    });
  }

  render();
  // Ao salvar/remover, só atualiza o rótulo (tratado globalmente)

  // Registra vaga como visualizada recentemente
  const seen = O.store.get('recentJobs', []).filter((x) => x !== job.id);
  seen.unshift(job.id); O.store.set('recentJobs', seen.slice(0, 8));

  // Abre candidatura automaticamente se veio de "?apply=1" após login
  if (O.params().get('apply') === '1' && O.isLogged() && !O.application(job.id)) setTimeout(() => O.openApply(job.id, render), 300);
})();
