/* Diagnóstico de orientação de carreira */
(function () {
  const O = window.Orbis; const D = O.data; const { $, $$, esc, icon } = O;
  const AREAS = { 'Administrativo': ['Administrativo', 'Recursos Humanos', 'Compras'], 'Comercial e vendas': ['Comercial', 'Varejo'], 'Tecnologia': ['Tecnologia'], 'Produção e indústria': ['Produção', 'Engenharia', 'Engenharia e Produção', 'Manutenção', 'Qualidade', 'Processos e Melhoria Contínua', 'Alimentação', 'Construção Civil'], 'Atendimento ao cliente': ['Atendimento', 'Varejo', 'Alimentação', 'Saúde'], 'Recursos humanos': ['Recursos Humanos'], 'Agronegócio': ['Agronegócio', 'Comércio Exterior'], 'Logística': ['Logística'], 'Saúde e social': ['Saúde', 'Projetos Sociais'] };
  const Q = [
    { id: 'level', type: 'single', q: 'Qual é o seu nível de experiência?', opts: ['Sem experiência profissional', 'Estágio ou aprendiz', 'Júnior (até 3 anos)', 'Pleno (3 a 6 anos)', 'Sênior (mais de 6 anos)'] },
    { id: 'moment', type: 'single', q: 'Qual frase descreve melhor o seu momento?', opts: ['Procuro meu primeiro emprego', 'Estou desempregado(a) e busco recolocação', 'Estou empregado(a), mas quero crescer', 'Quero mudar de área'] },
    { id: 'areas', type: 'multi', q: 'Quais áreas despertam seu interesse?', hint: 'Escolha quantas quiser.', opts: Object.keys(AREAS) },
    { id: 'strengths', type: 'multi', q: 'Em quais atividades você se sai melhor?', hint: 'Escolha até 3.', max: 3, opts: ['Conversar e atender pessoas', 'Organizar documentos e processos', 'Trabalhar com as mãos e máquinas', 'Resolver problemas com lógica', 'Liderar e coordenar pessoas', 'Criar e comunicar ideias', 'Lidar com números e análises', 'Cuidar e ajudar pessoas'] },
    { id: 'priority', type: 'single', q: 'O que é mais importante para você agora?', opts: ['Começar a trabalhar o quanto antes', 'Salário e benefícios', 'Aprender e me desenvolver', 'Estabilidade', 'Equilíbrio entre vida pessoal e trabalho'] },
    { id: 'study', type: 'single', q: 'Quanto tempo por semana você pode dedicar a estudar?', opts: ['Menos de 2 horas', 'De 2 a 5 horas', 'Mais de 5 horas'] }
  ];
  const CHECK = ['Atualizar o currículo', 'Completar o perfil na Orbis', 'Identificar minhas competências', 'Definir um objetivo profissional', 'Preparar-me para entrevistas', 'Candidatar-me a pelo menos 3 vagas'];
  let answers = O.store.get('orientacao', null) || {};
  let step = 0;

  function renderQuiz() {
    const q = Q[step];
    const cur = answers[q.id] || (q.type === 'multi' ? [] : '');
    $('#quiz').innerHTML = `
      <div class="quiz-progress"><span>Pergunta ${step + 1} de ${Q.length}</span><span>${Math.round((step / Q.length) * 100)}%</span></div>
      <div class="progress"><span style="width:${(step / Q.length) * 100}%"></span></div>
      <fieldset style="border:0;padding:0;margin:0"><legend class="quiz-q" style="font-family:var(--font-display);font-weight:700">${esc(q.q)}${q.hint ? `<span class="text-sm text-muted" style="display:block;font-family:var(--font);font-weight:400;margin-top:4px">${q.hint}</span>` : ''}</legend>
      <div class="option-grid">${q.opts.map((o, i) => `<label class="option"><input type="${q.type === 'multi' ? 'checkbox' : 'radio'}" name="opt" value="${esc(o)}" ${(q.type === 'multi' ? cur.includes(o) : cur === o) ? 'checked' : ''}><span>${esc(o)}</span></label>`).join('')}</div></fieldset>
      <p class="field-error" id="qErr" style="margin-top:12px"></p>
      <div class="flex justify-between mt-3"><button class="btn btn-outline" id="qBack" ${step === 0 ? 'disabled' : ''}>${icon('left')}Voltar</button><button class="btn" id="qNext">${step === Q.length - 1 ? 'Ver meu resultado' : 'Próxima'}${icon('right')}</button></div>`;
    if (q.max) $('#quiz').addEventListener('change', limit);
    $('#qBack').addEventListener('click', () => { save(); step--; renderQuiz(); });
    $('#qNext').addEventListener('click', () => {
      save();
      const v = answers[q.id];
      if (!v || (Array.isArray(v) && !v.length)) { const e = $('#qErr'); e.style.display = 'flex'; e.textContent = 'Escolha pelo menos uma opção para continuar.'; return; }
      if (step < Q.length - 1) { step++; renderQuiz(); $('#quiz').scrollIntoView({ block: 'nearest' }); }
      else finish();
    });
    $('#quiz').querySelectorAll('input').forEach((i) => i.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); $('#qNext').click(); } }));
  }
  function limit(e) {
    const q = Q[step]; if (!q.max || e.target.type !== 'checkbox') return;
    if ($$('#quiz input:checked').length > q.max) { e.target.checked = false; O.toast(`Escolha no máximo ${q.max} opções`, '', 'info', 2000); }
  }
  function save() {
    const q = Q[step];
    answers[q.id] = q.type === 'multi' ? $$('#quiz input:checked').map((i) => i.value) : ($('#quiz input:checked') || {}).value || '';
  }

  function finish() {
    O.store.set('orientacao', answers);
    const tools = O.store.get('tools', {}); tools.orientacao = true; O.store.set('tools', tools);
    if (O.isLogged()) {
      const lvl = { 'Sem experiência profissional': 'Iniciante', 'Estágio ou aprendiz': 'Iniciante', 'Júnior (até 3 anos)': 'Júnior', 'Pleno (3 a 6 anos)': 'Pleno', 'Sênior (mais de 6 anos)': 'Sênior' }[answers.level];
      O.updateUser((u) => { if (!u.profile.level) u.profile.level = lvl; const ints = new Set(u.profile.interests); answers.areas.forEach((a) => AREAS[a].forEach((x) => ints.add(x))); u.profile.interests = [...ints]; });
    }
    showResult();
  }

  function showResult() {
    const jobAreas = [...new Set(answers.areas.flatMap((a) => AREAS[a] || []))];
    const levelMap = { 'Sem experiência profissional': ['Iniciante'], 'Estágio ou aprendiz': ['Iniciante', 'Júnior'], 'Júnior (até 3 anos)': ['Júnior', 'Iniciante'], 'Pleno (3 a 6 anos)': ['Pleno', 'Júnior'], 'Sênior (mais de 6 anos)': ['Sênior', 'Pleno'] };
    const lv = levelMap[answers.level] || [];
    const jobs = O.data.jobs.filter((j) => jobAreas.includes(j.area) && lv.includes(j.level)).sort((a, b) => a.daysAgo - b.daysAgo);
    const steps = [];
    if (answers.moment === 'Procuro meu primeiro emprego') steps.push(['rocket', 'Comece pelas vagas de entrada', 'Vagas de nível iniciante em varejo, atendimento e produção são ótimas portas de entrada. Destaque cursos, projetos escolares e voluntariado no currículo.']);
    if (answers.moment === 'Quero mudar de área') steps.push(['compass', 'Mapeie suas competências transferíveis', 'Liste o que você já faz bem e que serve na nova área. Leia nosso artigo sobre <a href="artigo.html?slug=transicao-de-carreira">transição de carreira</a>.']);
    if (answers.moment === 'Estou desempregado(a) e busco recolocação') steps.push(['refresh', 'Ative sua rede e crie alertas', 'Crie alertas de vagas na Orbis e avise contatos e ex-colegas que você está disponível.']);
    if (answers.moment === 'Estou empregado(a), mas quero crescer') steps.push(['chart', 'Planeje seu próximo nível', 'Identifique as competências pedidas em vagas de nível acima do seu e monte uma trilha de estudos.']);
    steps.push(['book', 'Desenvolva as competências-chave', `Com ${esc(answers.study.toLowerCase())} por semana, foque em 1 ou 2 competências por vez na <a href="desenvolvimento-habilidades.html">trilha de habilidades</a>.`]);
    steps.push(['chat', 'Treine para as entrevistas', 'Use o <a href="preparacao-entrevistas.html#simulador">simulador de entrevistas</a> para praticar as perguntas mais comuns.']);
    steps.push(['user', 'Deixe o perfil completo', 'Perfis completos têm muito mais chances de chamar a atenção. <a href="perfil.html">Complete o seu</a>.']);

    $('#quiz').hidden = true;
    const r = $('#result'); r.hidden = false;
    r.innerHTML = `
      <div class="card tool-card">
        <div class="flex justify-between items-center wrap gap-2 mb-3"><div><span class="badge badge-success mb-1">${icon('check')} Diagnóstico concluído</span><h2 style="margin:0">Seu plano de carreira</h2></div><button class="btn btn-outline btn-sm" id="redo">${icon('refresh')}Refazer diagnóstico</button></div>
        <div class="grid grid-2 mb-3">
          <div class="result-card"><h3 class="text-sm text-muted fw-600" style="text-transform:uppercase;letter-spacing:.06em">Seu perfil</h3><ul class="check-list mb-0"><li>${esc(answers.level)}</li><li>${esc(answers.moment)}</li><li>Prioridade: ${esc(answers.priority.toLowerCase())}</li></ul></div>
          <div class="result-card"><h3 class="text-sm text-muted fw-600" style="text-transform:uppercase;letter-spacing:.06em">Seus pontos fortes</h3><div class="tags">${answers.strengths.map((s) => `<span class="tag match">${esc(s)}</span>`).join('')}</div></div>
        </div>
        <h3>Áreas recomendadas</h3>
        <div class="grid grid-3 mb-3">${jobAreas.filter((a) => O.data.jobs.some((j) => j.area === a)).slice(0, 6).map((a) => { const n = O.data.jobs.filter((j) => j.area === a).length; return `<a class="card card-hover category-card" href="vagas.html?area=${encodeURIComponent(a)}" style="color:inherit"><span class="icon-box sm">${icon(O.areaIcon(a))}</span><div><strong>${esc(a)}</strong><small>${O.plural(n, 'vaga aberta', 'vagas abertas')}</small></div></a>`; }).join('')}</div>
        <h3>Seus próximos passos</h3>
        <div class="grid" style="gap:12px">${steps.map(([ic, t, d], i) => `<div class="flex gap-3" style="align-items:flex-start"><span class="icon-box sm">${icon(ic)}</span><div><strong>${i + 1}. ${t}</strong><p class="text-sm text-muted mb-0">${d}</p></div></div>`).join('')}</div>
      </div>
      <div class="card tool-card mt-3">
        <div class="card-head"><h2>Vagas que combinam com você</h2><a class="link-arrow text-sm" href="vagas.html?${new URLSearchParams({ area: jobAreas.join(','), level: lv.join(',') })}">Ver todas (${jobs.length}) ${icon('arrow')}</a></div>
        ${jobs.length ? `<div class="grid grid-2">${jobs.slice(0, 4).map((j) => O.jobCard(j)).join('')}</div>` : '<p class="text-muted">Nenhuma vaga aberta agora para esta combinação. Crie um alerta na busca de vagas para ser avisado(a).</p>'}
      </div>`;
    $('#redo').addEventListener('click', () => { answers = {}; step = 0; O.store.remove('orientacao'); r.hidden = true; $('#quiz').hidden = false; renderQuiz(); $('#quiz').scrollIntoView({ behavior: 'smooth' }); });
  }

  // Checklist
  function renderCheck() {
    const done = O.store.get('orientacaoChecklist', []);
    $('#checklist').innerHTML = CHECK.map((c, i) => `<li class="${done.includes(i) ? 'done' : ''}"><div role="checkbox" tabindex="0" aria-checked="${done.includes(i)}" data-i="${i}" style="cursor:pointer"><span class="ck">${icon('check')}</span><span class="t">${c}</span></div></li>`).join('');
    $('#ckCount').textContent = `${done.length} de ${CHECK.length}`;
    $('#ckBar').style.width = (done.length / CHECK.length) * 100 + '%';
  }
  const toggle = (el) => { const i = +el.dataset.i; let d = O.store.get('orientacaoChecklist', []); d = d.includes(i) ? d.filter((x) => x !== i) : [...d, i]; O.store.set('orientacaoChecklist', d); renderCheck(); const n = $(`[data-i="${i}"]`); if (n) n.focus(); };
  $('#checklist').addEventListener('click', (e) => { const el = e.target.closest('[data-i]'); if (el) toggle(el); });
  $('#checklist').addEventListener('keydown', (e) => { const el = e.target.closest('[data-i]'); if (el && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); toggle(el); } });

  renderCheck();
  if (answers && Q.every((q) => answers[q.id] && (!Array.isArray(answers[q.id]) || answers[q.id].length))) { $('#quiz').hidden = true; showResult(); } else { answers = {}; renderQuiz(); }
})();
