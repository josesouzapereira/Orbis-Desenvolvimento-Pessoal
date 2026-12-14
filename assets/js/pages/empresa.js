/* Perfil da empresa */
(function () {
  const O = window.Orbis; const { $, $$, esc, icon } = O;
  const c = O.getCompany(O.params().get('id'));
  const root = $('#companyRoot');
  if (!c) {
    document.title = 'Empresa não encontrada | Orbis';
    root.innerHTML = `<section class="section"><div class="container">${O.emptyState('building', 'Empresa não encontrada', 'O endereço pode estar incorreto. Veja a lista completa de empresas.', '<a class="btn" href="empresas.html">Ver empresas</a>')}</div></section>`;
    return;
  }
  document.title = `${c.name} — vagas e avaliações | Orbis`;
  const jobs = O.jobsOf(c.slug).sort((a, b) => a.daysAgo - b.daysAgo);
  const following = () => { const u = O.user(); return !!(u && (u.following || []).includes(c.slug)); };

  function stars(n) { return `<span class="stars" aria-label="${n} de 5 estrelas">${[1, 2, 3, 4, 5].map((i) => icon('star', i <= Math.round(n) ? 'on' : '')).join('')}</span>`; }

  function render(tab = 'sobre') {
    const reviews = O.companyReviews(c.slug);
    const avg = O.companyRating(c.slug) || 0;
    const dist = [5, 4, 3, 2, 1].map((n) => [n, reviews.filter((r) => r.rating === n).length]);
    root.innerHTML = `
      <div class="company-hero">${O.jellyfish('')}</div>
      <section class="section-sm" style="padding-top:0">
        <div class="container">
          <div class="company-header">
            ${O.logoHTML(c, 'xl')}
            <div class="info">
              <h1>${esc(c.name)}</h1>
              <div class="flex gap-3 wrap text-muted text-sm"><span class="flex items-center gap-1">${icon('building', 'inline-ic')}${esc(c.sector)}</span><span class="flex items-center gap-1">${icon('pin', 'inline-ic')}${esc(c.city)}, SP</span><span class="rating">${icon('star')}${avg.toFixed(1).replace('.', ',')} <span class="text-muted" style="font-weight:400">(${O.plural(reviews.length, 'avaliação', 'avaliações')})</span></span></div>
            </div>
            <div class="actions">
              <button class="btn ${following() ? 'btn-soft' : ''}" id="followBtn" aria-pressed="${following()}">${icon(following() ? 'check' : 'plus')}${following() ? 'Seguindo' : 'Seguir empresa'}</button>
              <button class="btn btn-outline btn-icon" id="shareCo" aria-label="Compartilhar">${icon('share')}</button>
            </div>
          </div>

          <div class="tabs mt-4" role="tablist" aria-label="Seções da empresa">
            <button class="tab" role="tab" id="t-sobre" aria-controls="p-sobre" aria-selected="${tab === 'sobre'}">Sobre</button>
            <button class="tab" role="tab" id="t-vagas" aria-controls="p-vagas" aria-selected="${tab === 'vagas'}">Vagas <span class="count">${jobs.length}</span></button>
            <button class="tab" role="tab" id="t-aval" aria-controls="p-aval" aria-selected="${tab === 'aval'}">Avaliações <span class="count">${reviews.length}</span></button>
          </div>

          <div class="detail-layout">
            <div>
              <div role="tabpanel" id="p-sobre" aria-labelledby="t-sobre" ${tab !== 'sobre' ? 'hidden' : ''}>
                <div class="card card-pad-lg prose">
                  <h2>Sobre a empresa</h2><p>${esc(c.about)}</p>
                  <h2>Por que trabalhar aqui</h2>
                  <ul class="check-list"><li>Oportunidades em ${O.plural(new Set(jobs.map((j) => j.area)).size, 'área')}: ${esc([...new Set(jobs.map((j) => j.area))].join(', '))}</li><li>Contratação em regime CLT com benefícios</li><li>Vagas para ${esc([...new Set(jobs.map((j) => j.level))].join(', ').toLowerCase())}</li></ul>
                  ${jobs.length ? `<a href="#" class="btn mt-2" data-goto="vagas">Ver ${O.plural(jobs.length, 'vaga aberta', 'vagas abertas')}</a>` : ''}
                </div>
              </div>
              <div role="tabpanel" id="p-vagas" aria-labelledby="t-vagas" ${tab !== 'vagas' ? 'hidden' : ''}>
                ${jobs.length ? `<div class="grid grid-2">${jobs.map((j) => O.jobCard(j, { match: O.isLogged() })).join('')}</div>` : O.emptyState('briefcase', 'Nenhuma vaga aberta', 'Siga a empresa para ser avisado(a) quando novas vagas forem publicadas.')}
              </div>
              <div role="tabpanel" id="p-aval" aria-labelledby="t-aval" ${tab !== 'aval' ? 'hidden' : ''}>
                <div class="card">
                  <div class="flex gap-4 wrap items-center mb-3">
                    <div class="text-center"><div style="font-family:var(--font-display);font-size:3rem;font-weight:800;line-height:1">${avg.toFixed(1).replace('.', ',')}</div>${stars(avg)}<div class="text-sm text-muted">${O.plural(reviews.length, 'avaliação', 'avaliações')}</div></div>
                    <div style="flex:1;min-width:200px;display:grid;gap:6px">${dist.map(([n, k]) => `<div class="flex items-center gap-2 text-sm"><span style="width:12px">${n}</span><div class="progress" style="flex:1"><span style="width:${reviews.length ? (k / reviews.length) * 100 : 0}%"></span></div><span class="text-muted" style="width:20px">${k}</span></div>`).join('')}</div>
                  </div>
                  <button class="btn btn-outline btn-sm" id="reviewBtn">${icon('edit')}Avaliar esta empresa</button>
                  <div class="mt-2">${reviews.map((r) => `<div class="review"><div class="review-head"><div><strong>${esc(r.author)}</strong> <span class="text-sm text-muted">· ${esc(r.role)}</span></div>${stars(r.rating)}</div><p>${esc(r.text)}</p><span class="text-xs text-subtle">${O.timeAgo(r.date)}</span></div>`).join('')}</div>
                </div>
              </div>
            </div>
            <aside class="sticky-side">
              <div class="card"><h3 class="card-title mb-2">Informações</h3>
                <div class="kv">
                  <div>${icon('building')}<span><small>Setor</small>${esc(c.sector)}</span></div>
                  <div>${icon('pin')}<span><small>Localização</small>${esc(c.city)}, SP</span></div>
                  <div>${icon('briefcase')}<span><small>Vagas abertas</small>${jobs.length}</span></div>
                  ${c.site ? `<div>${icon('globe')}<span><small>Site</small><a href="${esc(c.site)}" target="_blank" rel="noopener noreferrer">${esc(c.site.replace(/^https?:\/\/(www\.)?/, ''))}</a></span></div>` : ''}
                </div>
              </div>
              <div class="card"><h3 class="card-title">Receba novidades</h3><p class="text-sm text-muted">Siga a ${esc(c.name)} para ser notificado(a) quando novas vagas forem publicadas.</p></div>
            </aside>
          </div>
        </div>
      </section>`;
    O.bindTabs($('.tabs', root), (t) => { const k = t.id.slice(2); history.replaceState(null, '', `?id=${encodeURIComponent(c.slug)}${k !== 'sobre' ? '#' + k : ''}`); });
    const go = $('[data-goto]'); if (go) go.addEventListener('click', (e) => { e.preventDefault(); $('#t-vagas').click(); });
    $('#followBtn').addEventListener('click', toggleFollow);
    $('#shareCo').addEventListener('click', () => O.share(`${c.name} na Orbis`));
    $('#reviewBtn').addEventListener('click', reviewForm);
  }

  function toggleFollow() {
    if (!O.isLogged()) { O.toast('Entre para seguir empresas', `<a href="${O.loginUrl()}">Fazer login</a>`, 'info'); return; }
    let i = -1;
    O.updateUser((u) => { u.following = u.following || []; i = u.following.indexOf(c.slug); if (i >= 0) u.following.splice(i, 1); else u.following.push(c.slug); });
    if (i < 0) O.notify('Você está seguindo ' + c.name, 'Avisaremos quando houver novas vagas desta empresa.', 'building', 'empresa.html?id=' + c.slug);
    O.toast(i >= 0 ? 'Você deixou de seguir' : 'Agora você segue ' + c.name, '', i >= 0 ? 'info' : 'success', 3000);
    render(currentTab());
  }
  const currentTab = () => { const t = $('[role=tab][aria-selected=true]'); return t ? t.id.slice(2) : 'sobre'; };

  function reviewForm() {
    if (!O.isLogged()) { O.toast('Entre para avaliar', `<a href="${O.loginUrl()}">Fazer login</a>`, 'info'); return; }
    const { el, close } = O.modal({
      title: 'Avaliar ' + esc(c.name), subtitle: 'Sua avaliação é publicada de forma anônima.',
      body: `<form id="rvForm" novalidate class="grid" style="gap:16px">
        <fieldset class="field" style="border:0;padding:0;margin:0"><legend class="label mb-1">Nota geral</legend><div class="star-input">${[5, 4, 3, 2, 1].map((n) => `<input type="radio" name="rating" id="st${n}" value="${n}"><label for="st${n}" title="${n} estrela(s)">${icon('star')}<span class="sr-only">${n} estrelas</span></label>`).join('')}</div></fieldset>
        <div class="field"><label for="rvRole">Seu vínculo</label><select class="select" id="rvRole" name="role"><option value="Colaborador(a) atual">Colaborador(a) atual</option><option value="Ex-colaborador(a)">Ex-colaborador(a)</option><option value="Candidato(a)">Participei de processo seletivo</option></select></div>
        <div class="field"><label for="rvText">Comentário</label><textarea class="textarea" id="rvText" name="text" maxlength="600" placeholder="Conte como é trabalhar ou participar de processos nesta empresa."></textarea></div>
      </form>`,
      footer: '<button class="btn btn-outline" data-close>Cancelar</button><button class="btn" data-ok>Publicar avaliação</button>'
    });
    const f = $('#rvForm', el);
    $('[data-ok]', el).addEventListener('click', () => {
      const r = $('input[name=rating]:checked', f);
      const text = f.text.value.trim();
      if (!r) { O.toast('Escolha uma nota', 'Selecione de 1 a 5 estrelas.', 'error'); return; }
      if (!O.validate(f, { text: (v) => (v.length < 20 ? 'Escreva pelo menos 20 caracteres.' : '') })) return;
      const all = O.store.get('reviews', {});
      (all[c.slug] = all[c.slug] || []).unshift({ author: f.role.value, role: 'Avaliação da comunidade', rating: +r.value, text, date: new Date().toISOString() });
      O.store.set('reviews', all); close(); O.toast('Avaliação publicada', 'Obrigado por contribuir com a comunidade!'); render('aval');
    });
  }

  const h = location.hash.replace('#', '');
  render(['vagas', 'aval'].includes(h) ? h : 'sobre');
})();
