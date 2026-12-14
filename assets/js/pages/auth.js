/* Login, cadastro e recuperação de senha */
(function () {
  const O = window.Orbis; const { $, $$, esc, icon } = O;
  const page = document.body.dataset.page;
  $$('[data-jelly]').forEach((el) => { el.outerHTML = O.jellyfish('jelly'); });
  O.bindPasswordToggle();

  // Destino seguro após login (apenas páginas internas)
  const rawNext = O.params().get('next') || '';
  const next = /^[a-z0-9-]+\.html([?#][^\s]*)?$/i.test(rawNext) && !/^(login|cadastro|recuperar-senha)\.html/.test(rawNext) ? rawNext : '';
  if (next) $$('[data-keep-next]').forEach((a) => { a.href += '?next=' + encodeURIComponent(next); });
  const go = (fallback) => { location.href = next || fallback; };

  const alertBox = (msg, type = 'danger') => { $('#authAlert').innerHTML = msg ? `<div class="alert alert-${type} mb-3" role="alert">${icon(type === 'danger' ? 'alert' : 'checkCircle')}<p>${msg}</p></div>` : ''; };
  const pwMsg = (v) => { const r = O.passwordRules(v); return !v ? 'Crie uma senha.' : !(r.len && r.upper && r.lower && r.num && r.special) ? 'A senha não atende a todos os requisitos.' : ''; };

  if ((page === 'login' || page === 'cadastro') && O.isLogged() && !(page === 'cadastro' && sessionStorage.getItem('orbis.signupStep'))) { go('painel.html'); return; }

  /* ---------------- LOGIN ---------------- */
  if (page === 'login') {
    const f = $('#loginForm');
    const rules = { email: (v) => (!v ? 'Informe seu e-mail.' : !O.isEmail(v) ? 'Digite um e-mail válido.' : ''), password: (v) => (!v ? 'Informe sua senha.' : '') };
    O.liveValidate(f, rules);
    let attempts = 0;
    f.addEventListener('submit', async (e) => {
      e.preventDefault(); alertBox('');
      if (!O.validate(f, rules)) return;
      if (attempts >= 5) { alertBox('Muitas tentativas. Aguarde alguns segundos e tente novamente, ou <a href="recuperar-senha.html">recupere sua senha</a>.'); return; }
      const btn = $('button[type=submit]', f); O.setLoading(btn, true, 'Entrando...');
      try {
        await O.wait(450);
        const u = await O.login(f.email.value, f.password.value, f.remember.checked);
        O.flash(`Olá, ${u.name.split(' ')[0]}!`, 'Que bom ter você de volta.');
        go('painel.html');
      } catch (err) {
        attempts++; if (attempts >= 5) setTimeout(() => { attempts = 0; }, 30000);
        O.setLoading(btn, false); alertBox(esc(err.message) + (attempts >= 2 ? ' <a href="recuperar-senha.html">Esqueceu a senha?</a>' : ''));
        f.password.value = ''; f.password.focus();
      }
    });
    $('#demoBtn').addEventListener('click', async (e) => {
      O.setLoading(e.currentTarget, true, 'Preparando conta...');
      await O.loginDemo(); await O.wait(400);
      O.flash('Bem-vindo(a) à demonstração!', 'Explore o painel, candidaturas e o perfil de exemplo.');
      go('painel.html');
    });
  }

  /* ---------------- CADASTRO ---------------- */
  if (page === 'cadastro') {
    const f = $('#signupForm');
    O.maskPhone(f.phone);
    const s1 = $('[data-step="1"]'); const s2 = $('[data-step="2"]');
    const rules = {
      name: (v) => (v.length < 3 ? 'Informe seu nome completo.' : !/\s/.test(v) ? 'Informe nome e sobrenome.' : /[0-9@#$%]/.test(v) ? 'O nome não deve conter números ou símbolos.' : ''),
      email: (v) => (!v ? 'Informe seu e-mail.' : !O.isEmail(v) ? 'Digite um e-mail válido.' : O.userExists(v) ? 'Já existe uma conta com este e-mail.' : ''),
      phone: (v) => (!O.validPhone(v) ? 'Informe um celular válido com DDD.' : ''),
      password: pwMsg,
      password2: (v) => (!v ? 'Confirme sua senha.' : v !== f.password.value ? 'As senhas não coincidem.' : ''),
      terms: (v) => (!v ? 'É necessário aceitar os termos para continuar.' : '')
    };
    O.liveValidate(f, rules);
    f.password.addEventListener('input', () => {
      const r = O.passwordRules(f.password.value); const n = Object.values(r).filter(Boolean).length;
      $$('#pwRules li').forEach((li) => li.classList.toggle('ok', r[li.dataset.r]));
      const bar = $('#pwBar'); bar.style.width = (n / 5) * 100 + '%';
      bar.style.background = n <= 2 ? 'var(--danger)' : n <= 4 ? 'var(--warning)' : 'var(--success)';
      if (f.password2.dataset.touched) O.fieldError(f.password2, rules.password2(f.password2.value));
    });

    // Áreas de interesse
    const areas = [...new Set(O.data.jobs.map((j) => j.area))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
    $('#interestChips').innerHTML = areas.map((a) => `<button type="button" aria-pressed="false" data-area="${esc(a)}">${esc(a)}</button>`).join('');
    $('#interestChips').addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      const on = b.getAttribute('aria-pressed') !== 'true';
      if (on && $$('#interestChips [aria-pressed=true]').length >= 5) { O.toast('Máximo de 5 áreas', 'Desmarque uma área para escolher outra.', 'info', 2500); return; }
      b.setAttribute('aria-pressed', on);
    });

    const showStep2 = () => {
      s1.hidden = true; s2.hidden = false; $$('.stepper span')[1].classList.add('on');
      $('#stepTitle').textContent = 'Conte um pouco sobre você'; $('#stepSub').textContent = 'Etapa 2 de 2 — isso nos ajuda a recomendar as vagas certas.';
      f.city.focus();
    };
    if (sessionStorage.getItem('orbis.signupStep') && O.isLogged()) showStep2();

    f.addEventListener('submit', async (e) => {
      e.preventDefault(); alertBox('');
      if (!s1.hidden) {
        if (!O.validate(f, rules)) return;
        const btn = $('button[type=submit]', s1); O.setLoading(btn, true, 'Criando conta...');
        try {
          await O.wait(500);
          await O.register({ name: f.name.value, email: f.email.value, phone: f.phone.value, password: f.password.value });
          sessionStorage.setItem('orbis.signupStep', '2');
          O.setLoading(btn, false); showStep2();
        } catch (err) { O.setLoading(btn, false); alertBox(esc(err.message)); }
        return;
      }
      finish(true);
    });
    $('#skipStep').addEventListener('click', () => finish(false));
    function finish(save) {
      if (save) {
        O.updateUser((u) => {
          u.profile.city = f.city.value.trim(); u.profile.level = f.level.value;
          u.profile.interests = $$('#interestChips [aria-pressed=true]').map((b) => b.dataset.area);
          u.prefs.newsletter = f.newsletter.checked;
        });
      }
      sessionStorage.removeItem('orbis.signupStep');
      O.flash('Conta criada com sucesso! 🎉', 'Complete seu perfil para receber recomendações melhores.');
      go('painel.html');
    }
  }

  /* ---------------- RECUPERAR SENHA ---------------- */
  if (page === 'recuperar') {
    const [f1, f2, f3] = ['#r1', '#r2', '#r3'].map((s) => $(s));
    let email = ''; let code = ''; let expires = 0;
    const step = (n) => {
      [f1, f2, f3].forEach((f, i) => { f.hidden = i !== n - 1; });
      $$('.stepper span').forEach((s, i) => s.classList.toggle('on', i < n));
      const t = [['Recuperar senha', 'Informe o e-mail da sua conta para receber um código de verificação.'], ['Verifique seu e-mail', `Enviamos um código de 6 dígitos para <strong>${esc(email)}</strong>. Ele é válido por 10 minutos.`], ['Crie uma nova senha', 'Escolha uma senha forte que você não use em outros sites.']][n - 1];
      $('#rTitle').textContent = t[0]; $('#rSub').innerHTML = t[1];
      const first = $('input', [f1, f2, f3][n - 1]); if (first) first.focus();
    };
    const send = () => {
      code = String(Math.floor(100000 + Math.random() * 900000)); expires = Date.now() + 10 * 60000;
      // Ambiente de demonstração: não há servidor de e-mail, o código é exibido na tela.
      alertBox(`<strong>Ambiente de demonstração:</strong> o envio de e-mail é simulado. Seu código é <strong style="letter-spacing:.15em">${code}</strong>.`, 'success');
    };
    f1.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!O.validate(f1, { email: (v) => (!O.isEmail(v) ? 'Digite um e-mail válido.' : '') })) return;
      const btn = $('button', f1); O.setLoading(btn, true, 'Enviando...'); await O.wait(600); O.setLoading(btn, false);
      email = f1.email.value.trim().toLowerCase();
      if (!O.userExists(email)) { alertBox('Não encontramos uma conta com este e-mail. Verifique se digitou corretamente ou <a href="cadastro.html">crie uma conta</a>.'); return; }
      send(); step(2);
    });
    f2.code.addEventListener('input', () => { f2.code.value = f2.code.value.replace(/\D/g, '').slice(0, 6); });
    f2.addEventListener('submit', (e) => {
      e.preventDefault();
      const ok = O.validate(f2, { code: (v) => (v.length !== 6 ? 'O código tem 6 dígitos.' : Date.now() > expires ? 'Código expirado. Solicite um novo.' : v !== code ? 'Código incorreto.' : '') });
      if (ok) { alertBox(''); step(3); }
    });
    $('#resend').addEventListener('click', () => { send(); O.toast('Novo código enviado', '', 'success', 2500); });
    const r3 = { password: pwMsg, password2: (v) => (v !== f3.password.value ? 'As senhas não coincidem.' : '') };
    O.liveValidate(f3, r3);
    f3.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!O.validate(f3, r3)) return;
      await O.setPassword(email, f3.password.value);
      O.flash('Senha alterada!', 'Entre com a sua nova senha.');
      location.href = 'login.html' + (next ? '?next=' + encodeURIComponent(next) : '');
    });
  }
})();
