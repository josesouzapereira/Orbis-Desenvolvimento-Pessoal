(function () {
  const O = window.Orbis; const { $, $$, esc } = O;
  $$('[data-jelly]').forEach((el) => { el.outerHTML = O.jellyfish('jelly'); });
  $('#team').innerHTML = O.data.team.map((t) => `<article class="card team-card reveal"><div class="avatar">${esc(t.initials)}</div><h3>${esc(t.name)}</h3><div class="role">${esc(t.role)}</div><p>${esc(t.bio)}</p></article>`).join('');
  O.reveal();
})();
