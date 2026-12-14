/* Trilha de desenvolvimento de habilidades */
(function () {
  const O = window.Orbis; const { $, $$, esc, norm, icon } = O;
  const SKILLS = [
 {
  "id": "comunicacao-profissional",
  "category": "comunicacao",
  "name": "Comunicação profissional",
  "level": "basico",
  "desc": "Estruture ideias com clareza e adapte sua comunicação a diferentes públicos.",
  "detail": {
   "why": "Uma comunicação clara evita retrabalho e mal-entendidos, e fortalece sua imagem profissional.",
   "how": "Pratique resumir suas ideias em poucas frases antes de falar ou escrever, e peça feedback sobre sua clareza.",
   "tip": "Antes de enviar uma mensagem importante, releia pensando: a pessoa que vai ler tem todo o contexto que eu tenho?"
  }
 },
 {
  "id": "oratoria",
  "category": "comunicacao",
  "name": "Oratória",
  "level": "intermediario",
  "desc": "Desenvolva confiança e fluência para se expressar em apresentações e reuniões.",
  "detail": {
   "why": "Falar bem em público aumenta sua confiança e abre espaço para liderança e reconhecimento.",
   "how": "Grave-se falando sobre um tema e assista depois, ou pratique pequenas apresentações no dia a dia.",
   "tip": "Respire fundo antes de comecar e fale um pouco mais devagar do que parece necessario."
  }
 },
 {
  "id": "escrita-profissional",
  "category": "comunicacao",
  "name": "Escrita profissional",
  "level": "basico",
  "desc": "Escreva e-mails, relatórios e mensagens de forma clara e objetiva.",
  "detail": {
   "why": "E-mails e relatórios bem escritos economizam tempo e reduzem ruídos na comunicação com colegas e clientes.",
   "how": "Estruture seus textos com início (contexto), meio (informação principal) e fim (próximos passos).",
   "tip": "Releia sempre antes de enviar e corte frases que não agregam informação."
  }
 },
 {
  "id": "organizacao",
  "category": "gestao",
  "name": "Organização",
  "level": "basico",
  "desc": "Estruture tarefas e prioridades para manter o controle da sua rotina.",
  "detail": {
   "why": "Manter tarefas organizadas reduz o estresse e evita que prazos importantes sejam esquecidos.",
   "how": "Liste suas tarefas diárias por prioridade e revise a lista no início e no fim do dia.",
   "tip": "Use uma regra simples: se leva menos de 2 minutos, faça na hora."
  }
 },
 {
  "id": "gestao-do-tempo",
  "category": "gestao",
  "name": "Gestão do tempo",
  "level": "intermediario",
  "desc": "Planeje seu tempo com foco no que realmente importa.",
  "detail": {
   "why": "Saber priorizar o que é importante evita a sensação de estar sempre correndo atrás do prazo.",
   "how": "Separe blocos de tempo no seu dia para as tarefas que exigem mais concentração.",
   "tip": "Evite abrir e-mail ou redes sociais logo ao começar uma tarefa importante."
  }
 },
 {
  "id": "produtividade",
  "category": "gestao",
  "name": "Produtividade",
  "level": "intermediario",
  "desc": "Elimine distrações e aumente sua entrega com métodos práticos.",
  "detail": {
   "why": "Produtividade não é fazer mais coisas, e sim entregar o que realmente importa com menos esforço desperdiçado.",
   "how": "Elimine distrações durante blocos de foco e revise periodicamente o que consome seu tempo sem necessidade.",
   "tip": "Experimente 25 minutos de foco seguidos de uma pequena pausa."
  }
 },
 {
  "id": "planejamento",
  "category": "gestao",
  "name": "Planejamento",
  "level": "basico",
  "desc": "Defina metas claras e organize os passos para alcançá-las.",
  "detail": {
   "why": "Planejar seus passos evita retrabalho e ajuda a enxergar com clareza o caminho até um objetivo.",
   "how": "Divida metas grandes em etapas menores com prazos realistas.",
   "tip": "Revise seu plano semanalmente e ajuste o que não estiver funcionando."
  }
 },
 {
  "id": "lideranca",
  "category": "gestao",
  "name": "Liderança",
  "level": "avancado",
  "desc": "Inspire e oriente equipes rumo a resultados consistentes.",
  "detail": {
   "why": "Boas lideranças criam equipes mais engajadas e resultados mais consistentes ao longo do tempo.",
   "how": "Pratique ouvir sua equipe antes de decidir e dê feedback claro e frequente.",
   "tip": "Reconheça publicamente um bom trabalho — isso motiva mais do que parece."
  }
 },
 {
  "id": "trabalho-em-equipe",
  "category": "relacionamento",
  "name": "Trabalho em equipe",
  "level": "basico",
  "desc": "Colabore de forma efetiva, unindo pessoas em torno de um objetivo comum.",
  "detail": {
   "why": "Empresas valorizam profissionais que somam com o grupo, não apenas resultados individuais.",
   "how": "Esteja aberto a ideias diferentes das suas e comunique dificuldades cedo, antes que virem problemas.",
   "tip": "Pergunte 'como posso ajudar?' quando perceber um colega sobrecarregado."
  }
 },
 {
  "id": "inteligencia-emocional",
  "category": "relacionamento",
  "name": "Inteligência emocional",
  "level": "intermediario",
  "desc": "Lide com estresse e desafios profissionais de forma mais equilibrada.",
  "detail": {
   "why": "Lidar bem com pressão e emoções evita conflitos desnecessários e melhora suas relações no trabalho.",
   "how": "Perceba o que sente antes de reagir e busque entender o ponto de vista da outra pessoa.",
   "tip": "Antes de responder algo no calor do momento, respire e conte até 5."
  }
 },
 {
  "id": "curriculo",
  "category": "carreira",
  "name": "Currículo",
  "level": "basico",
  "desc": "Construa um currículo claro, objetivo e alinhado ao mercado.",
  "detail": {
   "why": "Um currículo claro é muitas vezes o primeiro contato entre você e uma oportunidade — ele precisa comunicar bem em poucos segundos.",
   "how": "Destaque resultados e responsabilidades reais, e adapte o currículo para cada vaga.",
   "tip": "Evite textos genéricos demais; seja específico sobre o que você fez."
  }
 },
 {
  "id": "entrevistas",
  "category": "carreira",
  "name": "Entrevistas",
  "level": "intermediario",
  "desc": "Prepare-se para responder com confiança nos processos seletivos.",
  "detail": {
   "why": "Uma boa entrevista mostra não só sua experiência, mas como você pensa e se comunica sob pressão.",
   "how": "Treine respostas para perguntas comuns e prepare exemplos reais de situações que viveu.",
   "tip": "Chegue com 2 ou 3 perguntas prontas para fazer ao entrevistador."
  }
 },
 {
  "id": "linkedin",
  "category": "carreira",
  "name": "LinkedIn",
  "level": "basico",
  "desc": "Fortaleça seu perfil e sua presença profissional online.",
  "detail": {
   "why": "Um perfil profissional bem cuidado aumenta suas chances de ser encontrado por recrutadores.",
   "how": "Mantenha experiências atualizadas e escreva um resumo claro sobre o que você busca.",
   "tip": "Interaja com publicações da sua área — isso aumenta sua visibilidade."
  }
 },
 {
  "id": "networking",
  "category": "carreira",
  "name": "Networking",
  "level": "intermediario",
  "desc": "Construa e mantenha relações profissionais relevantes.",
  "detail": {
   "why": "Muitas oportunidades surgem por indicação ou conexão, não apenas por candidaturas formais.",
   "how": "Mantenha contato genuíno com colegas e ex-colegas, sem esperar retorno imediato.",
   "tip": "Comece pequeno: reconecte com uma pessoa por semana."
  }
 },
 {
  "id": "negociacao",
  "category": "carreira",
  "name": "Negociação",
  "level": "avancado",
  "desc": "Conduza conversas difíceis e chegue a acordos favoráveis para ambas as partes.",
  "detail": {
   "why": "Saber negociar ajuda tanto em propostas de trabalho quanto em decisões do dia a dia com colegas e fornecedores.",
   "how": "Prepare-se com dados antes de negociar e escute mais do que fale no início da conversa.",
   "tip": "Nunca aceite ou recuse uma proposta importante na hora; peça um tempo para pensar."
  }
 },
 {
  "id": "ferramentas-digitais",
  "category": "tecnologia",
  "name": "Ferramentas digitais",
  "level": "basico",
  "desc": "Domine ferramentas essenciais para o dia a dia profissional.",
  "detail": {
   "why": "Dominar as ferramentas do dia a dia aumenta sua produtividade e reduz erros no trabalho.",
   "how": "Explore atalhos e funções básicas das ferramentas que já usa antes de aprender novas.",
   "tip": "Reserve 15 minutos por semana para aprender um recurso novo de uma ferramenta que já usa."
  }
 },
 {
  "id": "organizacao-de-arquivos",
  "category": "tecnologia",
  "name": "Organização de arquivos",
  "level": "basico",
  "desc": "Mantenha documentos e informações organizados e acessíveis.",
  "detail": {
   "why": "Arquivos bem organizados economizam tempo e evitam perda de informações importantes.",
   "how": "Crie uma estrutura simples de pastas e nomeie arquivos de forma padronizada.",
   "tip": "Revise e limpe suas pastas periodicamente, não deixe acumular."
  }
 },
 {
  "id": "seguranca-digital",
  "category": "tecnologia",
  "name": "Segurança digital",
  "level": "intermediario",
  "desc": "Proteja seus dados e informações no ambiente digital.",
  "detail": {
   "why": "Proteger seus dados evita prejuízos pessoais e profissionais, especialmente em ambientes de trabalho remoto.",
   "how": "Use senhas diferentes para cada serviço e ative a autenticação em duas etapas sempre que possível.",
   "tip": "Desconfie de links e anexos inesperados, mesmo de contatos conhecidos."
  }
 },
 {
  "id": "programacao",
  "category": "tecnologia",
  "name": "Programação",
  "level": "avancado",
  "desc": "Compreenda lógica de programação e ferramentas de desenvolvimento.",
  "detail": {
   "why": "Entender lógica de programação abre portas em áreas de tecnologia e ajuda a automatizar tarefas repetitivas.",
   "how": "Comece com pequenos projetos práticos em vez de tentar aprender toda a teoria de uma vez.",
   "tip": "Pratique um pouco todos os dias — consistência importa mais que sessões longas e raras."
  }
 },
 {
  "id": "design",
  "category": "tecnologia",
  "name": "Design",
  "level": "intermediario",
  "desc": "Aplique princípios visuais para comunicar ideias de forma clara e atraente.",
  "detail": {
   "why": "Boas escolhas visuais ajudam suas ideias a serem compreendidas e lembradas com mais facilidade.",
   "how": "Estude princípios básicos como hierarquia, espaçamento e contraste antes de partir para ferramentas.",
   "tip": "Observe designs que você admira e tente entender por que eles funcionam."
  }
 }
];
  const CATS = { all: 'Todas', comunicacao: 'Comunicação', gestao: 'Gestão', relacionamento: 'Relacionamento', carreira: 'Carreira', tecnologia: 'Tecnologia' };
  const CAT_ICON = { comunicacao: 'chat', gestao: 'clipboard', relacionamento: 'users', carreira: 'rocket', tecnologia: 'code' };
  const LEVEL = { basico: ['Básico', 'badge-success'], intermediario: ['Intermediário', 'badge-warning'], avancado: ['Avançado', 'badge-primary'] };
  const LINKS = { curriculo: ['curriculo.html', 'Gerar meu currículo'], entrevistas: ['preparacao-entrevistas.html', 'Treinar no simulador'], 'trabalho-em-equipe': ['conteudos.html', 'Ver conteúdos relacionados'] };
  let cat = 'all'; let q = '';

  // plano: { id: 'doing' | 'done' }
  const getPlan = () => O.store.get('skillPlan', {}) || {};
  const setPlan = (p) => {
    O.store.set('skillPlan', p);
    const ids = Object.keys(p); const done = ids.filter((k) => p[k] === 'done').length;
    const tools = O.store.get('tools', {}) || {}; tools.habilidades = ids.length ? Math.round((done / ids.length) * 100) : 0; O.store.set('tools', tools);
  };

  $('#catChips').innerHTML = Object.entries(CATS).map(([k, v]) => `<button type="button" class="chip${k === 'all' ? ' active' : ''}" data-cat="${k}" aria-pressed="${k === 'all'}">${v}</button>`).join('');

  function card(s) {
    const st = getPlan()[s.id];
    const [lv, cls] = LEVEL[s.level];
    const link = LINKS[s.id];
    return `<article class="card skill-card${st === 'done' ? ' is-done' : ''}" data-skill="${s.id}">
      <div class="flex justify-between items-center mb-2"><span class="icon-box sm">${icon(CAT_ICON[s.category])}</span><span class="flex gap-2 items-center">${st === 'done' ? `<span class="badge badge-success">${icon('check')}Concluída</span>` : st ? '<span class="badge">No plano</span>' : ''}<span class="badge ${cls}">${lv}</span></span></div>
      <h3 class="h5" style="margin:0 0 4px">${esc(s.name)}</h3>
      <p class="text-sm text-muted">${esc(s.desc)}</p>
      <details class="skill-more"><summary>Como desenvolver</summary>
        <p class="text-sm"><strong>Por que importa:</strong> ${esc(s.detail.why)}</p>
        <p class="text-sm"><strong>Como praticar:</strong> ${esc(s.detail.how)}</p>
        <p class="text-sm mb-0"><strong>Dica:</strong> ${esc(s.detail.tip)}</p>
        ${link ? `<p class="mb-0 mt-2"><a class="link-arrow text-sm" href="${link[0]}">${link[1]} ${icon('arrow')}</a></p>` : ''}
      </details>
      <div class="flex gap-2 mt-2 wrap">${st
        ? `<button type="button" class="btn btn-sm ${st === 'done' ? 'btn-outline' : ''}" data-act="toggle" data-id="${s.id}">${st === 'done' ? icon('refresh') + 'Reabrir' : icon('check') + 'Marcar como concluída'}</button><button type="button" class="btn btn-sm btn-ghost" data-act="remove" data-id="${s.id}">Remover</button>`
        : `<button type="button" class="btn btn-sm btn-outline" data-act="add" data-id="${s.id}">${icon('plus')}Adicionar ao plano</button>`}</div>
    </article>`;
  }

  function render() {
    const list = SKILLS.filter((s) => (cat === 'all' || s.category === cat) && (!q || norm(s.name + ' ' + s.desc).includes(q)));
    $('#habGrid').innerHTML = list.length ? list.map(card).join('') : `<div style="grid-column:1/-1">${O.emptyState('search', 'Nenhuma habilidade encontrada', 'Tente outro termo ou categoria.')}</div>`;
    renderPlan();
  }

  function renderPlan() {
    const p = getPlan(); const ids = Object.keys(p).filter((id) => SKILLS.some((s) => s.id === id));
    const done = ids.filter((k) => p[k] === 'done').length;
    const pct = ids.length ? Math.round((done / ids.length) * 100) : 0;
    $('#planRing').innerHTML = `<svg viewBox="0 0 36 36" width="64" height="64" role="img" aria-label="${pct}% do plano concluído"><circle cx="18" cy="18" r="15.9" fill="none" stroke="var(--border)" stroke-width="3"/><circle cx="18" cy="18" r="15.9" fill="none" stroke="var(--primary)" stroke-width="3" stroke-linecap="round" pathLength="100" stroke-dasharray="${pct} 100" transform="rotate(-90 18 18)"/><text x="18" y="21" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor">${pct}%</text></svg>`;
    $('#planTxt').textContent = ids.length ? `${done} de ${ids.length} habilidades concluídas` : 'Adicione habilidades ao plano para acompanhar seu progresso.';
    $('#planList').innerHTML = ids.map((id) => { const s = SKILLS.find((x) => x.id === id); return `<li class="${p[id] === 'done' ? 'done' : ''}">${icon(p[id] === 'done' ? 'check' : 'target')}<span>${esc(s.name)}</span></li>`; }).join('');
  }

  $('#habGrid').addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const p = getPlan(); const id = b.dataset.id; const s = SKILLS.find((x) => x.id === id);
    if (b.dataset.act === 'add') { p[id] = 'doing'; O.toast('Adicionada ao plano', s.name, 'success', 2200); }
    if (b.dataset.act === 'remove') delete p[id];
    if (b.dataset.act === 'toggle') { p[id] = p[id] === 'done' ? 'doing' : 'done'; if (p[id] === 'done') O.toast('Habilidade concluída!', `Parabéns por desenvolver ${s.name}.`, 'success', 2500); }
    setPlan(p);
    // atualiza só o cartão clicado e mantém o foco
    const art = b.closest('.skill-card'); const open = art.querySelector('details').open;
    const tmp = document.createElement('div'); tmp.innerHTML = card(s);
    const nart = tmp.firstElementChild; nart.querySelector('details').open = open;
    art.replaceWith(nart);
    const nb = $('[data-act]', nart); if (nb) nb.focus();
    renderPlan();
  });

  $('#catChips').addEventListener('click', (e) => {
    const b = e.target.closest('[data-cat]'); if (!b) return;
    cat = b.dataset.cat;
    $$('#catChips .chip').forEach((c) => { c.setAttribute('aria-pressed', String(c === b)); });
    render();
  });
  $('#habQ').addEventListener('input', O.debounce((e) => { q = norm(e.target.value.trim()); render(); }, 150));
  render();
})();
