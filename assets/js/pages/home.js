/* Página inicial */
(function () {
  const O = window.Orbis; const D = O.data; const { $, esc, icon } = O;

  // Ilustrações
  $('#heroJelly').outerHTML = O.jellyfish('jelly');
  $('#ctaJelly').outerHTML = O.jellyfish('jelly-bg');
  $('#hf1i').innerHTML = icon('briefcase'); $('#hf2i').innerHTML = icon('check'); $('#hf3i').innerHTML = icon('target');
  $('#heroJobsCount').textContent = D.jobs.length;

  // Cidades no select da busca
  const cities = [...new Set(D.jobs.map((j) => j.city))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  $('#heroCity').insertAdjacentHTML('beforeend', cities.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join(''));

  // Buscas populares (áreas com mais vagas)
  const areaCount = {};
  D.jobs.forEach((j) => { areaCount[j.area] = (areaCount[j.area] || 0) + 1; });
  const areas = Object.entries(areaCount).sort((a, b) => b[1] - a[1]);
  $('#heroPopular').insertAdjacentHTML('beforeend', areas.slice(0, 5).map(([a]) => `<a href="vagas.html?area=${encodeURIComponent(a)}">${esc(a)}</a>`).join(''));

  // Logos (duplicados para rolagem contínua)
  const withLogo = D.companies.filter((c) => c.logo);
  const logos = withLogo.map((c) => `<a href="empresa.html?id=${encodeURIComponent(c.slug)}" title="${esc(c.name)}"><img src="assets/img/empresas/${esc(c.logo)}" alt="${esc(c.name)}" loading="lazy"></a>`).join('');
  $('#logoTrack').innerHTML = logos + logos.replace(/<a /g, '<a tabindex="-1" aria-hidden="true" ');

  // Números
  const counts = { jobs: D.jobs.length, companies: D.companies.length, areas: areas.length, free: 100 };
  const io = new IntersectionObserver((ents) => ents.forEach((e) => {
    if (!e.isIntersecting) return;
    const k = e.target.dataset.count; O.countUp(e.target, counts[k], k === 'free' ? '%' : '');
    io.unobserve(e.target);
  }), { threshold: 0.4 });
  document.querySelectorAll('[data-count]').forEach((el) => io.observe(el));

  // Vagas recentes
  const recent = D.jobs.slice().sort((a, b) => a.daysAgo - b.daysAgo || (b.salary ? 1 : 0) - (a.salary ? 1 : 0));
  // variedade: no máximo 1 vaga por empresa
  const seen = new Set(); const pick = [];
  for (const j of recent) { if (!seen.has(j.company)) { seen.add(j.company); pick.push(j); } if (pick.length === 6) break; }
  $('#recentJobs').innerHTML = pick.map((j) => O.jobCard(j, { match: O.isLogged() })).join('');

  // Áreas
  $('#areaGrid').innerHTML = areas.slice(0, 8).map(([a, n]) => `
    <div class="card card-hover category-card reveal"><span class="icon-box sm">${icon(O.areaIcon(a))}</span><div><a href="vagas.html?area=${encodeURIComponent(a)}"><strong>${esc(a)}</strong></a><small>${O.plural(n, 'vaga')}</small></div></div>`).join('');

  // Depoimentos
  $('#testimonials').innerHTML = D.testimonials.map((t) => `
    <figure class="card testimonial reveal" style="margin:0"><div class="stars" aria-label="5 de 5 estrelas">${icon('star', 'on').repeat(5)}</div>
      <blockquote>“${esc(t.text)}”</blockquote>
      <footer><span class="avatar" style="background:${O.colorFor(t.name)}">${esc(O.initials(t.name))}</span><div><strong>${esc(t.name)}</strong><small>${esc(t.role)}</small></div></footer></figure>`).join('');

  // Artigos
  $('#homeArticles').innerHTML = D.articles.slice(0, 3).map(O.articleCard).join('');

  // CTA para quem já tem conta
  if (O.isLogged()) { const b = $('#ctaPrimary'); b.textContent = 'Ir para o meu painel'; b.href = 'painel.html'; }

  O.reveal();
})();
