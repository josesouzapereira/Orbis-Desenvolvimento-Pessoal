/* Preparação para entrevistas: dicas, checklist, guia de perguntas e simulador */
(function () {
  const O = window.Orbis; const { $, $$, esc, icon, norm } = O;

  /* ---------- Dicas por etapa ---------- */
  const TIPS = {
    antes: [
      ['building', 'Pesquise sobre a empresa', 'Conheça a área de atuação, os produtos ou serviços e os valores da empresa antes da conversa.'],
      ['file', 'Entenda a vaga', 'Releia a descrição e identifique as principais responsabilidades e competências exigidas.'],
      ['user', 'Revise o currículo', 'Relembre suas experiências e conquistas para falar sobre elas com segurança.'],
      ['star', 'Prepare exemplos reais', 'Liste situações que demonstrem suas habilidades e como você lidou com desafios.'],
      ['clipboard', 'Separe documentos', 'Organize documentos pessoais, comprovantes e certificados que possam ser solicitados.'],
      ['calendar', 'Confira horário e local', 'Confirme data, horário e endereço (ou link da chamada) com antecedência.']
    ],
    durante: [
      ['target', 'Seja objetivo', 'Responda de forma direta, sem se alongar além do necessário.'],
      ['shield', 'Demonstre segurança', 'Fale com convicção sobre suas experiências, mesmo diante de perguntas difíceis.'],
      ['volume', 'Escute com atenção', 'Ouça a pergunta inteira antes de responder e peça para repetir se precisar.'],
      ['sparkles', 'Use exemplos concretos', 'Sustente suas respostas com situações que você realmente viveu.']
    ],
    depois: [
      ['chart', 'Avalie seu desempenho', 'Reflita sobre o que foi bem e o que pode melhorar nas próximas oportunidades.'],
      ['edit', 'Anote pontos de melhoria', 'Registre suas observações enquanto a experiência ainda está recente.'],
      ['mail', 'Agradeça e acompanhe', 'Envie um agradecimento breve e acompanhe o retorno dentro do prazo combinado.'],
      ['briefcase', 'Acompanhe pela Orbis', 'Veja o status das suas candidaturas no painel e continue se candidatando.']
    ],
    online: [
      ['camera', 'Teste câmera e microfone', 'Verifique os equipamentos com antecedência para evitar surpresas.'],
      ['home', 'Escolha um bom ambiente', 'Prefira um local silencioso, organizado e com fundo neutro.'],
      ['globe', 'Verifique a conexão', 'Confirme se a internet está estável para evitar quedas.'],
      ['sun', 'Cuide da iluminação', 'Fique de frente para uma fonte de luz para que seu rosto fique visível.'],
      ['bell', 'Evite interrupções', 'Silencie notificações e avise as pessoas do ambiente sobre a chamada.'],
      ['clock', 'Entre alguns minutos antes', 'Acesse a chamada com antecedência para testar tudo com calma.']
    ]
  };
  $$('[data-tips]').forEach((g) => { g.innerHTML = TIPS[g.dataset.tips].map(([ic, t, d]) => `<div class="tip"><span class="icon-box sm">${icon(ic)}</span><div><h3>${t}</h3><p>${d}</p></div></div>`).join(''); });
  O.bindTabs($('#tipTabs'));

  /* ---------- Checklist ---------- */
  const CHECK = ['Pesquisei sobre a empresa', 'Li novamente a descrição da vaga', 'Revisei meu currículo', 'Preparei uma apresentação pessoal', 'Separei exemplos de experiências profissionais', 'Preparei perguntas para o entrevistador', 'Conferi horário e local da entrevista'];
  function renderCheck() {
    const done = O.store.get('interviewChecklist', []) || [];
    $('#checklist').innerHTML = CHECK.map((c, i) => `<li class="${done.includes(i) ? 'done' : ''}"><div role="checkbox" tabindex="0" aria-checked="${done.includes(i)}" data-i="${i}" style="cursor:pointer"><span class="ck">${icon('check')}</span><span class="t">${c}</span></div></li>`).join('');
    $('#ckCount').textContent = `${done.length} de ${CHECK.length}`;
    $('#ckBar').style.width = (done.length / CHECK.length) * 100 + '%';
  }
  const toggle = (el) => {
    const i = +el.dataset.i; let d = O.store.get('interviewChecklist', []) || [];
    d = d.includes(i) ? d.filter((x) => x !== i) : [...d, i];
    O.store.set('interviewChecklist', d); renderCheck();
    if (d.length === CHECK.length) O.toast('Checklist completo!', 'Você está pronto(a) para a entrevista.', 'success');
    const n = $(`#checklist [data-i="${i}"]`); if (n) n.focus();
  };
  $('#checklist').addEventListener('click', (e) => { const el = e.target.closest('[data-i]'); if (el) toggle(el); });
  $('#checklist').addEventListener('keydown', (e) => { const el = e.target.closest('[data-i]'); if (el && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); toggle(el); } });
  renderCheck();

  /* ---------- Guia de perguntas ---------- */
  const GUIDE = [
    ['Fale sobre você.', 'Sua capacidade de comunicar sua trajetória de forma organizada e relevante para a vaga.', 'Comece pela sua formação ou momento atual, siga pelas experiências mais relevantes e finalize conectando com o motivo do seu interesse na vaga.', 'Evite contar toda a sua história de vida ou passar de dois minutos.'],
    ['Quais são seus principais pontos fortes?', 'Se você conhece suas competências e se elas fazem sentido para a função.', 'Escolha uma ou duas competências reais, ligadas à vaga, e comprove cada uma com um exemplo prático.', 'Evite listar qualidades genéricas sem exemplos que as sustentem.'],
    ['Qual é um ponto que você precisa desenvolver?', 'Sua capacidade de autoavaliação e se você trabalha ativamente para evoluir.', 'Escolha um ponto real de desenvolvimento e mostre o que já está fazendo para melhorar.', 'Evite disfarçar uma qualidade de defeito ou dizer que não tem nada a melhorar.'],
    ['Por que você quer trabalhar nesta empresa?', 'Se você pesquisou sobre a empresa e se seu interesse é genuíno.', 'Conecte algo concreto sobre a empresa (atuação, valores, projetos) com o que você busca na carreira.', 'Evite respostas como “porque preciso de emprego” ou “por causa do salário”.'],
    ['Por que devemos contratar você?', 'Se você entende os desafios da vaga e mostra como pode contribuir.', 'Relacione suas competências às necessidades descritas no anúncio, com um exemplo prático.', 'Evite se comparar de forma negativa com outros candidatos.'],
    ['Onde você se vê nos próximos anos?', 'Se seus planos têm relação com o crescimento que a empresa pode oferecer.', 'Fale da evolução de competências e responsabilidades que deseja alcançar, sem prometer datas exatas.', 'Evite planos sem relação com a área ou a empresa.'],
    ['Conte sobre um problema que você resolveu.', 'Sua capacidade analítica e como você age diante de desafios reais.', 'Use a sequência: contexto, situação, ação que você tomou e resultado alcançado.', 'Evite descrever o problema sem explicar a sua ação concreta.'],
    ['Como você lida com pressão?', 'Seu equilíbrio emocional e as estratégias que usa para manter a produtividade.', 'Explique uma estratégia prática (organização, priorização, comunicação) e ilustre com um exemplo.', 'Evite dizer que nunca sente pressão — soa pouco natural.'],
    ['Como você trabalha em equipe?', 'Sua capacidade de colaborar, ouvir pontos de vista e contribuir com o grupo.', 'Descreva seu papel costumeiro em um time e cite uma colaboração com bom resultado.', 'Evite atribuir méritos só a você ou culpar colegas.'],
    ['Por que saiu do seu último emprego?', 'Sua maturidade profissional e como você fala de experiências anteriores.', 'Seja breve e honesto, com foco no que buscava (crescimento, mudança de área, novos desafios).', 'Evite falar mal do antigo empregador, gestores ou colegas.']
  ];
  $('#qGuide').innerHTML = `<div class="accordion">${GUIDE.map(([q, ev, how, avoid], i) => `<div class="acc-item"><h3 style="margin:0;font-size:inherit"><button type="button" class="acc-btn" aria-expanded="false" aria-controls="g-${i}">${esc(q)}${icon('down')}</button></h3><div class="acc-panel" id="g-${i}" hidden>
    <p><strong>O que avaliam:</strong> ${esc(ev)}</p><p><strong>Como estruturar:</strong> ${esc(how)}</p><p class="flex gap-2" style="align-items:flex-start;color:var(--warning)"><span class="inline-ic">${icon('alert')}</span><span>${esc(avoid)}</span></p></div></div>`).join('')}</div>`;
  O.bindAccordion($('#qGuide'));

  $('#mistakes').innerHTML = ['Chegar sem revisar a vaga, a empresa ou o próprio currículo', 'Falar mal de antigos empregadores', 'Responder de forma vaga, sem exemplos', 'Interromper o entrevistador', 'Não fazer nenhuma pergunta ao final', 'Mentir sobre experiências ou competências', 'Demonstrar desinteresse ou responder com monossílabos'].map((m) => `<li>${m}</li>`).join('');

  /* ---------- Simulador ---------- */
  const SIM = [
    'Fale um pouco sobre você e sua trajetória profissional.',
    'Por que você se interessou por esta vaga?',
    'Conte sobre um desafio profissional que você enfrentou e como lidou com ele.',
    'Quais são seus principais pontos fortes?',
    'Como você lida com prazos apertados ou situações de pressão?',
    'Descreva uma situação em que trabalhou em equipe para atingir um resultado.',
    'Por que devemos contratar você para esta posição?',
    'Onde você se vê profissionalmente daqui a alguns anos?'
  ];
  const KEY = 'interviewSim';
  let st = O.store.get(KEY, null);
  if (!st || !Array.isArray(st.answers) || st.answers.length !== SIM.length) st = { i: 0, answers: SIM.map(() => ''), done: false };
  let timer = null; let secs = 0; let rec = null;
  const save = () => O.store.set(KEY, st);
  const words = (t) => (t.trim().match(/[\p{L}\p{N}]+/gu) || []).length;

  function evaluate(text) {
    const t = norm(text); const n = words(text);
    const checks = [];
    const add = (ok, good, bad, w) => checks.push({ ok, msg: ok ? good : bad, w });
    add(n >= 40 && n <= 250, 'Tamanho adequado para uma resposta falada (cerca de 1 a 2 minutos).', n < 40 ? `Resposta curta (${n} palavras). Desenvolva mais: tente ao menos 40 palavras.` : `Resposta longa (${n} palavras). Tente ser mais objetivo(a).`, 25);
    add(/(por exemplo|certa vez|uma vez|quando eu|quando trabalhei|na empresa|no meu antigo|no meu ultimo|no projeto|em uma situacao|situacao em que|no estagio|na escola|no curso)/.test(t), 'Inclui um exemplo concreto da sua experiência.', 'Inclua um exemplo real (“certa vez”, “no meu último trabalho…”).', 25);
    add(/\b(fiz|organizei|criei|desenvolvi|liderei|implementei|ajudei|resolvi|propus|conduzi|aprendi|planejei|atendi|melhorei|assumi|busquei|conversei|estudei|treinei|coordenei)\b/.test(t), 'Mostra ações suas, com verbos no passado.', 'Descreva o que VOCÊ fez, com verbos de ação (organizei, resolvi, propus…).', 20);
    add(/(resultado|consegui|alcancei|aument|reduzi|reducao|melhor|economi|atingi|meta|\d+ ?%|\d+)/.test(t), 'Apresenta um resultado ou impacto.', 'Feche com o resultado: o que mudou depois da sua ação?', 20);
    const neg = /(odeio|odiava|pessim|horrivel|chefe chato|gestor ruim|nao gosto de ninguem|sei la|tipo assim)/.test(t);
    add(!neg, 'Tom profissional, sem críticas ou vícios de linguagem.', 'Evite críticas a ex-empregadores e expressões como “sei lá” ou “tipo assim”.', 10);
    const score = checks.reduce((s, c) => s + (c.ok ? c.w : 0), 0);
    return { score, checks, n };
  }

  function stopTimer() { clearInterval(timer); timer = null; }
  function stopRec() { if (rec) { try { rec.stop(); } catch (e) { /* */ } rec = null; } }

  function render() {
    stopTimer(); stopRec();
    if (st.done) return renderSummary();
    const i = st.i;
    $('#simBadge').textContent = `Pergunta ${i + 1} de ${SIM.length}`;
    const canDictate = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
    $('#simApp').innerHTML = `
      <div class="progress mb-3"><span style="width:${(i / SIM.length) * 100}%"></span></div>
      <div class="flex justify-between items-center gap-2 wrap"><p class="quiz-q" style="margin:0" id="simQ">${esc(SIM[i])}</p>
        <button type="button" class="btn btn-ghost btn-sm" id="simSpeak" aria-label="Ouvir a pergunta">${icon('volume')}Ouvir</button></div>
      <div class="field mt-3"><label class="label" for="simA">Sua resposta</label>
        <textarea class="textarea sim-answer" id="simA" placeholder="Responda como se estivesse em uma entrevista real…">${esc(st.answers[i])}</textarea>
        <div class="sim-meta"><span id="simWords"></span><span class="timer" aria-live="off">${icon('timer')}<span id="simTime">0:00</span></span></div></div>
      ${canDictate ? `<button type="button" class="btn btn-outline btn-sm mt-2" id="simMic" aria-pressed="false">${icon('mic')}Responder falando</button>` : ''}
      <div id="simFb"></div>
      <div class="flex justify-between gap-2 wrap mt-3">
        <button type="button" class="btn btn-outline" id="simPrev" ${i === 0 ? 'disabled' : ''}>${icon('left')}Anterior</button>
        <div class="flex gap-2 wrap"><button type="button" class="btn btn-ghost" id="simCheck">Avaliar resposta</button>
        <button type="button" class="btn" id="simNext">${i === SIM.length - 1 ? 'Finalizar simulação' : 'Próxima'}${icon('right')}</button></div>
      </div>`;
    const ta = $('#simA');
    const upd = () => { const n = words(ta.value); $('#simWords').textContent = O.plural(n, 'palavra'); };
    upd();
    secs = 0;
    ta.addEventListener('input', () => { st.answers[i] = ta.value; save(); upd(); if (!timer) startTimer(); });
    $('#simCheck').addEventListener('click', () => showFeedback(ta.value));
    $('#simPrev').addEventListener('click', () => { st.i--; save(); render(); });
    $('#simNext').addEventListener('click', () => {
      if (!ta.value.trim()) { O.toast('Escreva sua resposta', 'Você pode responder de forma breve, mas não deixe em branco.', 'info', 2500); ta.focus(); return; }
      if (i < SIM.length - 1) { st.i++; save(); render(); $('#simulador').scrollIntoView({ behavior: 'smooth', block: 'start' }); } else { st.done = true; save(); render(); }
    });
    $('#simSpeak').addEventListener('click', () => {
      if (!('speechSynthesis' in window)) { O.toast('Leitura em voz alta indisponível neste navegador', '', 'info'); return; }
      speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(SIM[i]); u.lang = 'pt-BR'; speechSynthesis.speak(u);
    });
    const mic = $('#simMic');
    if (mic) mic.addEventListener('click', () => {
      if (rec) { stopRec(); mic.setAttribute('aria-pressed', 'false'); mic.innerHTML = `${icon('mic')}Responder falando`; return; }
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      try {
        rec = new SR(); rec.lang = 'pt-BR'; rec.continuous = true; rec.interimResults = false;
        const base = ta.value ? ta.value.trim() + ' ' : '';
        let said = '';
        rec.onresult = (e) => { for (let k = e.resultIndex; k < e.results.length; k++) if (e.results[k].isFinal) said += e.results[k][0].transcript + ' '; ta.value = base + said.trim(); ta.dispatchEvent(new Event('input')); };
        rec.onerror = () => { O.toast('Não foi possível usar o microfone', 'Verifique a permissão do navegador.', 'error'); };
        rec.onend = () => { rec = null; mic.setAttribute('aria-pressed', 'false'); mic.innerHTML = `${icon('mic')}Responder falando`; };
        rec.start(); mic.setAttribute('aria-pressed', 'true'); mic.innerHTML = `${icon('stop')}Parar gravação`; if (!timer) startTimer();
      } catch (e) { rec = null; O.toast('Reconhecimento de voz indisponível', '', 'info'); }
    });
  }
  function startTimer() {
    timer = setInterval(() => { secs++; const el = $('#simTime'); if (!el) return stopTimer(); el.textContent = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`; if (secs === 150) O.toast('Atenção ao tempo', 'Respostas acima de 2 minutos tendem a perder o foco.', 'info', 3000); }, 1000);
  }
  function fbHTML(r) {
    return `<div class="flex items-center gap-2 mb-1"><span class="score-pill" style="color:${r.score >= 70 ? 'var(--success)' : r.score >= 45 ? 'var(--warning)' : 'var(--danger)'}">${r.score}</span><span class="text-muted text-sm">de 100</span></div>
      <ul class="feedback-list">${r.checks.map((c) => `<li class="${c.ok ? 'ok' : 'no'}">${icon(c.ok ? 'check' : 'alert')}<span>${esc(c.msg)}</span></li>`).join('')}</ul>`;
  }
  function showFeedback(text) {
    if (!text.trim()) { O.toast('Escreva sua resposta antes de avaliar', '', 'info', 2000); return; }
    $('#simFb').innerHTML = `<div class="sim-result" role="status">${fbHTML(evaluate(text))}</div>`;
  }
  function renderSummary() {
    const rs = st.answers.map(evaluate);
    const avg = Math.round(rs.reduce((s, r) => s + r.score, 0) / rs.length);
    const tools = O.store.get('tools', {}) || {}; tools.entrevista = avg; O.store.set('tools', tools);
    $('#simBadge').textContent = 'Concluída';
    const msg = avg >= 75 ? 'Excelente! Suas respostas estão bem estruturadas. Continue praticando com vagas específicas.' : avg >= 50 ? 'Bom começo! Reforce exemplos concretos e resultados para deixar suas respostas mais fortes.' : 'Continue praticando: use a estrutura contexto → situação → ação → resultado e inclua exemplos reais.';
    $('#simApp').innerHTML = `
      <div class="flex items-center gap-3 mb-3 wrap"><span class="score-pill" style="font-size:2.4rem">${avg}</span><div><strong>Pontuação média</strong><p class="text-sm text-muted mb-0">${msg}</p></div></div>
      <div class="accordion" id="simRes">${rs.map((r, k) => `<div class="acc-item"><h3 style="margin:0;font-size:inherit"><button type="button" class="acc-btn" aria-expanded="false" aria-controls="sr-${k}"><span>${k + 1}. ${esc(SIM[k])} <span class="badge ${r.score >= 70 ? 'badge-success' : r.score >= 45 ? 'badge-warning' : 'badge-danger'}" style="margin-left:6px">${r.score}</span></span>${icon('down')}</button></h3>
        <div class="acc-panel" id="sr-${k}" hidden><p class="text-sm" style="white-space:pre-wrap;background:var(--bg-subtle);padding:12px;border-radius:8px">${esc(st.answers[k]) || '<em>Sem resposta</em>'}</p>${fbHTML(r)}</div></div>`).join('')}</div>
      <div class="flex gap-2 wrap mt-3"><button type="button" class="btn" id="simRestart">${icon('refresh')}Refazer simulação</button><a class="btn btn-outline" href="vagas.html">Buscar vagas</a></div>`;
    O.bindAccordion($('#simRes'));
    $('#simRestart').addEventListener('click', async () => {
      if (!(await O.confirm({ title: 'Refazer simulação?', text: 'Suas respostas atuais serão apagadas.', confirmText: 'Refazer' }))) return;
      st = { i: 0, answers: SIM.map(() => ''), done: false }; save(); render();
    });
  }
  render();
  if (location.hash === '#simulador') setTimeout(() => $('#simulador').scrollIntoView(), 50);
})();
