/* Configurações da conta */
(function () {
  const O = window.Orbis; const { $, $$, esc } = O;
  if (!O.requireAuth()) return;
  O.renderDashNav('config');
  O.bindPasswordToggle();
  let u = O.user();

  // E-mail
  const ef = $('#emailForm'); ef.email.value = u.email;
  ef.addEventListener('submit', async (e) => {
    e.preventDefault();
    const ok = O.validate(ef, { email: (v) => (!O.isEmail(v) ? 'Digite um e-mail válido.' : v.toLowerCase() === u.email ? 'Este já é o seu e-mail atual.' : ''), password: (v) => (!v ? 'Confirme com sua senha.' : '') });
    if (!ok) return;
    if (!(await O.checkPassword(O.user(), ef.password.value))) { O.fieldError(ef.password, 'Senha incorreta.'); return; }
    try { O.changeEmail(ef.email.value); u = O.user(); ef.password.value = ''; O.toast('E-mail atualizado', `Agora você entra com ${esc(u.email)}.`); }
    catch (err) { O.fieldError(ef.email, err.message); }
  });

  // Senha
  const pf = $('#pwForm');
  const pwRules = {
    current: (v) => (!v ? 'Informe sua senha atual.' : ''),
    password: (v) => { const r = O.passwordRules(v); return !(r.len && r.upper && r.lower && r.num && r.special) ? 'A nova senha não atende aos requisitos.' : v === pf.current.value ? 'A nova senha deve ser diferente da atual.' : ''; },
    password2: (v) => (v !== pf.password.value ? 'As senhas não coincidem.' : '')
  };
  O.liveValidate(pf, pwRules);
  pf.addEventListener('submit', async (e) => {
    e.preventDefault(); if (!O.validate(pf, pwRules)) return;
    if (!(await O.checkPassword(O.user(), pf.current.value))) { O.fieldError(pf.current, 'Senha atual incorreta.'); pf.current.focus(); return; }
    await O.setPassword(O.user().email, pf.password.value); pf.reset();
    O.notify('Senha alterada', 'A senha da sua conta foi alterada. Se não foi você, entre em contato conosco.', 'lock', 'configuracoes.html');
    O.toast('Senha alterada com sucesso');
  });

  // Preferências
  const PREFS = [
    ['emailJobs', 'Vagas recomendadas por e-mail', 'Receba vagas compatíveis com o seu perfil.'],
    ['emailApps', 'Atualizações de candidaturas', 'Seja avisado(a) quando o status de uma candidatura mudar.'],
    ['newsletter', 'Newsletter de carreira', 'Dicas, conteúdos e eventos uma vez por semana.'],
    ['profileVisible', 'Perfil visível para empresas', 'Permite que recrutadores encontrem seu perfil na busca de talentos.']
  ];
  $('#prefs').innerHTML = PREFS.map(([k, t, d]) => `<div class="settings-row"><div><h4>${t}</h4><p>${d}</p></div><label class="switch"><input type="checkbox" data-pref="${k}" ${u.prefs[k] ? 'checked' : ''}><span class="track"></span><span class="sr-only">${t}</span></label></div>`).join('');
  $('#prefs').addEventListener('change', (e) => {
    const k = e.target.dataset.pref; if (!k) return;
    O.updateUser((x) => { x.prefs[k] = e.target.checked; });
    O.toast('Preferência salva', '', 'success', 1800);
  });

  // Tema
  const curTheme = () => { try { return localStorage.getItem('orbis.theme') || 'system'; } catch (e) { return 'system'; } };
  const paint = () => $$('[data-theme-opt]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.themeOpt === curTheme()));
  $('#themeSeg').addEventListener('click', (e) => {
    const b = e.target.closest('[data-theme-opt]'); if (!b) return;
    const v = b.dataset.themeOpt;
    if (v === 'system') { localStorage.removeItem('orbis.theme'); document.documentElement.dataset.theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; }
    else { localStorage.setItem('orbis.theme', v); document.documentElement.dataset.theme = v; }
    const tt = $('#themeToggle'); if (tt) tt.innerHTML = O.icon(document.documentElement.dataset.theme === 'dark' ? 'sun' : 'moon');
    paint();
  });
  paint();

  // Dados
  $('#exportBtn').addEventListener('click', () => {
    const data = Object.assign({}, O.user()); delete data.passwordHash; delete data.salt;
    const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), account: data }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'orbis-meus-dados.json'; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    O.toast('Arquivo gerado', 'O download de orbis-meus-dados.json foi iniciado.');
  });
  $('#clearBtn').addEventListener('click', async () => {
    if (!(await O.confirm({ title: 'Limpar histórico?', text: 'Suas notificações e vagas vistas recentemente serão removidas.', confirmText: 'Limpar' }))) return;
    O.updateUser((x) => { x.notifications = []; }); O.store.remove('recentJobs'); O.renderNotifications(); O.toast('Histórico limpo');
  });
  $('#deleteBtn').addEventListener('click', () => {
    const { el, close } = O.modal({
      title: 'Excluir conta permanentemente', size: 'sm',
      body: `<p class="text-muted">Todos os seus dados serão apagados: perfil, currículo, candidaturas e vagas salvas.</p><div class="field"><label for="delConfirm">Digite <strong>EXCLUIR</strong> para confirmar</label><input class="input" id="delConfirm" autocomplete="off"></div>`,
      footer: '<button class="btn btn-outline" data-close>Cancelar</button><button class="btn btn-danger" data-ok disabled>Excluir minha conta</button>'
    });
    const inp = $('#delConfirm', el); const ok = $('[data-ok]', el);
    inp.addEventListener('input', () => { ok.disabled = inp.value.trim().toUpperCase() !== 'EXCLUIR'; });
    ok.addEventListener('click', () => { O.deleteAccount(); close(); O.flash('Conta excluída', 'Seus dados foram removidos. Sentiremos sua falta!', 'info'); location.href = 'index.html'; });
  });
})();
