/* Perfil profissional / currículo */
(function () {
  const O = window.Orbis; const D = O.data; const { $, $$, esc, icon } = O;
  if (!O.requireAuth()) return;
  O.renderDashNav('perfil');
  const root = $('#profileRoot');
  const MONTHS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  const ym = (v) => { if (!v) return ''; const [y, m] = v.split('-'); return `${MONTHS[+m - 1]}/${y}`; };
  const SKILL_SUGGEST = [...new Set(D.jobs.flatMap((j) => j.skills))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const AREAS = [...new Set(D.jobs.map((j) => j.area))].sort((a, b) => a.localeCompare(b, 'pt-BR'));

  function render() {
    const u = O.user(); const p = u.profile; const comp = O.profileCompleteness(u);
    root.innerHTML = `
      <section class="card" id="foto">
        <div class="profile-cover"></div>
        <div class="profile-head">
          <div class="avatar-edit">${O.avatarHTML(u, 'lg')}<label for="photoIn" title="Alterar foto">${icon('camera')}<span class="sr-only">Alterar foto de perfil</span></label><input type="file" id="photoIn" accept="image/png,image/jpeg,image/webp"></div>
          <div style="flex:1;min-width:220px;padding-bottom:6px"><h1 style="font-size:1.6rem;margin:0">${esc(u.name)}</h1><p class="text-muted mb-0">${esc(p.headline || 'Adicione um título profissional')}${p.city ? ' · ' + esc(p.city) : ''}</p></div>
          <div class="flex gap-2 wrap" style="padding-bottom:8px">${p.photo ? `<button class="btn btn-ghost btn-sm" id="rmPhoto">${icon('trash')}Remover foto</button>` : ''}<a href="curriculo.html" class="btn btn-outline btn-sm">${icon('printer')}Gerar currículo</a></div>
        </div>
        <div class="mt-3"><div class="flex justify-between text-sm mb-1"><span class="fw-600">Perfil ${comp.pct}% completo</span><span class="text-muted">${comp.items.filter((i) => !i.done).length ? comp.items.filter((i) => !i.done).length + ' itens pendentes' : 'Tudo certo!'}</span></div><div class="progress"><span style="width:${comp.pct}%"></span></div></div>
      </section>

      <section class="card" id="dados">
        <div class="card-head"><h2>Dados pessoais e profissionais</h2></div>
        <form id="dataForm" novalidate>
          <div class="form-grid">
            <div class="field"><label for="pName">Nome completo</label><input class="input" id="pName" name="name" value="${esc(u.name)}" autocomplete="name"></div>
            <div class="field"><label for="pPhone">Celular / WhatsApp</label><input class="input" id="pPhone" name="phone" value="${esc(u.phone)}" inputmode="tel"></div>
            <div class="field full"><label for="pHead">Título profissional</label><input class="input" id="pHead" name="headline" maxlength="90" value="${esc(p.headline)}" placeholder="Ex.: Técnico em Administração | Atendimento | Excel"></div>
            <div class="field"><label for="pCity">Cidade</label><input class="input" id="pCity" name="city" value="${esc(p.city)}" placeholder="Ex.: Catanduva, SP"></div>
            <div class="field"><label for="pBirth">Data de nascimento <span class="opt">(opcional)</span></label><input class="input" type="date" id="pBirth" name="birth" value="${esc(p.birth)}" max="${new Date(Date.now() - 14 * 365.25 * 86400000).toISOString().slice(0, 10)}"></div>
            <div class="field"><label for="pLevel">Nível de experiência</label><select class="select" id="pLevel" name="level">${['', 'Iniciante', 'Júnior', 'Pleno', 'Sênior'].map((l) => `<option value="${l}" ${p.level === l ? 'selected' : ''}>${l || 'Selecione'}</option>`).join('')}</select></div>
            <div class="field"><label for="pLinked">LinkedIn <span class="opt">(opcional)</span></label><input class="input" id="pLinked" name="linkedin" type="url" value="${esc(p.linkedin)}" placeholder="https://linkedin.com/in/seu-perfil"></div>
            <div class="field full"><label for="pAbout">Sobre você</label><textarea class="textarea" id="pAbout" name="about" maxlength="1200" placeholder="Resuma sua formação, experiências e o que você busca.">${esc(p.about)}</textarea><span class="field-help"><span id="aboutCount">${(p.about || '').length}</span>/1200</span></div>
            <div class="field full"><label class="switch"><input type="checkbox" name="available" ${p.available !== false ? 'checked' : ''}><span class="track"></span><span>Disponível para novas oportunidades</span></label></div>
          </div>
          <div class="flex gap-2 mt-3" style="justify-content:flex-end"><button class="btn" type="submit">${icon('check')}Salvar alterações</button></div>
        </form>
      </section>

      <section class="card" id="habilidades">
        <div class="card-head"><h2>Habilidades</h2><span class="text-sm text-muted">${(p.skills || []).length}/20</span></div>
        <div class="tag-input" id="skillBox">${(p.skills || []).map((s, i) => `<span class="tag">${esc(s)}<button type="button" data-rm-skill="${i}" aria-label="Remover ${esc(s)}">&times;</button></span>`).join('')}<input id="skillIn" list="skillList" placeholder="Digite e pressione Enter" aria-label="Adicionar habilidade" maxlength="40"></div>
        <datalist id="skillList">${SKILL_SUGGEST.map((s) => `<option value="${esc(s)}">`).join('')}</datalist>
        <p class="field-help mt-1">Sugestões com base nas vagas: ${SKILL_SUGGEST.filter((s) => !(p.skills || []).includes(s)).slice(0, 6).map((s) => `<button type="button" class="btn btn-ghost btn-sm" style="min-height:28px;padding:0 8px" data-add-skill="${esc(s)}">+ ${esc(s)}</button>`).join('')}</p>
        <h3 class="mt-3" style="font-size:1rem">Áreas de interesse</h3>
        <div class="chip-select" id="interestBox">${AREAS.map((a) => `<button type="button" data-int="${esc(a)}" aria-pressed="${(p.interests || []).includes(a)}">${esc(a)}</button>`).join('')}</div>
      </section>

      <section class="card" id="experiencia">
        <div class="card-head"><h2>Experiência profissional</h2><button class="btn btn-soft btn-sm" data-add="exp">${icon('plus')}Adicionar</button></div>
        ${(p.experiences || []).length ? p.experiences.map((e) => `<div class="entry"><span class="icon-box sm">${icon('briefcase')}</span><div class="grow"><h4>${esc(e.role)}</h4><p>${esc(e.company)} · ${ym(e.start)} – ${e.current ? 'atual' : ym(e.end)}</p>${e.desc ? `<p style="white-space:pre-wrap">${esc(e.desc)}</p>` : ''}</div><div class="actions"><button class="btn btn-ghost btn-icon btn-sm" data-edit="exp:${e.id}" aria-label="Editar">${icon('edit')}</button><button class="btn btn-ghost btn-icon btn-sm" data-del="exp:${e.id}" aria-label="Excluir">${icon('trash')}</button></div></div>`).join('')
          : '<p class="text-muted text-sm mb-0">Ainda sem experiência formal? Inclua estágios, trabalhos temporários, voluntariado ou projetos escolares.</p>'}
      </section>

      <section class="card" id="formacao">
        <div class="card-head"><h2>Formação</h2><button class="btn btn-soft btn-sm" data-add="edu">${icon('plus')}Adicionar</button></div>
        ${(p.education || []).length ? p.education.map((e) => `<div class="entry"><span class="icon-box sm">${icon('graduation')}</span><div class="grow"><h4>${esc(e.course)}</h4><p>${esc(e.school)} · ${ym(e.start)} – ${ym(e.end) || '—'} · ${esc(e.status)}</p></div><div class="actions"><button class="btn btn-ghost btn-icon btn-sm" data-edit="edu:${e.id}" aria-label="Editar">${icon('edit')}</button><button class="btn btn-ghost btn-icon btn-sm" data-del="edu:${e.id}" aria-label="Excluir">${icon('trash')}</button></div></div>`).join('')
          : '<p class="text-muted text-sm mb-0">Adicione ensino médio, cursos técnicos, graduação e cursos livres.</p>'}
      </section>

      <section class="card" id="idiomas">
        <div class="card-head"><h2>Idiomas</h2><button class="btn btn-soft btn-sm" data-add="lang">${icon('plus')}Adicionar</button></div>
        ${(p.languages || []).length ? `<div class="tags">${p.languages.map((l) => `<span class="tag">${esc(l.name)} — ${esc(l.level)} <button type="button" class="btn btn-ghost btn-icon" style="width:22px;min-height:22px;margin-left:4px" data-del="lang:${l.id}" aria-label="Remover ${esc(l.name)}">&times;</button></span>`).join('')}</div>` : '<p class="text-muted text-sm mb-0">Nenhum idioma adicionado.</p>'}
      </section>

      <section class="card" id="curriculo">
        <div class="card-head"><h2>Currículo em PDF</h2></div>
        ${p.cv ? `<div class="file-row"><span class="icon-box sm">${icon('file')}</span><div class="grow"><strong>${esc(p.cv.name)}</strong><small>${(p.cv.size / 1024).toFixed(0)} KB · enviado ${O.timeAgo(p.cv.date)}</small></div><a class="btn btn-ghost btn-sm" href="${p.cv.data}" download="${esc(p.cv.name)}">${icon('download')}Baixar</a><button class="btn btn-ghost btn-sm text-danger" id="rmCv">${icon('trash')}Remover</button></div>`
          : `<label class="upload-box" id="cvDrop">${icon('upload')}<strong>Clique para enviar</strong> ou arraste seu currículo aqui<br><span class="text-sm">Somente PDF, até 2 MB</span><input type="file" id="cvIn" accept="application/pdf"></label>`}
        <p class="field-help mt-2">Não tem currículo pronto? <a href="curriculo.html">Gere um automaticamente</a> com os dados do seu perfil.</p>
      </section>`;
    bind();
    if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t && !render.scrolled) { render.scrolled = true; setTimeout(() => t.scrollIntoView({ behavior: 'smooth' }), 80); } }
  }

  function bind() {
    // Dados
    const f = $('#dataForm');
    O.maskPhone(f.phone);
    f.about.addEventListener('input', () => { $('#aboutCount').textContent = f.about.value.length; });
    const rules = {
      name: (v) => (v.length < 3 || !/\s/.test(v) ? 'Informe nome e sobrenome.' : ''),
      phone: (v) => (v && !O.validPhone(v) ? 'Telefone inválido.' : ''),
      linkedin: (v) => (v && !/^https?:\/\/.+\..+/.test(v) ? 'Informe um endereço válido começando com https://' : '')
    };
    O.liveValidate(f, rules);
    f.addEventListener('submit', (e) => {
      e.preventDefault(); if (!O.validate(f, rules)) return;
      O.updateUser((u) => {
        u.name = f.name.value.trim(); u.phone = f.phone.value;
        Object.assign(u.profile, { headline: f.headline.value.trim(), city: f.city.value.trim(), birth: f.birth.value, level: f.level.value, linkedin: f.linkedin.value.trim(), about: f.about.value.trim(), available: f.available.checked });
      });
      O.toast('Perfil atualizado', 'Suas informações foram salvas.'); rerender();
    });

    // Foto
    $('#photoIn').addEventListener('change', (e) => {
      const file = e.target.files[0]; if (!file) return;
      if (!/^image\//.test(file.type)) { O.toast('Arquivo inválido', 'Envie uma imagem JPG, PNG ou WEBP.', 'error'); return; }
      if (file.size > 8 * 1024 * 1024) { O.toast('Imagem muito grande', 'Envie uma imagem de até 8 MB.', 'error'); return; }
      const img = new Image(); const url = URL.createObjectURL(file);
      img.onload = () => {
        const s = 256; const cv = document.createElement('canvas'); cv.width = cv.height = s;
        const m = Math.min(img.width, img.height);
        cv.getContext('2d').drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, s, s);
        URL.revokeObjectURL(url);
        O.updateUser((u) => { u.profile.photo = cv.toDataURL('image/jpeg', 0.85); });
        O.toast('Foto atualizada'); rerender();
      };
      img.onerror = () => O.toast('Não foi possível ler a imagem', '', 'error');
      img.src = url;
    });
    const rp = $('#rmPhoto'); if (rp) rp.addEventListener('click', () => { O.updateUser((u) => { u.profile.photo = ''; }); rerender(); });

    // Habilidades
    const addSkill = (v) => {
      v = v.trim().replace(/\s+/g, ' '); if (!v) return;
      const u = O.user();
      if (u.profile.skills.some((s) => O.norm(s) === O.norm(v))) { O.toast('Habilidade já adicionada', '', 'info', 2000); return; }
      if (u.profile.skills.length >= 20) { O.toast('Limite de 20 habilidades', '', 'info', 2500); return; }
      O.updateUser((x) => { x.profile.skills.push(v); }); rerender(() => $('#skillIn').focus());
    };
    const si = $('#skillIn');
    si.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); addSkill(si.value); }
      if (e.key === 'Backspace' && !si.value) { const u = O.user(); if (u.profile.skills.length) { O.updateUser((x) => x.profile.skills.pop()); rerender(() => $('#skillIn').focus()); } }
    });
    si.addEventListener('change', () => { if (SKILL_SUGGEST.includes(si.value)) addSkill(si.value); });
    $('#skillBox').addEventListener('click', (e) => { const b = e.target.closest('[data-rm-skill]'); if (b) { O.updateUser((u) => u.profile.skills.splice(+b.dataset.rmSkill, 1)); rerender(); } else si.focus(); });
    $$('[data-add-skill]').forEach((b) => b.addEventListener('click', () => addSkill(b.dataset.addSkill)));
    $('#interestBox').addEventListener('click', (e) => {
      const b = e.target.closest('[data-int]'); if (!b) return;
      O.updateUser((u) => { const i = u.profile.interests.indexOf(b.dataset.int); if (i >= 0) u.profile.interests.splice(i, 1); else u.profile.interests.push(b.dataset.int); });
      b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
    });

    // Listas
    $$('[data-add]').forEach((b) => b.addEventListener('click', () => editEntry(b.dataset.add)));
    $$('[data-edit]').forEach((b) => b.addEventListener('click', () => { const [t, id] = b.dataset.edit.split(':'); editEntry(t, id); }));
    $$('[data-del]').forEach((b) => b.addEventListener('click', async () => {
      const [t, id] = b.dataset.del.split(':');
      if (t !== 'lang' && !(await O.confirm({ title: 'Excluir item?', text: 'Esta informação será removida do seu perfil.', confirmText: 'Excluir', danger: true }))) return;
      const key = { exp: 'experiences', edu: 'education', lang: 'languages' }[t];
      O.updateUser((u) => { u.profile[key] = u.profile[key].filter((x) => x.id !== id); }); rerender();
    }));

    // Currículo
    const cvIn = $('#cvIn');
    if (cvIn) {
      const drop = $('#cvDrop');
      const handle = (file) => {
        if (!file) return;
        if (file.type !== 'application/pdf' && !/\.pdf$/i.test(file.name)) { O.toast('Formato inválido', 'Envie o currículo em PDF.', 'error'); return; }
        if (file.size > 2 * 1024 * 1024) { O.toast('Arquivo muito grande', 'O limite é de 2 MB. Tente comprimir o PDF.', 'error'); return; }
        const r = new FileReader();
        r.onload = () => { const ok = O.updateUser((u) => { u.profile.cv = { name: file.name, size: file.size, data: r.result, date: new Date().toISOString() }; }); if (ok) { O.toast('Currículo enviado', file.name); rerender(); } };
        r.readAsDataURL(file);
      };
      cvIn.addEventListener('change', () => handle(cvIn.files[0]));
      ['dragenter', 'dragover'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add('dragover'); }));
      ['dragleave', 'drop'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove('dragover'); }));
      drop.addEventListener('drop', (e) => handle(e.dataTransfer.files[0]));
    }
    const rm = $('#rmCv'); if (rm) rm.addEventListener('click', async () => { if (await O.confirm({ title: 'Remover currículo?', text: 'O arquivo será excluído do seu perfil.', confirmText: 'Remover', danger: true })) { O.updateUser((u) => { u.profile.cv = null; }); rerender(); } });
  }

  function editEntry(type, id) {
    const u = O.user(); const key = { exp: 'experiences', edu: 'education', lang: 'languages' }[type];
    const cur = id ? u.profile[key].find((x) => x.id === id) : {};
    const maxMonth = new Date().toISOString().slice(0, 7);
    const forms = {
      exp: `<div class="form-grid"><div class="field full"><label for="eRole">Cargo</label><input class="input" id="eRole" name="role" value="${esc(cur.role || '')}"></div>
        <div class="field full"><label for="eComp">Empresa</label><input class="input" id="eComp" name="company" value="${esc(cur.company || '')}"></div>
        <div class="field"><label for="eStart">Início</label><input class="input" type="month" id="eStart" name="start" max="${maxMonth}" value="${esc(cur.start || '')}"></div>
        <div class="field"><label for="eEnd">Fim</label><input class="input" type="month" id="eEnd" name="end" max="${maxMonth}" value="${esc(cur.end || '')}" ${cur.current ? 'disabled' : ''}></div>
        <div class="field full"><label class="check"><input type="checkbox" name="current" ${cur.current ? 'checked' : ''}><span>Trabalho atualmente aqui</span></label></div>
        <div class="field full"><label for="eDesc">Atividades e resultados <span class="opt">(opcional)</span></label><textarea class="textarea" id="eDesc" name="desc" maxlength="600">${esc(cur.desc || '')}</textarea></div></div>`,
      edu: `<div class="form-grid"><div class="field full"><label for="eCourse">Curso</label><input class="input" id="eCourse" name="course" value="${esc(cur.course || '')}" placeholder="Ex.: Técnico em Mecatrônica"></div>
        <div class="field full"><label for="eSchool">Instituição</label><input class="input" id="eSchool" name="school" value="${esc(cur.school || '')}" placeholder="Ex.: SENAI Catanduva"></div>
        <div class="field"><label for="eStart">Início</label><input class="input" type="month" id="eStart" name="start" value="${esc(cur.start || '')}"></div>
        <div class="field"><label for="eEnd">Conclusão <span class="opt">(ou previsão)</span></label><input class="input" type="month" id="eEnd" name="end" value="${esc(cur.end || '')}"></div>
        <div class="field full"><label for="eStatus">Situação</label><select class="select" id="eStatus" name="status">${['Concluído', 'Cursando', 'Trancado'].map((s) => `<option ${cur.status === s ? 'selected' : ''}>${s}</option>`).join('')}</select></div></div>`,
      lang: `<div class="form-grid"><div class="field"><label for="eLang">Idioma</label><input class="input" id="eLang" name="name" list="langList" value="${esc(cur.name || '')}"><datalist id="langList"><option value="Inglês"><option value="Espanhol"><option value="Francês"><option value="Italiano"><option value="Alemão"><option value="Libras"></datalist></div>
        <div class="field"><label for="eLevel">Nível</label><select class="select" id="eLevel" name="level">${['Básico', 'Intermediário', 'Avançado', 'Fluente'].map((s) => `<option>${s}</option>`).join('')}</select></div></div>`
    };
    const titles = { exp: 'experiência', edu: 'formação', lang: 'idioma' };
    const { el, close } = O.modal({ title: (id ? 'Editar ' : 'Adicionar ') + titles[type], body: `<form id="entryForm" novalidate>${forms[type]}</form>`, footer: '<button class="btn btn-outline" data-close>Cancelar</button><button class="btn" type="submit" form="entryForm">Salvar</button>' });
    const f = $('#entryForm', el);
    if (type === 'exp') f.current.addEventListener('change', () => { f.end.disabled = f.current.checked; if (f.current.checked) { f.end.value = ''; O.fieldError(f.end, ''); } });
    const rules = {
      exp: { role: (v) => (!v ? 'Informe o cargo.' : ''), company: (v) => (!v ? 'Informe a empresa.' : ''), start: (v) => (!v ? 'Informe o início.' : ''), end: (v) => (!f.current.checked && !v ? 'Informe o fim ou marque "trabalho atualmente".' : v && f.start.value && v < f.start.value ? 'O fim deve ser depois do início.' : '') },
      edu: { course: (v) => (!v ? 'Informe o curso.' : ''), school: (v) => (!v ? 'Informe a instituição.' : ''), end: (v) => (v && f.start.value && v < f.start.value ? 'A conclusão deve ser depois do início.' : '') },
      lang: { name: (v) => (!v ? 'Informe o idioma.' : '') }
    }[type];
    f.addEventListener('submit', (e) => {
      e.preventDefault(); if (!O.validate(f, rules)) return;
      const data = { id: id || O.uid() };
      $$('input, select, textarea', f).forEach((i) => { if (i.name) data[i.name] = i.type === 'checkbox' ? i.checked : i.value.trim(); });
      O.updateUser((usr) => { const list = usr.profile[key]; const i = list.findIndex((x) => x.id === data.id); if (i >= 0) list[i] = data; else list.unshift(data); });
      close(); O.toast('Perfil atualizado'); rerender();
    });
  }

  function rerender(after) {
    const y = window.scrollY; render(); window.scrollTo(0, y);
    O.renderDashNav('perfil'); O.renderNotifications();
    if (after) after();
  }
  render();
})();
