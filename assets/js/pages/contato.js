(function () {
  const O = window.Orbis; const { $, $$, esc, norm } = O;
  $('#mailLink').textContent = O.config.email; $('#mailLink').href = 'mailto:' + O.config.email;
  $('#faq').innerHTML = O.accordionHTML(O.data.faq, 'faq');
  O.bindAccordion($('#faq'));
  $('#faqSearch').addEventListener('input', () => {
    const q = norm($('#faqSearch').value); let shown = 0;
    $$('#faq .acc-item').forEach((it, i) => { const f = O.data.faq[i]; const ok = !q || norm(f.q + ' ' + f.a).includes(q); it.hidden = !ok; if (ok) shown++; });
    $('#faqEmpty').hidden = shown > 0;
  });
  if (window.matchMedia('(max-width: 960px)').matches) $('#contactGrid').style.gridTemplateColumns = '1fr';

  const f = $('#contactForm');
  const u = O.user(); if (u) { f.name.value = u.name; f.email.value = u.email; }
  const subj = O.params().get('assunto'); if (subj) f.subject.value = subj;
  f.message.addEventListener('input', () => { $('#ctCount').textContent = f.message.value.length; });
  const rules = {
    name: (v) => (v.length < 3 ? 'Informe seu nome.' : ''),
    email: (v) => (!O.isEmail(v) ? 'Digite um e-mail válido.' : ''),
    subject: (v) => (!v ? 'Selecione um assunto.' : ''),
    message: (v) => (v.length < 15 ? 'Escreva pelo menos 15 caracteres.' : ''),
    consent: (v) => (!v ? 'É necessário autorizar para enviarmos a resposta.' : '')
  };
  O.liveValidate(f, rules);
  f.addEventListener('submit', async (e) => {
    e.preventDefault(); if (!O.validate(f, rules)) return;
    const btn = $('button[type=submit]', f); O.setLoading(btn, true, 'Enviando...'); await O.wait(700);
    const protocol = 'ATD-' + Date.now().toString().slice(-6);
    const list = O.store.get('messages', []);
    list.push({ protocol, name: f.name.value, email: f.email.value, subject: f.subject.value, message: f.message.value, date: new Date().toISOString() });
    O.store.set('messages', list);
    const name = f.name.value.split(' ')[0]; const email = f.email.value;
    f.innerHTML = `<div class="text-center" style="padding:24px 0"><div class="icon-box" style="margin:0 auto 16px;width:64px;height:64px;border-radius:50%;background:var(--success-bg);color:var(--success)">${O.icon('check')}</div><h3>Mensagem enviada!</h3><p class="text-muted">Obrigado, ${esc(name)}. Responderemos em até 1 dia útil no e-mail <strong>${esc(email)}</strong>.</p><p class="text-sm text-subtle">Protocolo de atendimento: <strong>${protocol}</strong></p><a href="index.html" class="btn btn-outline mt-2">Voltar ao início</a></div>`;
    if (O.isLogged()) O.notify('Mensagem recebida', `Recebemos sua mensagem (protocolo ${protocol}). Responderemos em breve.`, 'mail', 'contato.html');
  });
})();
