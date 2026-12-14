(function () {
  const O = window.Orbis; const { $, $$, esc } = O;
  $$('[data-jelly]').forEach((el) => { el.outerHTML = O.jellyfish('jelly'); });

  // Mensal / anual
  $('#billing').addEventListener('change', (e) => {
    $$('[data-price]').forEach((el) => {
      const base = +el.dataset.price; const annual = e.target.checked;
      el.innerHTML = `R$ ${annual ? Math.round(base * 0.8) : base}<small>/mês${annual ? ', cobrado anualmente' : ''}</small>`;
    });
  });
  $$('[data-plan]').forEach((a) => a.addEventListener('click', () => { $('#bPlan').value = a.dataset.plan; }));

  $('#bizFaq').innerHTML = O.accordionHTML([
    { q: 'Quanto tempo leva para publicar uma vaga?', a: 'Depois da ativação da conta, publicar uma vaga leva menos de 5 minutos. A vaga fica visível imediatamente para os candidatos.' },
    { q: 'Posso cancelar a qualquer momento?', a: 'Sim. Os planos não têm fidelidade. No plano anual, o valor proporcional não utilizado é devolvido.' },
    { q: 'Como funciona o índice de compatibilidade?', a: 'Comparamos as habilidades, áreas de interesse, cidade e nível de experiência do candidato com os requisitos da vaga e geramos uma nota de 0 a 100%.' },
    { q: 'A Orbis cobra algo dos candidatos?', a: 'Não. A plataforma é 100% gratuita para candidatos, e é proibido cobrar qualquer taxa de quem se candidata.' }
  ], 'bfaq');
  O.bindAccordion($('#bizFaq'));

  // Formulário comercial
  const f = $('#leadForm');
  O.maskPhone(f.phone);
  f.cnpj.addEventListener('input', () => {
    const d = f.cnpj.value.replace(/\D/g, '').slice(0, 14);
    f.cnpj.value = d.replace(/^(\d{2})(\d)/, '$1.$2').replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3').replace(/\.(\d{3})(\d)/, '.$1/$2').replace(/(\d{4})(\d)/, '$1-$2');
  });
  function validCnpj(v) {
    const c = v.replace(/\D/g, '');
    if (c.length !== 14 || /^(\d)\1+$/.test(c)) return false;
    const calc = (len) => { let sum = 0; let pos = len - 7; for (let i = len; i >= 1; i--) { sum += +c.charAt(len - i) * pos--; if (pos < 2) pos = 9; } const r = sum % 11; return r < 2 ? 0 : 11 - r; };
    return calc(12) === +c.charAt(12) && calc(13) === +c.charAt(13);
  }
  const rules = {
    company: (v) => (v.length < 2 ? 'Informe o nome da empresa.' : ''),
    cnpj: (v) => (!validCnpj(v) ? 'CNPJ inválido. Confira os números.' : ''),
    size: (v) => (!v ? 'Selecione o porte da empresa.' : ''),
    name: (v) => (v.length < 3 ? 'Informe seu nome.' : ''),
    email: (v) => (!O.isEmail(v) ? 'Digite um e-mail válido.' : ''),
    phone: (v) => (!O.validPhone(v) ? 'Telefone inválido.' : ''),
    consent: (v) => (!v ? 'É necessário concordar para continuar.' : '')
  };
  O.liveValidate(f, rules);
  f.addEventListener('submit', async (e) => {
    e.preventDefault(); if (!O.validate(f, rules)) return;
    const btn = $('button[type=submit]', f); O.setLoading(btn, true, 'Enviando...'); await O.wait(700);
    const leads = O.store.get('leads', []);
    const protocol = 'EMP-' + Date.now().toString().slice(-6);
    leads.push({ protocol, company: f.company.value, cnpj: f.cnpj.value, size: f.size.value, name: f.name.value, role: f.role.value, email: f.email.value, phone: f.phone.value, plan: f.plan.value, message: f.message.value, date: new Date().toISOString() });
    O.store.set('leads', leads);
    f.innerHTML = `<div class="text-center" style="padding:24px 0"><div class="icon-box" style="margin:0 auto 16px;width:64px;height:64px;border-radius:50%;background:var(--success-bg);color:var(--success)">${O.icon('check')}</div><h3>Solicitação recebida!</h3><p class="text-muted">Obrigado, ${esc(leads[leads.length - 1].name.split(' ')[0])}. Nossa equipe comercial entrará em contato em até 1 dia útil pelo e-mail <strong>${esc(leads[leads.length - 1].email)}</strong>.</p><p class="text-sm text-subtle">Protocolo: ${protocol}</p></div>`;
  });
})();
