/* Currículo imprimível */
(function () {
  const O = window.Orbis; const { $, esc } = O;
  if (!O.requireAuth()) return;
  O.renderDashNav('curriculo');
  const u = O.user(); const p = u.profile;
  const MONTHS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  const ym = (v) => { if (!v) return ''; const [y, m] = v.split('-'); return `${MONTHS[+m - 1]}/${y}`; };
  const age = p.birth ? Math.floor((Date.now() - new Date(p.birth)) / (365.25 * 86400000)) : null;
  const sec = (title, html) => html ? `<section class="cv-sec"><h2>${title}</h2>${html}</section>` : '';
  $('#cv').innerHTML = `
    <header class="cv-head">
      ${p.photo ? `<img src="${p.photo}" alt="" class="cv-photo">` : ''}
      <div><h1>${esc(u.name)}</h1>${p.headline ? `<p class="cv-headline">${esc(p.headline)}</p>` : ''}
      <p class="cv-contact">${[p.city, age ? age + ' anos' : '', u.phone, u.email, p.linkedin].filter(Boolean).map(esc).join(' · ')}</p></div>
    </header>
    ${sec('Resumo profissional', p.about ? `<p>${esc(p.about)}</p>` : '')}
    ${sec('Experiência profissional', (p.experiences || []).map((e) => `<div class="cv-item"><div class="cv-item-head"><strong>${esc(e.role)}</strong><span>${ym(e.start)} – ${e.current ? 'atual' : ym(e.end)}</span></div><div class="cv-sub">${esc(e.company)}</div>${e.desc ? `<p>${esc(e.desc)}</p>` : ''}</div>`).join(''))}
    ${sec('Formação', (p.education || []).map((e) => `<div class="cv-item"><div class="cv-item-head"><strong>${esc(e.course)}</strong><span>${ym(e.start)}${e.end ? ' – ' + ym(e.end) : ''}</span></div><div class="cv-sub">${esc(e.school)} · ${esc(e.status)}</div></div>`).join(''))}
    ${sec('Habilidades', (p.skills || []).length ? `<p>${p.skills.map(esc).join(' • ')}</p>` : '')}
    ${sec('Idiomas', (p.languages || []).map((l) => `${esc(l.name)} — ${esc(l.level)}`).join('<br>'))}
    ${!p.about && !(p.experiences || []).length && !(p.education || []).length ? `<div class="alert alert-warning no-print">${O.icon('alert')}<p>Seu perfil ainda tem poucas informações. <a href="perfil.html">Complete o perfil</a> para gerar um currículo mais forte.</p></div>` : ''}`;
  $('#printBtn').addEventListener('click', () => window.print());
})();
