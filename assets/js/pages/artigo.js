(function () {
  const O = window.Orbis; const A = O.data.articles; const { $, esc, icon } = O;
  const a = A.find((x) => x.slug === O.params().get('slug'));
  const root = $('#articleRoot');
  if (!a) { root.innerHTML = `<section class="section"><div class="container">${O.emptyState('file', 'Artigo não encontrado', 'O conteúdo pode ter sido removido.', '<a class="btn" href="conteudos.html">Ver todos os conteúdos</a>')}</div></section>`; return; }
  document.title = `${a.title} | Orbis`;
  const related = A.filter((x) => x.slug !== a.slug).sort((x, y) => (y.category === a.category) - (x.category === a.category)).slice(0, 3);
  root.innerHTML = `
    <article class="section-sm">
      <div class="container container-sm">
        <nav aria-label="Trilha de navegação"><ol class="breadcrumb"><li><a href="index.html">Início</a></li><li><a href="conteudos.html">Conteúdos</a></li><li><a href="conteudos.html?categoria=${encodeURIComponent(a.category)}">${esc(a.category)}</a></li></ol></nav>
        <span class="badge badge-primary mb-2">${esc(a.category)}</span>
        <h1 style="font-size:clamp(1.9rem,4vw,2.7rem)">${esc(a.title)}</h1>
        <p class="text-muted" style="font-size:1.15rem">${esc(a.excerpt)}</p>
        <div class="flex items-center justify-between wrap gap-2 mb-3 mt-2">
          <div class="flex items-center gap-2"><img src="assets/img/brand/orbis-mark-64.png" alt="" width="40" height="40" style="border-radius:50%"><div><strong class="text-sm" style="display:block">${esc(a.author)}</strong><span class="text-xs text-muted">${O.fmtDate(a.date)} · ${O.readTime(a.body)} min de leitura</span></div></div>
          <div class="share-row"><button class="btn btn-outline btn-sm" id="shareArt">${icon('share')}Compartilhar</button><button class="btn btn-ghost btn-sm" id="listenArt">${icon('volume')}Ouvir</button></div>
        </div>
        <div class="article-hero-cover cover-${a.cover}">${icon(a.icon)}</div>
        <div class="prose" id="artBody">${a.body}</div>
        <hr class="mt-4">
        <div class="card flex items-center justify-between wrap gap-3" style="background:var(--brand-50)"><div><h3 class="card-title">Coloque em prática</h3><p class="text-sm text-muted mb-0">Encontre vagas em Catanduva e região e use nossas ferramentas gratuitas.</p></div><a href="vagas.html" class="btn">Ver vagas abertas</a></div>
      </div>
    </article>
    <section class="section-sm section-alt"><div class="container"><h2 style="font-size:1.5rem">Leia também</h2><div class="grid grid-3">${related.map(O.articleCard).join('')}</div></div></section>`;
  $('#shareArt').addEventListener('click', () => O.share(a.title));
  $('#listenArt').addEventListener('click', () => {
    if (!('speechSynthesis' in window)) { O.toast('Recurso indisponível', 'Seu navegador não oferece leitura em voz alta.', 'error'); return; }
    const s = window.speechSynthesis;
    if (s.speaking) { s.cancel(); return; }
    const ut = new SpeechSynthesisUtterance(a.title + '. ' + $('#artBody').innerText); ut.lang = 'pt-BR'; s.speak(ut);
    O.toast('Lendo o artigo', 'Clique em “Ouvir” novamente para parar.', 'info', 3000);
  });
})();
