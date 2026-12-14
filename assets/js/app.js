/* ==========================================================================
   ORBIS — núcleo da aplicação
   Utilitários, armazenamento, autenticação, layout compartilhado e widgets.
   Todas as páginas carregam: boot.js (head) → data-*.js → app.js → página.
   ========================================================================== */
(function () {
  'use strict';

  const O = (window.Orbis = window.Orbis || {});
  const D = window.ORBIS_DATA || { jobs: [], companies: [], articles: [], faq: [], testimonials: [], team: [] };
  O.data = D;

  O.config = {
    brand: 'Orbis',
    email: 'contato@orbisprofissional.com.br',
    city: 'Catanduva — SP',
    instagram: 'https://www.instagram.com/orbis.profissional/',
    tiktok: 'https://www.tiktok.com/@orbis.profissional',
    linkedin: 'https://www.linkedin.com/',
    difyChat: 'https://udify.app/chatbot/uNWIkF3dMD8zGCIY'
  };

  /* ---------------------------------------------------------------------
     UTILITÁRIOS
     --------------------------------------------------------------------- */
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = (v) => String(v || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  const debounce = (fn, ms = 250) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const hash = (s) => { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
  const initials = (name) => String(name || '?').trim().split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase() || '?';
  const palette = ['#1c4fa3', '#0f766e', '#7c3aed', '#b45309', '#be123c', '#0369a1', '#4d7c0f', '#9333ea', '#c2410c', '#155e75'];
  const colorFor = (s) => palette[hash(s) % palette.length];
  const money = (v) => 'R$ ' + Number(v).toLocaleString('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
  const params = () => new URLSearchParams(location.search);
  const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v || '').trim());
  const plural = (n, s, p) => `${n} ${n === 1 ? s : (p || s + 's')}`;

  function timeAgo(date) {
    const d = date instanceof Date ? date : new Date(date);
    const s = Math.floor((Date.now() - d.getTime()) / 1000);
    if (s < 60) return 'agora mesmo';
    const m = Math.floor(s / 60); if (m < 60) return `há ${plural(m, 'minuto')}`;
    const h = Math.floor(m / 60); if (h < 24) return `há ${plural(h, 'hora')}`;
    const dd = Math.floor(h / 24); if (dd === 1) return 'ontem';
    if (dd < 30) return `há ${dd} dias`;
    const mo = Math.floor(dd / 30); if (mo < 12) return `há ${mo} ${mo === 1 ? 'mês' : 'meses'}`;
    return `há ${plural(Math.floor(mo / 12), 'ano')}`;
  }
  const fmtDate = (d, opts = { day: '2-digit', month: 'long', year: 'numeric' }) => new Date(d).toLocaleDateString('pt-BR', opts);

  Object.assign(O, { $, $$, esc, norm, debounce, uid, hash, initials, colorFor, money, params, isEmail, plural, timeAgo, fmtDate });

  /* ---------------------------------------------------------------------
     ARMAZENAMENTO (localStorage com tolerância a falhas)
     --------------------------------------------------------------------- */
  const store = {
    get(key, fallback = null) {
      try { const v = localStorage.getItem('orbis.' + key); return v == null ? fallback : JSON.parse(v); } catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem('orbis.' + key, JSON.stringify(value)); return true; }
      catch (e) { toast('Não foi possível salvar', 'O armazenamento do navegador está cheio. Remova arquivos grandes (como o currículo) e tente novamente.', 'error'); return false; }
    },
    remove(key) { try { localStorage.removeItem('orbis.' + key); } catch (e) { /* ignore */ } }
  };
  O.store = store;

  /* ---------------------------------------------------------------------
     ÍCONES (traços estilo "lucide", 24x24)
     --------------------------------------------------------------------- */
  const ICONS = {
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    briefcase: '<rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    building: '<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    bookmark: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2m-7.07-14.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    arrow: '<path d="M5 12h14m-7-7 7 7-7 7"/>',
    arrowLeft: '<path d="M19 12H5m7 7-7-7 7-7"/>',
    up: '<path d="m5 12 7-7 7 7M12 19V5"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    dashboard: '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    grid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    checkCircle: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    alert: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff: '<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61M2 2l20 20"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    compass: '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z"/>',
    book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    sparkles: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>',
    chart: '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
    money: '<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
    wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
    rocket: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09zM12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    trash: '<path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
    edit: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
    plus: '<path d="M5 12h14M12 5v14"/>',
    filter: '<path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z"/>',
    calendar: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    graduation: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    a11y: '<circle cx="12" cy="4.5" r="2"/><path d="M4 8.5c2.6.9 5.3 1.3 8 1.3s5.4-.4 8-1.3M12 9.8v4.2m0 0-3.2 7M12 14l3.2 7"/>',
    volume: '<path d="M11 5 6 9H2v6h4l5 4V5zM15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    pause: '<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',
    stop: '<rect width="14" height="14" x="5" y="5" rx="2"/>',
    contrast: '<circle cx="12" cy="12" r="10"/><path d="M12 18a6 6 0 0 0 0-12v12z"/>',
    type: '<path d="M4 7V4h16v3M9 20h6M12 4v16"/>',
    pointer: '<path d="m3 3 7.07 16.97 2.51-7.39 7.39-2.51L3 3z"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8M21 3v5h-5M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16M8 16H3v5"/>',
    home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
    zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
    printer: '<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/>',
    flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
    inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    bot: '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',
    wheelchair: '<circle cx="16" cy="4" r="1"/><path d="m18 19 1-7-6 1M5 8l3-3 5.5 3-2.36 3.5M4.24 14.5a5 5 0 0 0 6.88 6M13.76 17.5a5 5 0 0 0-6.88-6"/>',
    layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65M22 12.65l-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
    tool: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    heartPulse: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',
    cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
    leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
    factory: '<path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M17 18h1M12 18h1M7 18h1"/>',
    code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
    utensils: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
    truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2M15 18H9M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
    hardhat: '<path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2z"/><path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5M4 15v-3a6 6 0 0 1 6-6M14 6a6 6 0 0 1 6 6v3"/>',
    clipboard: '<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 14l2 2 4-4"/>',
    timer: '<path d="M10 2h4M12 14l3-3"/><circle cx="12" cy="14" r="8"/>',
    mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/>'
  };
  const BRANDS = {
    instagram: '<path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.036 1.204.166 1.486.275.373.145.64.319.92.599s.453.546.598.92c.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.5 2.5 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.5 2.5 0 0 1-.92-.598 2.5 2.5 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233s.008-2.388.046-3.231c.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92s.546-.453.92-.598c.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92m-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217m0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334"/>',
    tiktok: '<path d="M9 0h1.98c.144.715.54 1.617 1.235 2.512C12.895 3.389 13.797 4 15 4v2c-1.753 0-3.07-.814-4-1.829V11a5 5 0 1 1-5-5v2a3 3 0 1 0 3 3z"/>',
    linkedin: '<path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z"/>',
    whatsapp: '<path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"/>',
    x: '<path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865z"/>'
  };
  function icon(name, cls = '') {
    if (BRANDS[name]) return `<svg class="${cls}" width="20" height="20" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false">${BRANDS[name]}</svg>`;
    return `<svg class="${cls}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name] || ICONS.info}</svg>`;
  }
  O.icon = icon;

  /* Água-viva (ilustração de marca, traço) */
  O.jellyfish = function (cls = 'jelly') {
    return `<svg class="${cls}" viewBox="0 0 220 300" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true">
      <path d="M28 112C28 46 192 46 192 112c-20 10-144 10-164 0Z" stroke-width="2.2"/>
      <path d="M50 108c6-44 114-44 120 0M78 110c3-30 61-30 64 0M60 74c30-16 70-16 100 0" opacity=".7"/>
      <path d="M40 118c-10 34 18 56 4 92s10 52 0 82" opacity=".85"/>
      <path d="M64 120c-6 38 22 54 10 96s14 44 6 76"/>
      <path d="M92 122c4 40-16 60-4 98s-6 52 2 74" opacity=".85"/>
      <path d="M118 122c-6 42 18 58 6 100s8 46 2 70"/>
      <path d="M146 120c8 38-18 58-6 96s-10 48-2 76" opacity=".85"/>
      <path d="M172 118c10 34-14 56-2 92s-8 52 2 80" opacity=".7"/>
      <path d="M84 120c10 30 30 40 20 80M134 120c-10 30-28 44-18 84" stroke-width="3" opacity=".35"/>
    </svg>`;
  };

  /* ---------------------------------------------------------------------
     DADOS: vagas e empresas
     --------------------------------------------------------------------- */
  const companyMap = new Map(D.companies.map((c) => [c.slug, c]));
  const jobMap = new Map(D.jobs.map((j) => [j.id, j]));
  const today = new Date(); today.setHours(9, 0, 0, 0);
  D.jobs.forEach((j) => { j.posted = new Date(today.getTime() - j.daysAgo * 86400000); });

  O.getCompany = (slug) => companyMap.get(slug) || null;
  O.getJob = (id) => jobMap.get(id) || null;
  O.jobsOf = (slug) => D.jobs.filter((j) => j.company === slug);
  O.salaryText = (j) => (j.salary ? `${money(j.salary.min)} – ${money(j.salary.max)}` : 'A combinar');
  O.postedText = (j) => (j.daysAgo === 0 ? 'Publicada hoje' : j.daysAgo === 1 ? 'Publicada ontem' : `Publicada há ${j.daysAgo} dias`);
  O.isNew = (j) => j.daysAgo <= 3;
  O.companyRating = (slug) => {
    const reviews = O.companyReviews(slug);
    if (!reviews.length) return null;
    return reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
  };
  O.companyReviews = (slug) => {
    const h = hash(slug);
    const seeds = [
      { author: 'Colaborador(a) atual', role: 'Operacional', rating: 4, text: 'Ambiente organizado, equipe parceira e boa estrutura de treinamento para quem está começando.' },
      { author: 'Ex-colaborador(a)', role: 'Administrativo', rating: 4, text: 'Empresa séria, paga em dia e oferece bons benefícios. A comunicação entre áreas pode melhorar.' },
      { author: 'Colaborador(a) atual', role: 'Liderança', rating: 5, text: 'Valoriza o crescimento interno. Fui promovido(a) depois de dois anos e recebi apoio para estudar.' },
      { author: 'Ex-colaborador(a)', role: 'Operacional', rating: 3, text: 'Rotina puxada em períodos de alta demanda, mas aprendi muito e a equipe era unida.' },
      { author: 'Colaborador(a) atual', role: 'Técnico', rating: 5, text: 'Segurança do trabalho levada a sério e gestores acessíveis. Recomendo.' }
    ];
    const n = 2 + (h % 3);
    const base = Array.from({ length: n }, (_, i) => ({ ...seeds[(h + i) % seeds.length], date: new Date(Date.now() - ((h >> (i + 1)) % 200 + 10) * 86400000).toISOString() }));
    const userReviews = (store.get('reviews', {})[slug] || []);
    return [...userReviews, ...base];
  };

  O.logoHTML = function (company, size = '') {
    if (!company) return `<div class="logo-box ${size}"><div class="logo-fallback" style="background:#64748b">?</div></div>`;
    const inner = company.logo
      ? `<img src="assets/img/empresas/${esc(company.logo)}" alt="Logo ${esc(company.name)}" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'logo-fallback',textContent:'${esc(initials(company.name))}',style:'background:${colorFor(company.slug)}'}))">`
      : `<div class="logo-fallback" style="background:${colorFor(company.slug)}" aria-hidden="true">${esc(initials(company.name))}</div>`;
    return `<div class="logo-box ${size}">${inner}</div>`;
  };

  const AREA_ICONS = { 'Agronegócio': 'leaf', 'Comércio Exterior': 'globe', 'Engenharia': 'tool', 'Engenharia e Produção': 'factory', 'Qualidade': 'award', 'Produção': 'factory', 'Manutenção': 'tool', 'Logística': 'truck', 'Projetos Sociais': 'heart', 'Saúde': 'heartPulse', 'Varejo': 'cart', 'Compras': 'cart', 'Tecnologia': 'code', 'Administrativo': 'clipboard', 'Recursos Humanos': 'users', 'Processos e Melhoria Contínua': 'chart', 'Atendimento': 'chat', 'Construção Civil': 'hardhat', 'Comercial': 'briefcase', 'Alimentação': 'utensils' };
  O.areaIcon = (a) => AREA_ICONS[a] || 'briefcase';

  /* ---------------------------------------------------------------------
     AUTENTICAÇÃO (contas armazenadas localmente com senha em hash SHA-256)
     --------------------------------------------------------------------- */
  async function sha256(text) {
    if (window.crypto && crypto.subtle && window.TextEncoder) {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
      return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
    }
    // Contexto sem crypto.subtle (ex.: http em IP): hash alternativo
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (let i = 0; i < text.length; i++) { const ch = text.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return 'f' + (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16);
  }

  const users = () => store.get('users', {});
  const saveUsers = (u) => store.set('users', u);

  function getSession() {
    let s = null;
    try { s = JSON.parse(sessionStorage.getItem('orbis.session') || 'null'); } catch (e) { /* */ }
    if (!s) s = store.get('session');
    if (s && s.exp && s.exp < Date.now()) { logout(false); return null; }
    return s;
  }
  function setSession(email, remember) {
    const s = { email, exp: remember ? Date.now() + 30 * 86400000 : null };
    if (remember) { store.set('session', s); try { sessionStorage.removeItem('orbis.session'); } catch (e) { /* */ } }
    else { try { sessionStorage.setItem('orbis.session', JSON.stringify(s)); } catch (e) { /* */ } store.remove('session'); }
  }

  O.user = function () {
    const s = getSession();
    if (!s) return null;
    return users()[s.email] || null;
  };
  O.isLogged = () => !!O.user();

  O.saveUser = function (user) {
    const all = users();
    all[user.email] = user;
    return saveUsers(all);
  };
  O.updateUser = function (fn) {
    const u = O.user();
    if (!u) return null;
    fn(u);
    return O.saveUser(u) ? u : null;
  };

  function blankUser(name, email, phone) {
    return {
      id: uid(), name, email, phone: phone || '', createdAt: new Date().toISOString(), passwordHash: '', salt: '',
      profile: { headline: '', city: '', about: '', photo: '', skills: [], interests: [], level: '', experiences: [], education: [], languages: [], linkedin: '', portfolio: '', birth: '', cv: null, available: true },
      saved: [], applications: [], notifications: [], alerts: [],
      prefs: { emailJobs: true, emailApps: true, newsletter: false, profileVisible: true },
      tools: {}
    };
  }

  O.register = async function ({ name, email, phone, password, remember = true }) {
    email = email.trim().toLowerCase();
    const all = users();
    if (all[email]) throw new Error('Já existe uma conta com este e-mail. Faça login ou recupere sua senha.');
    const u = blankUser(name.trim(), email, phone);
    u.salt = uid();
    u.passwordHash = await sha256(u.salt + password);
    u.notifications.push(notif('Bem-vindo(a) à Orbis!', 'Complete seu perfil para receber recomendações de vagas mais precisas.', 'sparkles', 'perfil.html'));
    all[email] = u;
    if (!saveUsers(all)) throw new Error('Não foi possível salvar sua conta neste navegador.');
    setSession(email, remember);
    return u;
  };

  O.login = async function (email, password, remember) {
    email = String(email).trim().toLowerCase();
    const u = users()[email];
    if (!u) throw new Error('E-mail ou senha incorretos.');
    const h = await sha256(u.salt + password);
    if (h !== u.passwordHash) throw new Error('E-mail ou senha incorretos.');
    setSession(email, remember);
    return u;
  };

  O.checkPassword = async function (user, password) { return (await sha256(user.salt + password)) === user.passwordHash; };
  O.setPassword = async function (email, password) {
    const all = users(); const u = all[email]; if (!u) return false;
    u.salt = uid(); u.passwordHash = await sha256(u.salt + password); saveUsers(all); return true;
  };
  O.userExists = (email) => !!users()[String(email).trim().toLowerCase()];

  O.changeEmail = function (newEmail) {
    newEmail = newEmail.trim().toLowerCase();
    const all = users(); const s = getSession(); const u = all[s.email];
    if (all[newEmail]) throw new Error('Este e-mail já está em uso por outra conta.');
    delete all[s.email]; u.email = newEmail; all[newEmail] = u; saveUsers(all);
    setSession(newEmail, !!store.get('session'));
  };

  O.deleteAccount = function () {
    const s = getSession(); if (!s) return;
    const all = users(); delete all[s.email]; saveUsers(all); logout(false);
  };

  function logout(redirect = true) {
    store.remove('session');
    try { sessionStorage.removeItem('orbis.session'); } catch (e) { /* */ }
    if (redirect) { sessionStorage.setItem('orbis.flash', JSON.stringify(['Você saiu da sua conta', 'Até logo!', 'info'])); location.href = 'index.html'; }
  }
  O.logout = logout;

  /** Conta de demonstração com perfil preenchido */
  O.loginDemo = async function () {
    const email = 'demo@orbis.com.br';
    const all = users();
    if (!all[email]) {
      const u = blankUser('Ana Beatriz Souza', email, '(17) 99123-4567');
      u.salt = uid(); u.passwordHash = await sha256(u.salt + 'Demo@2026');
      Object.assign(u.profile, {
        headline: 'Técnica em Administração | Atendimento ao cliente | Excel', city: 'Catanduva, SP', level: 'Júnior',
        about: 'Técnica em Administração formada pelo SENAI, com experiência em atendimento ao público e rotinas administrativas. Organizada, comunicativa e em busca de crescer na área administrativa ou de recursos humanos.',
        skills: ['Excel', 'Atendimento ao cliente', 'Organização', 'Comunicação', 'Pacote Office', 'Rotinas administrativas'],
        interests: ['Administrativo', 'Recursos Humanos', 'Atendimento'],
        experiences: [{ id: uid(), role: 'Jovem Aprendiz — Assistente Administrativa', company: 'Comércio local', start: '2024-02', end: '2025-08', current: false, desc: 'Organização de documentos, lançamentos em planilhas e atendimento a clientes e fornecedores.' }],
        education: [{ id: uid(), course: 'Técnico em Administração', school: 'SENAI Catanduva', start: '2023-02', end: '2024-12', status: 'Concluído' }],
        languages: [{ id: uid(), name: 'Inglês', level: 'Básico' }]
      });
      const mk = (jobId, minsAgo, status) => ({ sim: false, id: uid(), jobId, date: new Date(Date.now() - minsAgo * 60000).toISOString(), status, message: '', history: [{ status: 'enviada', date: new Date(Date.now() - minsAgo * 60000).toISOString() }] });
      u.applications = [mk('padre-albino-4', 60 * 24 * 6, 'entrevista'), mk('usd-2', 60 * 24 * 3, 'analise'), mk('cofco-2', 60 * 5, 'enviada')]; u.applications[2].sim = true;
      u.applications[0].history.push({ status: 'analise', date: new Date(Date.now() - 60 * 24 * 5 * 60000).toISOString() }, { status: 'entrevista', date: new Date(Date.now() - 60 * 24 * 2 * 60000).toISOString() });
      u.applications[1].history.push({ status: 'analise', date: new Date(Date.now() - 60 * 24 * 2 * 60000).toISOString() });
      u.saved = ['usd-3', 'unimed-1', 'pacaembu-construtora-1'];
      u.notifications = [
        notif('Convite para entrevista', 'Fundação Padre Albino quer conversar com você sobre a vaga de Assistente de Recursos Humanos.', 'calendar', 'candidaturas.html', 60 * 24 * 2),
        notif('Candidatura em análise', 'Sua candidatura para Auxiliar Administrativo na Usina São Domingos está em análise.', 'clock', 'candidaturas.html', 60 * 24 * 2),
        notif('Novas vagas para você', '3 novas vagas em Administrativo combinam com o seu perfil.', 'sparkles', 'vagas.html?area=Administrativo', 60 * 30)
      ];
      u.notifications[2].read = false;
      u.notifications[0].read = true;
      u.alerts = [{ id: uid(), q: '', area: 'Administrativo', city: 'Catanduva', created: new Date().toISOString() }];
      all[email] = u; saveUsers(all);
    }
    setSession(email, true);
    return all[email];
  };

  function notif(title, text, ico = 'bell', href = '', minsAgo = 0) {
    return { id: uid(), title, text, icon: ico, href, date: new Date(Date.now() - minsAgo * 60000).toISOString(), read: false };
  }
  O.notify = function (title, text, ico, href) {
    O.updateUser((u) => { u.notifications.unshift(notif(title, text, ico, href)); u.notifications = u.notifications.slice(0, 40); });
    renderNotifications();
  };

  /* Proteção de páginas restritas */
  O.requireAuth = function () {
    if (O.isLogged()) return true;
    const next = encodeURIComponent(location.pathname.split('/').pop() + location.search);
    location.replace('login.html?next=' + next);
    return false;
  };
  O.loginUrl = () => 'login.html?next=' + encodeURIComponent(location.pathname.split('/').pop() + location.search + location.hash);

  /* ---------------------------------------------------------------------
     CANDIDATURAS, VAGAS SALVAS E ALERTAS
     --------------------------------------------------------------------- */
  O.STATUS = {
    enviada: { label: 'Enviada', cls: 'badge-primary' },
    analise: { label: 'Em análise', cls: 'badge-warning' },
    entrevista: { label: 'Entrevista', cls: 'badge-success' },
    finalizada: { label: 'Processo encerrado', cls: '' },
    retirada: { label: 'Retirada', cls: 'badge-danger' }
  };
  O.STATUS_FLOW = ['enviada', 'analise', 'entrevista', 'finalizada'];

  O.isSaved = (id) => { const u = O.user(); return !!(u && u.saved.includes(id)); };
  O.toggleSave = function (id) {
    if (!O.isLogged()) {
      toast('Entre para salvar vagas', `<a href="${O.loginUrl()}">Fazer login</a> ou <a href="cadastro.html">criar conta grátis</a>.`, 'info');
      return null;
    }
    let saved;
    O.updateUser((u) => {
      const i = u.saved.indexOf(id);
      if (i >= 0) { u.saved.splice(i, 1); saved = false; } else { u.saved.unshift(id); saved = true; }
    });
    toast(saved ? 'Vaga salva' : 'Vaga removida dos salvos', saved ? 'Veja suas vagas salvas em <a href="candidaturas.html?tab=salvas">Minhas vagas</a>.' : '', saved ? 'success' : 'info');
    document.dispatchEvent(new CustomEvent('orbis:saved', { detail: { id, saved } }));
    return saved;
  };
  O.application = (jobId) => { const u = O.user(); return u ? u.applications.find((a) => a.jobId === jobId && a.status !== 'retirada') || null : null; };

  /** Simula a evolução de candidaturas no tempo (o "back-office" das empresas). */
  function advanceApplications() {
    const u = O.user(); if (!u) return;
    let changed = false;
    const msgs = [];
    u.applications.forEach((a) => {
      if (a.status === 'retirada' || a.status === 'finalizada' || a.sim === false) return;
      const last = a.history[a.history.length - 1];
      const mins = (Date.now() - new Date(last ? last.date : a.date).getTime()) / 60000;
      const job = O.getJob(a.jobId); const comp = job && O.getCompany(job.company);
      if (!job) return;
      if (a.status === 'enviada' && mins >= 2) {
        a.status = 'analise'; a.history.push({ status: 'analise', date: new Date().toISOString() }); changed = true;
        msgs.push(notif('Candidatura em análise', `${comp.name} começou a analisar seu perfil para ${job.title}.`, 'clock', 'candidaturas.html'));
      } else if (a.status === 'analise' && mins >= 10 && hash(a.id) % 3 !== 0) {
        a.status = 'entrevista'; a.history.push({ status: 'entrevista', date: new Date().toISOString() }); changed = true;
        msgs.push(notif('Convite para entrevista', `${comp.name} quer conversar com você sobre a vaga de ${job.title}.`, 'calendar', 'candidaturas.html'));
      }
    });
    if (changed) { u.notifications.unshift(...msgs); O.saveUser(u); }
  }

  /** Grau de compatibilidade da vaga com o perfil (0–100) */
  O.matchScore = function (job, user = O.user()) {
    if (!user) return null;
    const p = user.profile;
    const mySkills = (p.skills || []).map(norm);
    let score = 30;
    const jobSkills = job.skills.map(norm);
    const hits = jobSkills.filter((s) => mySkills.some((m) => m && (m.includes(s) || s.includes(m))));
    score += Math.round((hits.length / Math.max(1, jobSkills.length)) * 35);
    if ((p.interests || []).includes(job.area)) score += 20;
    if (p.city && norm(p.city).includes(norm(job.city))) score += 10;
    const levels = ['Iniciante', 'Júnior', 'Pleno', 'Sênior'];
    if (p.level) { const d = Math.abs(levels.indexOf(p.level) - levels.indexOf(job.level)); score += d === 0 ? 5 : d === 1 ? 2 : -10; }
    return Math.max(5, Math.min(98, score));
  };
  O.matchedSkills = (job, user = O.user()) => {
    if (!user) return [];
    const mine = (user.profile.skills || []).map(norm);
    return job.skills.filter((s) => mine.some((m) => m && (m.includes(norm(s)) || norm(s).includes(m))));
  };

  O.profileCompleteness = function (user = O.user()) {
    if (!user) return { pct: 0, items: [] };
    const p = user.profile;
    const items = [
      { key: 'photo', label: 'Adicionar foto de perfil', done: !!p.photo, href: 'perfil.html#foto' },
      { key: 'headline', label: 'Escrever um título profissional', done: !!p.headline, href: 'perfil.html#dados' },
      { key: 'about', label: 'Contar um pouco sobre você', done: (p.about || '').length >= 40, href: 'perfil.html#dados' },
      { key: 'city', label: 'Informar sua cidade', done: !!p.city, href: 'perfil.html#dados' },
      { key: 'skills', label: 'Adicionar pelo menos 3 habilidades', done: (p.skills || []).length >= 3, href: 'perfil.html#habilidades' },
      { key: 'exp', label: 'Incluir experiência profissional', done: (p.experiences || []).length > 0, href: 'perfil.html#experiencia' },
      { key: 'edu', label: 'Incluir formação acadêmica', done: (p.education || []).length > 0, href: 'perfil.html#formacao' },
      { key: 'cv', label: 'Enviar seu currículo em PDF', done: !!p.cv, href: 'perfil.html#curriculo' }
    ];
    return { pct: Math.round((items.filter((i) => i.done).length / items.length) * 100), items };
  };

  /* ---------------------------------------------------------------------
     TOASTS, MODAIS E CONFIRMAÇÕES
     --------------------------------------------------------------------- */
  function toast(title, text = '', type = 'success', timeout = 5000) {
    let region = $('.toast-region');
    if (!region) { region = document.createElement('div'); region.className = 'toast-region'; region.setAttribute('aria-live', 'polite'); document.body.appendChild(region); }
    const el = document.createElement('div');
    el.className = 'toast ' + type;
    el.setAttribute('role', type === 'error' ? 'alert' : 'status');
    el.innerHTML = `${icon(type === 'error' ? 'alert' : type === 'info' ? 'info' : 'checkCircle')}<div class="t-body"><strong>${esc(title)}</strong>${text ? `<span>${text}</span>` : ''}</div><button type="button" aria-label="Fechar notificação">&times;</button>`;
    const close = () => { el.classList.add('out'); setTimeout(() => el.remove(), 250); };
    el.querySelector('button').addEventListener('click', close);
    region.appendChild(el);
    if (region.children.length > 3) region.firstElementChild.remove();
    if (timeout) setTimeout(close, timeout);
  }
  O.toast = toast;

  let lastFocus = null;
  O.modal = function ({ title, subtitle = '', body = '', footer = '', size = '', onOpen, onClose, className = '' }) {
    const m = document.createElement('div');
    m.className = 'modal ' + className;
    m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
    const tid = 'm-' + uid(); m.setAttribute('aria-labelledby', tid);
    m.innerHTML = `<div class="modal-backdrop" data-close></div><div class="modal-dialog ${size}">
      ${title ? `<div class="modal-head"><div><h2 id="${tid}">${title}</h2>${subtitle ? `<p>${subtitle}</p>` : ''}</div><button type="button" class="btn btn-ghost btn-icon btn-sm" data-close aria-label="Fechar">${icon('x')}</button></div>` : ''}
      <div class="modal-body">${body}</div>${footer ? `<div class="modal-foot">${footer}</div>` : ''}</div>`;
    document.body.appendChild(m);
    lastFocus = document.activeElement;
    const close = () => {
      m.classList.remove('open'); document.removeEventListener('keydown', onKey);
      setTimeout(() => { m.remove(); if (!$('.modal.open')) document.body.classList.remove('no-scroll'); }, 250);
      if (lastFocus && lastFocus.focus) lastFocus.focus();
      if (onClose) onClose();
    };
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') { // prende o foco dentro do modal
        const f = $$('a[href], button:not([disabled]), input:not([disabled]):not([type=hidden]), select, textarea, [tabindex]:not([tabindex="-1"])', m).filter((x) => x.offsetParent !== null);
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    };
    m.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) close(); });
    document.addEventListener('keydown', onKey);
    document.body.classList.add('no-scroll');
    requestAnimationFrame(() => { m.classList.add('open'); const first = $('input, select, textarea', m) || $('.modal-dialog button:not([data-close]), .modal-dialog a', m); if (first) first.focus({ preventScroll: true }); });
    if (onOpen) onOpen(m, close);
    return { el: m, close };
  };

  O.confirm = function ({ title, text, confirmText = 'Confirmar', danger = false }) {
    return new Promise((resolve) => {
      let answered = false;
      const { el, close } = O.modal({
        title, size: 'sm', body: `<p class="text-muted mb-0">${text}</p>`,
        footer: `<button class="btn btn-outline" data-close>Cancelar</button><button class="btn ${danger ? 'btn-danger' : ''}" data-ok>${esc(confirmText)}</button>`,
        onClose: () => { if (!answered) resolve(false); }
      });
      el.querySelector('[data-ok]').addEventListener('click', () => { answered = true; resolve(true); close(); });
    });
  };

  O.setLoading = function (btn, on, text) {
    if (!btn) return;
    if (on) { btn.dataset.label = btn.innerHTML; btn.classList.add('is-loading'); btn.innerHTML = `<span class="spinner"></span>${text || 'Aguarde...'}`; btn.disabled = true; }
    else { btn.classList.remove('is-loading'); btn.innerHTML = btn.dataset.label || btn.innerHTML; btn.disabled = false; }
  };
  O.wait = (ms) => new Promise((r) => setTimeout(r, ms));

  /* Validação de formulários */
  O.fieldError = function (input, msg) {
    const field = input.closest('.field'); if (!field) return;
    let err = $('.field-error', field);
    if (!err) { err = document.createElement('div'); err.className = 'field-error'; err.id = (input.id || uid()) + '-err'; field.appendChild(err); }
    if (msg) {
      field.classList.add('has-error'); field.classList.remove('is-valid');
      err.innerHTML = icon('alert') + esc(msg); input.setAttribute('aria-invalid', 'true'); input.setAttribute('aria-describedby', err.id);
    } else {
      field.classList.remove('has-error'); input.removeAttribute('aria-invalid'); err.innerHTML = '';
    }
    return !msg;
  };
  O.validate = function (form, rules) {
    let ok = true; let first = null;
    Object.entries(rules).forEach(([name, fn]) => {
      const input = form.elements[name]; if (!input) return;
      const msg = fn(input.type === 'checkbox' ? input.checked : (input.value || '').trim(), input);
      O.fieldError(input, msg || '');
      if (msg) { ok = false; if (!first) first = input; }
    });
    if (first) first.focus();
    return ok;
  };
  O.liveValidate = function (form, rules) {
    Object.entries(rules).forEach(([name, fn]) => {
      const input = form.elements[name]; if (!input) return;
      const run = () => O.fieldError(input, fn(input.type === 'checkbox' ? input.checked : (input.value || '').trim(), input) || '');
      input.addEventListener('blur', () => { input.dataset.touched = '1'; run(); });
      input.addEventListener(input.type === 'checkbox' || input.tagName === 'SELECT' ? 'change' : 'input', () => { if (input.dataset.touched) run(); });
    });
  };
  O.maskPhone = function (input) {
    input.addEventListener('input', () => {
      const d = input.value.replace(/\D/g, '').slice(0, 11);
      let v = d;
      if (d.length > 10) v = `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
      else if (d.length > 6) v = `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
      else if (d.length > 2) v = `(${d.slice(0, 2)}) ${d.slice(2)}`;
      else if (d.length) v = `(${d}`;
      input.value = v;
    });
  };
  O.validPhone = (v) => /^\(\d{2}\) \d{4,5}-\d{4}$/.test(v);
  O.passwordRules = (v) => ({ len: v.length >= 8, upper: /[A-Z]/.test(v), lower: /[a-z]/.test(v), num: /\d/.test(v), special: /[^A-Za-z0-9]/.test(v) });
  O.bindPasswordToggle = function (root = document) {
    $$('[data-toggle-password]', root).forEach((btn) => {
      const input = btn.parentElement.querySelector('input');
      btn.innerHTML = icon('eye'); btn.setAttribute('aria-label', 'Mostrar senha');
      btn.addEventListener('click', () => {
        const show = input.type === 'password'; input.type = show ? 'text' : 'password';
        btn.innerHTML = icon(show ? 'eyeOff' : 'eye'); btn.setAttribute('aria-label', show ? 'Ocultar senha' : 'Mostrar senha');
      });
    });
  };

  /* ---------------------------------------------------------------------
     RENDERIZADORES COMPARTILHADOS
     --------------------------------------------------------------------- */
  O.jobCard = function (job, opts = {}) {
    const c = O.getCompany(job.company);
    const saved = O.isSaved(job.id);
    const applied = O.application(job.id);
    const score = opts.match ? O.matchScore(job) : null;
    return `<article class="card card-hover job-card" data-job="${esc(job.id)}">
      ${applied ? `<span class="badge badge-success applied-flag">${icon('check')} Candidatura enviada</span>` : ''}
      <button type="button" class="save-btn" data-save="${esc(job.id)}" aria-pressed="${saved}" aria-label="${saved ? 'Remover dos salvos' : 'Salvar vaga'}: ${esc(job.title)}">${icon('bookmark')}</button>
      <div class="job-card-top">
        ${O.logoHTML(c)}
        <div><h3><a href="vaga.html?id=${encodeURIComponent(job.id)}">${esc(job.title)}</a></h3><div class="job-company">${esc(c ? c.name : '')}</div></div>
      </div>
      <div class="job-meta">
        <span>${icon('pin')}${esc(job.city)}, ${esc(job.state)}</span>
        <span>${icon('briefcase')}${esc(job.modality)}</span>
        <span>${icon('layers')}${esc(job.level)}</span>
      </div>
      <div class="tags">
        ${O.isNew(job) ? '<span class="badge badge-primary">Nova</span>' : ''}
        ${job.pcd ? `<span class="badge badge-outline">${icon('wheelchair')} PcD</span>` : ''}
        ${score != null ? `<span class="badge ${score >= 70 ? 'badge-success' : score >= 50 ? 'badge-warning' : ''}">${score}% compatível</span>` : ''}
        <span class="badge">${esc(job.contract)}</span>
      </div>
      <div class="job-card-foot"><span class="job-salary">${esc(O.salaryText(job))}</span><span>${esc(O.postedText(job))}</span></div>
    </article>`;
  };

  O.companyCard = function (c) {
    const jobs = O.jobsOf(c.slug).length;
    const r = O.companyRating(c.slug);
    return `<article class="card card-hover company-card">
      <div class="flex items-center gap-3">${O.logoHTML(c)}<div><h3><a href="empresa.html?id=${encodeURIComponent(c.slug)}">${esc(c.name)}</a></h3><span class="text-sm text-muted">${esc(c.sector)} · ${esc(c.city)}</span></div></div>
      <p>${esc(c.about)}</p>
      <div class="company-card-foot"><span class="badge badge-primary">${plural(jobs, 'vaga aberta', 'vagas abertas')}</span>${r ? `<span class="rating">${icon('star')}${r.toFixed(1).replace('.', ',')}</span>` : ''}</div>
    </article>`;
  };

  O.articleCard = function (a) {
    return `<article class="card card-hover article-card">
      <div class="article-cover cover-${a.cover}">${icon(a.icon)}</div>
      <div class="article-body">
        <span class="badge badge-primary" style="align-self:flex-start">${esc(a.category)}</span>
        <h3><a href="artigo.html?slug=${encodeURIComponent(a.slug)}">${esc(a.title)}</a></h3>
        <p>${esc(a.excerpt)}</p>
        <div class="article-meta"><span>${fmtDate(a.date, { day: '2-digit', month: 'short', year: 'numeric' })}</span><span>·</span><span>${O.readTime(a.body)} min de leitura</span></div>
      </div>
    </article>`;
  };
  O.readTime = (html) => Math.max(2, Math.round(html.replace(/<[^>]+>/g, '').split(/\s+/).length / 200));

  O.emptyState = (ico, title, text, action = '') => `<div class="empty"><div class="icon-box">${icon(ico)}</div><h3>${title}</h3><p>${text}</p>${action}</div>`;

  /* Delegação global: salvar vagas */
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-save]');
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    const id = b.dataset.save;
    const r = O.toggleSave(id);
    if (r === null) return;
    $$(`[data-save="${CSS.escape(id)}"]`).forEach((x) => {
      x.setAttribute('aria-pressed', r);
      if (x.classList.contains('save-btn')) x.setAttribute('aria-label', (r ? 'Remover dos salvos' : 'Salvar vaga'));
      const lbl = x.querySelector('[data-save-label]'); if (lbl) lbl.textContent = r ? 'Salva' : 'Salvar';
    });
  });

  /* ---------------------------------------------------------------------
     CANDIDATURA (modal compartilhado)
     --------------------------------------------------------------------- */
  O.openApply = function (jobId, onDone) {
    const job = O.getJob(jobId); if (!job) return;
    if (!O.isLogged()) {
      O.modal({
        title: 'Entre para se candidatar', size: 'sm',
        body: `<p class="text-muted">Crie sua conta gratuita ou faça login para enviar sua candidatura para <strong>${esc(job.title)}</strong>.</p>`,
        footer: `<a class="btn btn-outline" href="cadastro.html?next=${encodeURIComponent('vaga.html?id=' + job.id + '&apply=1')}">Criar conta</a><a class="btn" href="login.html?next=${encodeURIComponent('vaga.html?id=' + job.id + '&apply=1')}">Fazer login</a>`
      });
      return;
    }
    if (O.application(jobId)) { toast('Você já se candidatou', 'Acompanhe em <a href="candidaturas.html">Minhas candidaturas</a>.', 'info'); return; }
    const u = O.user(); const c = O.getCompany(job.company); const p = u.profile;
    const comp = O.profileCompleteness(u);
    const body = `
      <div class="flex gap-3 items-center mb-3">${O.logoHTML(c, 'sm')}<div><strong>${esc(job.title)}</strong><div class="text-sm text-muted">${esc(c.name)} · ${esc(job.city)}</div></div></div>
      ${comp.pct < 60 ? `<div class="alert alert-warning mb-3">${icon('alert')}<p>Seu perfil está ${comp.pct}% completo. <a href="perfil.html">Complete o perfil</a> para aumentar suas chances.</p></div>` : ''}
      <form id="applyForm" novalidate>
        <div class="form-grid">
          <div class="field"><label for="apName">Nome completo</label><input class="input" id="apName" name="name" value="${esc(u.name)}" autocomplete="name"></div>
          <div class="field"><label for="apPhone">Telefone / WhatsApp</label><input class="input" id="apPhone" name="phone" value="${esc(u.phone)}" placeholder="(17) 99999-9999" inputmode="tel" autocomplete="tel"></div>
          <div class="field full"><span class="label">Currículo</span>
            ${p.cv ? `<div class="file-row">${icon('file')}<div class="grow"><strong>${esc(p.cv.name)}</strong><small>Currículo do seu perfil · ${(p.cv.size / 1024).toFixed(0)} KB</small></div><span class="badge badge-success">Anexado</span></div>`
              : `<div class="file-row">${icon('user')}<div class="grow"><strong>Perfil Orbis</strong><small>Seu perfil será enviado como currículo. <a href="perfil.html#curriculo">Anexar PDF</a></small></div><span class="badge badge-primary">Perfil</span></div>`}
          </div>
          <div class="field full"><label for="apMsg">Mensagem para a empresa <span class="opt">(opcional)</span></label><textarea class="textarea" id="apMsg" name="message" maxlength="800" placeholder="Conte em poucas linhas por que você tem interesse nesta vaga."></textarea><span class="field-help"><span data-count>0</span>/800 caracteres</span></div>
          <div class="field full"><label class="check"><input type="checkbox" name="consent"> <span>Autorizo o compartilhamento dos meus dados com ${esc(c.name)} para este processo seletivo, conforme a <a href="privacidade.html" target="_blank">Política de Privacidade</a>.</span></label></div>
        </div>
      </form>`;
    const { el, close } = O.modal({ title: 'Candidatar-se à vaga', body, size: 'lg', footer: '<button class="btn btn-outline" data-close>Cancelar</button><button class="btn" form="applyForm" type="submit">' + icon('send') + 'Enviar candidatura</button>' });
    const form = $('#applyForm', el);
    O.maskPhone(form.elements.phone);
    const msg = form.elements.message; const count = $('[data-count]', el);
    msg.addEventListener('input', () => { count.textContent = msg.value.length; });
    const rules = {
      name: (v) => (v.length < 3 ? 'Informe seu nome completo.' : ''),
      phone: (v) => (!O.validPhone(v) ? 'Informe um telefone válido com DDD.' : ''),
      consent: (v) => (!v ? 'É necessário autorizar o compartilhamento dos dados.' : '')
    };
    O.liveValidate(form, rules);
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!O.validate(form, rules)) return;
      const btn = $('button[type=submit]', el);
      O.setLoading(btn, true, 'Enviando...');
      await O.wait(700);
      const now = new Date().toISOString();
      O.updateUser((usr) => {
        usr.name = form.elements.name.value.trim(); usr.phone = form.elements.phone.value;
        usr.applications.unshift({ id: uid(), jobId, date: now, status: 'enviada', message: msg.value.trim(), history: [{ status: 'enviada', date: now }] });
        usr.notifications.unshift(notif('Candidatura enviada', `Sua candidatura para ${job.title} (${c.name}) foi enviada com sucesso.`, 'send', 'candidaturas.html'));
      });
      close(); renderNotifications();
      O.modal({
        size: 'sm', body: `<div class="text-center" style="padding:12px 0"><div class="icon-box" style="margin:0 auto 16px;width:64px;height:64px;border-radius:50%;background:var(--success-bg);color:var(--success)">${icon('check')}</div>
          <h2 style="font-size:1.35rem">Candidatura enviada!</h2><p class="text-muted">A ${esc(c.name)} recebeu seu perfil. Você será notificado(a) a cada atualização do processo.</p>
          <div class="flex gap-2 wrap" style="justify-content:center"><a class="btn" href="candidaturas.html">Acompanhar candidatura</a><button class="btn btn-outline" data-close>Continuar navegando</button></div></div>`
      });
      if (onDone) onDone();
    });
  };

  /* Compartilhar */
  O.share = async function (title, url = location.href) {
    if (navigator.share) { try { await navigator.share({ title, url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    O.modal({
      title: 'Compartilhar', size: 'sm',
      body: `<div class="grid" style="gap:10px">
        <a class="btn btn-outline btn-block" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(title + ' ' + url)}">${icon('whatsapp')} WhatsApp</a>
        <a class="btn btn-outline btn-block" target="_blank" rel="noopener" href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}">${icon('linkedin')} LinkedIn</a>
        <a class="btn btn-outline btn-block" href="mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}">${icon('mail')} E-mail</a>
        <button class="btn btn-soft btn-block" data-copy>${icon('link')} Copiar link</button></div>`,
      onOpen: (m, close) => $('[data-copy]', m).addEventListener('click', () => { O.copy(url); close(); })
    });
  };
  O.copy = async function (text) {
    try { await navigator.clipboard.writeText(text); }
    catch (e) { const t = document.createElement('textarea'); t.value = text; t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch (er) { /* */ } t.remove(); }
    toast('Link copiado', 'Cole onde quiser compartilhar.', 'success', 3000);
  };

  /* ---------------------------------------------------------------------
     LAYOUT: HEADER
     --------------------------------------------------------------------- */
  const page = document.body.dataset.page || '';
  const NAV = [
    { href: 'vagas.html', label: 'Vagas', key: 'vagas' },
    { href: 'empresas.html', label: 'Empresas', key: 'empresas' },
    { label: 'Desenvolvimento', key: 'dev', children: [
      { href: 'orientacao-carreira.html', label: 'Orientação de carreira', desc: 'Diagnóstico e plano de próximos passos', icon: 'compass' },
      { href: 'desenvolvimento-habilidades.html', label: 'Desenvolvimento de habilidades', desc: 'Trilhas e plano de estudos', icon: 'book' },
      { href: 'preparacao-entrevistas.html', label: 'Preparação para entrevistas', desc: 'Guia, checklist e simulador', icon: 'chat' },
      { href: 'conteudos.html', label: 'Conteúdos e artigos', desc: 'Dicas de carreira e mercado', icon: 'file' }
    ] },
    { href: 'para-empresas.html', label: 'Para empresas', key: 'para-empresas' },
    { href: 'sobre.html', label: 'Sobre', key: 'sobre' }
  ];
  const devKeys = ['orientacao', 'habilidades', 'entrevistas', 'conteudos', 'artigo'];

  function renderHeader() {
    const host = $('#site-header'); if (!host) return;
    const u = O.user();
    const navHTML = NAV.map((n) => {
      if (n.children) {
        const active = devKeys.includes(page);
        return `<div class="nav-drop ${active ? 'active' : ''}"><button type="button" aria-expanded="false" aria-haspopup="true">${n.label}${icon('down')}</button>
          <div class="nav-panel">${n.children.map((c) => `<a href="${c.href}"><span class="icon-box sm">${icon(c.icon)}</span><span><strong>${c.label}</strong><small>${c.desc}</small></span></a>`).join('')}</div></div>`;
      }
      return `<a href="${n.href}" class="${page === n.key ? 'active' : ''}" ${page === n.key ? 'aria-current="page"' : ''}>${n.label}</a>`;
    }).join('');

    const userHTML = u ? `
      <div class="dropdown" id="notifDrop">
        <button type="button" class="icon-btn" id="notifBtn" aria-label="Notificações" aria-haspopup="true" aria-expanded="false">${icon('bell')}<span class="badge-count" id="notifCount" hidden>0</span></button>
        <div class="dropdown-menu notif-menu" role="menu"><div class="notif-head"><h4>Notificações</h4><button type="button" id="notifReadAll">Marcar todas como lidas</button></div><div class="notif-list" id="notifList"></div></div>
      </div>
      <div class="dropdown" id="userDrop">
        <button type="button" class="user-trigger" aria-haspopup="true" aria-expanded="false" aria-label="Menu da conta">${avatarHTML(u, 'sm')}<span>${esc(u.name.split(' ')[0])}</span>${icon('down')}</button>
        <div class="dropdown-menu" role="menu">
          <div class="dropdown-user">${avatarHTML(u, 'md')}<div><strong>${esc(u.name)}</strong><small>${esc(u.email)}</small></div></div><hr>
          <a href="painel.html">${icon('dashboard')}Meu painel</a>
          <a href="perfil.html">${icon('user')}Meu perfil</a>
          <a href="candidaturas.html">${icon('send')}Minhas candidaturas</a>
          <a href="candidaturas.html?tab=salvas">${icon('bookmark')}Vagas salvas</a>
          <a href="configuracoes.html">${icon('settings')}Configurações</a><hr>
          <button type="button" class="menu-item text-danger" data-logout>${icon('logout')}Sair</button>
        </div>
      </div>` : `
      <a href="login.html" class="btn btn-ghost btn-login-text">Entrar</a>
      <a href="cadastro.html" class="btn btn-dark">Cadastre-se</a>`;

    host.outerHTML = `<header class="site-header" id="siteHeader">
      <div class="container header-inner">
        <a href="index.html" class="brand" aria-label="Orbis — página inicial"><img src="assets/img/brand/orbis-mark-64.png" alt="" width="40" height="40"><span class="brand-text"><span class="brand-name">ORBIS</span><span class="brand-sub">Desenvolvimento Profissional</span></span></a>
        <nav class="main-nav" aria-label="Navegação principal">${navHTML}</nav>
        <div class="header-actions">
          <button type="button" class="search-trigger" id="searchTrigger" aria-label="Buscar vagas, empresas e páginas">${icon('search')}<span>Buscar...</span><kbd>Ctrl K</kbd></button>
          <button type="button" class="icon-btn" id="themeToggle" aria-label="Alternar tema claro/escuro">${icon(document.documentElement.dataset.theme === 'dark' ? 'sun' : 'moon')}</button>
          ${userHTML}
          <button type="button" class="icon-btn menu-toggle" id="menuToggle" aria-label="Abrir menu" aria-expanded="false" aria-controls="mobileNav">${icon('menu')}</button>
        </div>
      </div>
    </header>
    <div class="mobile-nav" id="mobileNav" aria-hidden="true">
      <div class="mobile-nav-backdrop" data-close-nav></div>
      <div class="mobile-nav-panel" role="dialog" aria-label="Menu">
        <div class="mobile-nav-head"><a href="index.html" class="brand"><img src="assets/img/brand/orbis-mark-64.png" alt="" width="36" height="36"><span class="brand-name">ORBIS</span></a><button type="button" class="icon-btn" data-close-nav aria-label="Fechar menu">${icon('x')}</button></div>
        <nav class="mobile-nav-links" aria-label="Menu móvel">
          <a href="index.html" class="${page === 'home' ? 'active' : ''}">${icon('home')}Início</a>
          <a href="vagas.html" class="${page === 'vagas' ? 'active' : ''}">${icon('briefcase')}Vagas</a>
          <a href="empresas.html" class="${page === 'empresas' ? 'active' : ''}">${icon('building')}Empresas</a>
          <span class="group-label">Desenvolvimento</span>
          ${NAV[2].children.map((c) => `<a href="${c.href}">${icon(c.icon)}${c.label}</a>`).join('')}
          <span class="group-label">Orbis</span>
          <a href="para-empresas.html">${icon('users')}Para empresas</a>
          <a href="sobre.html">${icon('info')}Sobre nós</a>
          <a href="contato.html">${icon('mail')}Contato e ajuda</a>
          ${u ? `<span class="group-label">Minha conta</span>
          <a href="painel.html">${icon('dashboard')}Meu painel</a><a href="perfil.html">${icon('user')}Meu perfil</a><a href="candidaturas.html">${icon('send')}Candidaturas</a><a href="configuracoes.html">${icon('settings')}Configurações</a>` : ''}
        </nav>
        <div class="mobile-nav-foot">${u ? `<button class="btn btn-outline btn-block" data-logout>${icon('logout')}Sair da conta</button>` : '<a href="cadastro.html" class="btn btn-block">Criar conta grátis</a><a href="login.html" class="btn btn-outline btn-block">Entrar</a>'}</div>
      </div>
    </div>`;
    bindHeader();
  }

  function avatarHTML(u, size = '') {
    if (u.profile && u.profile.photo) return `<span class="avatar ${size}"><img src="${u.profile.photo}" alt=""></span>`;
    return `<span class="avatar ${size}" style="background:${colorFor(u.email)}" aria-hidden="true">${esc(initials(u.name))}</span>`;
  }
  O.avatarHTML = avatarHTML;

  function bindHeader() {
    const header = $('#siteHeader');
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

    // Dropdowns (menu do usuário, notificações, "Desenvolvimento")
    const closeAll = (except) => $$('.dropdown.open, .nav-drop.open').forEach((d) => { if (d !== except) { d.classList.remove('open'); const b = $('button', d); if (b) b.setAttribute('aria-expanded', 'false'); } });
    $$('.dropdown, .nav-drop').forEach((d) => {
      const btn = $(':scope > button', d);
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = !d.classList.contains('open'); closeAll(d);
        d.classList.toggle('open', open); btn.setAttribute('aria-expanded', open);
      });
    });
    document.addEventListener('click', (e) => { if (!e.target.closest('.dropdown, .nav-drop')) closeAll(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAll(); });

    // Menu móvel
    const mnav = $('#mobileNav'); const mt = $('#menuToggle');
    const setNav = (open) => { mnav.classList.toggle('open', open); mnav.setAttribute('aria-hidden', !open); mt.setAttribute('aria-expanded', open); document.body.classList.toggle('no-scroll', open); if (open) $('.mobile-nav-links a', mnav).focus(); };
    mt.addEventListener('click', () => setNav(true));
    mnav.addEventListener('click', (e) => { if (e.target.closest('[data-close-nav]')) setNav(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && mnav.classList.contains('open')) setNav(false); });

    // Tema
    $('#themeToggle').addEventListener('click', () => {
      const dark = document.documentElement.dataset.theme !== 'dark';
      document.documentElement.dataset.theme = dark ? 'dark' : 'light';
      try { localStorage.setItem('orbis.theme', dark ? 'dark' : 'light'); } catch (e) { /* */ }
      $('#themeToggle').innerHTML = icon(dark ? 'sun' : 'moon');
    });

    // Sair
    $$('[data-logout]').forEach((b) => b.addEventListener('click', () => logout(true)));

    // Busca
    $('#searchTrigger').addEventListener('click', openSearch);
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); if (!$('.modal.cmdk')) openSearch(); }
      if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !document.activeElement.isContentEditable) { e.preventDefault(); if (!$('.modal.cmdk')) openSearch(); }
    });

    // Notificações
    if ($('#notifDrop')) {
      renderNotifications();
      $('#notifReadAll').addEventListener('click', (e) => { e.stopPropagation(); O.updateUser((u) => u.notifications.forEach((n) => { n.read = true; })); renderNotifications(); });
      $('#notifList').addEventListener('click', (e) => {
        const a = e.target.closest('[data-notif]'); if (!a) return;
        O.updateUser((u) => { const n = u.notifications.find((x) => x.id === a.dataset.notif); if (n) n.read = true; });
      });
    }
  }

  function renderNotifications() {
    const list = $('#notifList'); const u = O.user(); if (!list || !u) return;
    const unread = u.notifications.filter((n) => !n.read).length;
    const count = $('#notifCount'); count.hidden = !unread; count.textContent = unread > 9 ? '9+' : unread;
    $('#notifBtn').setAttribute('aria-label', `Notificações${unread ? ` (${unread} não lidas)` : ''}`);
    list.innerHTML = u.notifications.length ? u.notifications.slice(0, 15).map((n) => `
      <a class="notif-item ${n.read ? '' : 'unread'}" href="${esc(n.href || '#')}" data-notif="${n.id}">
        <span class="icon-box">${icon(n.icon || 'bell')}</span>
        <span><strong>${esc(n.title)}</strong><p>${esc(n.text)}</p><time datetime="${n.date}">${timeAgo(n.date)}</time></span>
      </a>`).join('') : `<div class="notif-empty">${icon('inbox')}<p class="mt-1">Nenhuma notificação por aqui.</p></div>`;
  }
  O.renderNotifications = renderNotifications;

  /* Busca rápida (Ctrl+K) */
  const PAGES = [
    ['Vagas de emprego', 'vagas.html', 'briefcase'], ['Empresas parceiras', 'empresas.html', 'building'], ['Orientação de carreira', 'orientacao-carreira.html', 'compass'],
    ['Desenvolvimento de habilidades', 'desenvolvimento-habilidades.html', 'book'], ['Preparação para entrevistas', 'preparacao-entrevistas.html', 'chat'], ['Simulador de entrevista', 'preparacao-entrevistas.html#simulador', 'mic'],
    ['Conteúdos e artigos', 'conteudos.html', 'file'], ['Para empresas — anunciar vagas', 'para-empresas.html', 'users'], ['Sobre a Orbis', 'sobre.html', 'info'],
    ['Contato e central de ajuda', 'contato.html', 'mail'], ['Meu painel', 'painel.html', 'dashboard'], ['Meu perfil e currículo', 'perfil.html', 'user'],
    ['Minhas candidaturas', 'candidaturas.html', 'send'], ['Configurações da conta', 'configuracoes.html', 'settings'], ['Termos de uso', 'termos.html', 'file'], ['Política de privacidade', 'privacidade.html', 'shield']
  ];
  function openSearch() {
    const { el, close } = O.modal({
      className: 'cmdk',
      body: `<div class="cmdk-input">${icon('search')}<input type="search" placeholder="Busque por vagas, empresas ou páginas..." aria-label="Buscar" autocomplete="off"><kbd class="text-xs text-subtle">Esc</kbd></div><div class="cmdk-list" role="listbox"></div>`
    });
    $('.modal-body', el).style.padding = '0';
    const input = $('input', el); const list = $('.cmdk-list', el);
    let items = []; let active = 0;
    const draw = () => {
      const q = norm(input.value);
      const jobs = q ? D.jobs.filter((j) => norm(j.title + ' ' + j.area + ' ' + (O.getCompany(j.company) || {}).name).includes(q)).slice(0, 6) : D.jobs.slice().sort((a, b) => a.daysAgo - b.daysAgo).slice(0, 4);
      const comps = q ? D.companies.filter((c) => norm(c.name + ' ' + c.sector).includes(q)).slice(0, 4) : [];
      const pages = PAGES.filter((p) => !q || norm(p[0]).includes(q)).slice(0, q ? 5 : 6);
      let html = '';
      items = [];
      if (jobs.length) { html += `<div class="cmdk-group">${q ? 'Vagas' : 'Vagas recentes'}</div>`; jobs.forEach((j) => { const c = O.getCompany(j.company); items.push('vaga.html?id=' + encodeURIComponent(j.id)); html += `<a class="cmdk-item" role="option" href="${items[items.length - 1]}">${O.logoHTML(c)}<span><strong>${esc(j.title)}</strong><small>${esc(c.name)} · ${esc(j.city)}</small></span></a>`; }); }
      if (comps.length) { html += '<div class="cmdk-group">Empresas</div>'; comps.forEach((c) => { items.push('empresa.html?id=' + encodeURIComponent(c.slug)); html += `<a class="cmdk-item" role="option" href="${items[items.length - 1]}">${O.logoHTML(c)}<span><strong>${esc(c.name)}</strong><small>${esc(c.sector)}</small></span></a>`; }); }
      if (pages.length) { html += '<div class="cmdk-group">Páginas</div>'; pages.forEach((p) => { items.push(p[1]); html += `<a class="cmdk-item" role="option" href="${p[1]}"><span class="icon-box sm">${icon(p[2])}</span><span><strong>${p[0]}</strong></span></a>`; }); }
      if (q) { items.push('vagas.html?q=' + encodeURIComponent(input.value.trim())); html += `<div class="cmdk-group">Busca completa</div><a class="cmdk-item" href="${items[items.length - 1]}"><span class="icon-box sm">${icon('search')}</span><span><strong>Ver todas as vagas para “${esc(input.value.trim())}”</strong></span></a>`; }
      list.innerHTML = html || `<div class="empty" style="padding:32px">Nada encontrado para “${esc(input.value)}”.</div>`;
      active = 0; highlight();
    };
    const highlight = () => { $$('.cmdk-item', list).forEach((a, i) => { a.classList.toggle('active', i === active); if (i === active) a.scrollIntoView({ block: 'nearest' }); }); };
    input.addEventListener('input', draw);
    input.addEventListener('keydown', (e) => {
      const n = $$('.cmdk-item', list).length;
      if (e.key === 'ArrowDown') { e.preventDefault(); active = (active + 1) % n; highlight(); }
      if (e.key === 'ArrowUp') { e.preventDefault(); active = (active - 1 + n) % n; highlight(); }
      if (e.key === 'Enter') { e.preventDefault(); const a = $$('.cmdk-item', list)[active]; if (a) { close(); location.href = a.getAttribute('href'); } }
    });
    draw();
  }
  O.openSearch = openSearch;

  /* ---------------------------------------------------------------------
     LAYOUT: FOOTER
     --------------------------------------------------------------------- */
  function renderFooter() {
    const host = $('#site-footer'); if (!host) return;
    const cfg = O.config;
    host.outerHTML = `<footer class="site-footer">
      <div class="container">
        <div class="footer-top">
          <div class="footer-brand">
            <a href="index.html" class="brand"><img src="assets/img/brand/orbis-mark-64.png" alt="" width="40" height="40"><span class="brand-text"><span class="brand-name">ORBIS</span><span class="brand-sub">Desenvolvimento Profissional</span></span></a>
            <p>Conectamos talentos a oportunidades em Catanduva e região, com foco no desenvolvimento e na reinvenção de carreiras.</p>
            <div class="social">
              <a href="${cfg.instagram}" target="_blank" rel="noopener noreferrer" aria-label="Instagram da Orbis">${icon('instagram')}</a>
              <a href="${cfg.tiktok}" target="_blank" rel="noopener noreferrer" aria-label="TikTok da Orbis">${icon('tiktok')}</a>
              <a href="${cfg.linkedin}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">${icon('linkedin')}</a>
            </div>
          </div>
          <div class="footer-col"><h4>Candidatos</h4><ul>
            <li><a href="vagas.html">Buscar vagas</a></li><li><a href="cadastro.html">Criar conta</a></li><li><a href="perfil.html">Meu currículo</a></li><li><a href="candidaturas.html">Candidaturas</a></li></ul></div>
          <div class="footer-col"><h4>Desenvolvimento</h4><ul>
            <li><a href="orientacao-carreira.html">Orientação de carreira</a></li><li><a href="desenvolvimento-habilidades.html">Habilidades</a></li><li><a href="preparacao-entrevistas.html">Entrevistas</a></li><li><a href="conteudos.html">Conteúdos</a></li></ul></div>
          <div class="footer-col"><h4>Orbis</h4><ul>
            <li><a href="sobre.html">Sobre nós</a></li><li><a href="para-empresas.html">Para empresas</a></li><li><a href="empresas.html">Empresas parceiras</a></li><li><a href="contato.html">Contato e ajuda</a></li></ul></div>
          <div class="newsletter">
            <h4 style="color:#fff;font-size:.85rem;text-transform:uppercase;letter-spacing:.08em">Receba vagas por e-mail</h4>
            <p>Novas oportunidades e dicas de carreira, uma vez por semana. Sem spam.</p>
            <form class="newsletter-form" id="newsletterForm" novalidate><label for="nlEmail" class="sr-only">Seu e-mail</label><input class="input" type="email" id="nlEmail" placeholder="seu@email.com" autocomplete="email"><button class="btn" type="submit">Assinar</button></form>
            <div class="newsletter-msg" id="nlMsg" role="status"></div>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} Orbis Desenvolvimento Profissional. Todos os direitos reservados.</span>
          <div class="links"><a href="termos.html">Termos de uso</a><a href="privacidade.html">Privacidade</a><a href="#" data-cookie-prefs>Cookies</a><a href="contato.html">Ajuda</a></div>
        </div>
        <p class="footer-note">Projeto acadêmico desenvolvido no SENAI Catanduva. As vagas exibidas têm finalidade demonstrativa; marcas e logotipos pertencem aos seus respectivos titulares.</p>
      </div>
    </footer>`;
    const f = $('#newsletterForm');
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const v = $('#nlEmail').value.trim(); const msg = $('#nlMsg');
      if (!isEmail(v)) { msg.style.color = '#f87171'; msg.textContent = 'Digite um e-mail válido.'; return; }
      const list = store.get('newsletter', []);
      if (list.includes(v.toLowerCase())) { msg.style.color = '#8db4f0'; msg.textContent = 'Este e-mail já está inscrito. 😉'; return; }
      list.push(v.toLowerCase()); store.set('newsletter', list);
      msg.style.color = '#4ade80'; msg.textContent = 'Inscrição confirmada! Você receberá nossas novidades.'; f.reset();
    });
    if (!document.documentElement.dataset.cookieBound) { document.documentElement.dataset.cookieBound = '1'; document.addEventListener('click', (e) => { if (e.target.closest('[data-cookie-prefs]')) { e.preventDefault(); cookiePrefs(); } }); }
  }

  /* ---------------------------------------------------------------------
     WIDGETS FLUTUANTES: acessibilidade, assistente, voltar ao topo
     --------------------------------------------------------------------- */
  function renderFabs() {
    if (document.body.dataset.nofab !== undefined) return;
    const wrap = document.createElement('div');
    wrap.className = 'fab-stack a11y-exempt';
    wrap.innerHTML = `
      <button type="button" class="fab sm" id="backToTop" aria-label="Voltar ao topo">${icon('up')}</button>
      <button type="button" class="fab sm" id="a11yBtn" aria-label="Opções de acessibilidade" aria-expanded="false" aria-controls="a11yPanel">${icon('a11y')}</button>
      <button type="button" class="fab" id="chatBtn" aria-label="Abrir assistente virtual" aria-expanded="false" aria-controls="chatPanel">${icon('chat')}</button>`;
    document.body.appendChild(wrap);

    const top = $('#backToTop');
    window.addEventListener('scroll', () => top.classList.toggle('show', window.scrollY > 600), { passive: true });
    top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    buildA11yPanel();
    buildChat();
  }

  function togglePanel(panel, btn, force) {
    const open = force != null ? force : !panel.classList.contains('open');
    $$('.panel.open').forEach((p) => { if (p !== panel) { p.classList.remove('open'); const b = $(`[aria-controls="${p.id}"]`); if (b) b.setAttribute('aria-expanded', 'false'); } });
    panel.classList.toggle('open', open); btn.setAttribute('aria-expanded', open);
    if (open) { const f = $('input, button', panel); if (f) setTimeout(() => f.focus(), 50); }
  }

  /* Acessibilidade */
  const a11y = Object.assign({ font: 1, contrast: false, links: false, spacing: false, cursor: false, motion: false, vision: 'normal' }, store.get('a11y', {}));
  function applyA11y() {
    const d = document.documentElement;
    d.style.setProperty('--font-scale', a11y.font);
    ['contrast', 'links', 'spacing', 'cursor'].forEach((k) => d.classList.toggle('a11y-' + k, !!a11y[k]));
    d.classList.toggle('reduce-motion', !!a11y.motion);
    ['protanopia', 'deuteranopia', 'tritanopia', 'grayscale'].forEach((v) => d.classList.toggle('cb-' + v, a11y.vision === v));
    store.set('a11y', a11y);
  }
  function buildA11yPanel() {
    // Filtros SVG para simulação/correção de daltonismo
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('aria-hidden', 'true'); svg.style.cssText = 'position:absolute;width:0;height:0';
    svg.innerHTML = `<defs>
      <filter id="cb-protanopia"><feColorMatrix type="matrix" values="0.567 0.433 0 0 0 0.558 0.442 0 0 0 0 0.242 0.758 0 0 0 0 0 1 0"/></filter>
      <filter id="cb-deuteranopia"><feColorMatrix type="matrix" values="0.625 0.375 0 0 0 0.7 0.3 0 0 0 0 0.3 0.7 0 0 0 0 0 1 0"/></filter>
      <filter id="cb-tritanopia"><feColorMatrix type="matrix" values="0.95 0.05 0 0 0 0 0.433 0.567 0 0 0 0.475 0.525 0 0 0 0 0 1 0"/></filter></defs>`;
    document.body.appendChild(svg);

    const p = document.createElement('div');
    p.className = 'panel a11y-exempt'; p.id = 'a11yPanel'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Acessibilidade');
    const opt = (key, ico, label) => `<button type="button" class="a11y-opt" data-a11y="${key}" aria-pressed="${!!a11y[key]}">${icon(ico)}${label}</button>`;
    const vis = (v, label) => `<button type="button" class="a11y-opt" data-vision="${v}" aria-pressed="${a11y.vision === v}">${icon('eye')}${label}</button>`;
    p.innerHTML = `<div class="panel-head"><span class="icon-box sm">${icon('a11y')}</span><h3>Acessibilidade<small>Ajuste a navegação ao seu jeito</small></h3><button type="button" class="icon-btn" data-close-panel aria-label="Fechar">${icon('x')}</button></div>
      <div class="panel-body">
        <div class="a11y-group"><h4>Tamanho do texto</h4><div class="font-ctrl"><button type="button" data-font="-1" aria-label="Diminuir texto">A−</button><output id="fontOut">${Math.round(a11y.font * 100)}%</output><button type="button" data-font="1" aria-label="Aumentar texto">A+</button><button type="button" data-font="0" aria-label="Tamanho padrão">${icon('refresh')}</button></div></div>
        <div class="a11y-group"><h4>Visual</h4><div class="a11y-grid">${opt('contrast', 'contrast', 'Alto contraste')}${opt('links', 'link', 'Destacar links')}${opt('spacing', 'type', 'Espaçamento (dislexia)')}${opt('cursor', 'pointer', 'Cursor grande')}${opt('motion', 'pause', 'Pausar animações')}</div></div>
        <div class="a11y-group"><h4>Modo de cor (daltonismo)</h4><div class="a11y-grid">${vis('normal', 'Padrão')}${vis('protanopia', 'Protanopia')}${vis('deuteranopia', 'Deuteranopia')}${vis('tritanopia', 'Tritanopia')}${vis('grayscale', 'Escala de cinza')}</div></div>
        <div class="a11y-group"><h4>Leitura em voz alta</h4>
          <div class="a11y-grid"><button type="button" class="a11y-opt" id="ttsPlay">${icon('play')}Ouvir página</button><button type="button" class="a11y-opt" id="ttsPause">${icon('pause')}Pausar</button><button type="button" class="a11y-opt" id="ttsStop">${icon('stop')}Parar</button>
          <label class="a11y-opt" style="cursor:default">${icon('volume')}<select id="ttsRate" class="select" style="min-height:30px;padding:2px 26px 2px 8px;border:0;background-position:right 4px center" aria-label="Velocidade da leitura"><option value="0.8">Lenta</option><option value="1" selected>Normal</option><option value="1.25">Rápida</option></select></label></div>
          <p class="text-xs text-subtle mt-1 mb-0" id="ttsStatus" role="status"></p></div>
        <div class="a11y-group"><button type="button" class="btn btn-outline btn-sm btn-block" id="a11yReset">${icon('refresh')}Restaurar padrões</button>
          <p class="text-xs text-subtle mt-1 mb-0">Tradução para Libras disponível pelo botão do VLibras (mão azul) na lateral da tela.</p></div>
      </div>`;
    document.body.appendChild(p);
    const btn = $('#a11yBtn');
    btn.addEventListener('click', () => togglePanel(p, btn));
    p.addEventListener('click', (e) => {
      if (e.target.closest('[data-close-panel]')) return togglePanel(p, btn, false);
      const t = e.target.closest('[data-a11y]');
      if (t) { const k = t.dataset.a11y; a11y[k] = !a11y[k]; t.setAttribute('aria-pressed', a11y[k]); applyA11y(); }
      const v = e.target.closest('[data-vision]');
      if (v) { a11y.vision = v.dataset.vision; $$('[data-vision]', p).forEach((x) => x.setAttribute('aria-pressed', x === v)); applyA11y(); }
      const f = e.target.closest('[data-font]');
      if (f) { const d = +f.dataset.font; a11y.font = d === 0 ? 1 : Math.min(1.5, Math.max(0.85, Math.round((a11y.font + d * 0.1) * 100) / 100)); $('#fontOut').textContent = Math.round(a11y.font * 100) + '%'; applyA11y(); }
    });
    $('#a11yReset').addEventListener('click', () => {
      Object.assign(a11y, { font: 1, contrast: false, links: false, spacing: false, cursor: false, motion: false, vision: 'normal' });
      $$('[data-a11y]', p).forEach((x) => x.setAttribute('aria-pressed', 'false'));
      $$('[data-vision]', p).forEach((x) => x.setAttribute('aria-pressed', x.dataset.vision === 'normal'));
      $('#fontOut').textContent = '100%'; applyA11y(); toast('Preferências restauradas', '', 'info', 2500);
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && p.classList.contains('open')) togglePanel(p, btn, false); });
    initTTS();
  }

  function initTTS() {
    const status = $('#ttsStatus');
    if (!('speechSynthesis' in window)) { status.textContent = 'Seu navegador não oferece leitura em voz alta.'; ['ttsPlay', 'ttsPause', 'ttsStop'].forEach((id) => { $('#' + id).disabled = true; }); return; }
    const synth = window.speechSynthesis;
    let queue = []; let idx = 0; let current = null; let stopped = true;
    const clear = () => { if (current) current.classList.remove('tts-highlight'); current = null; };
    const speakNext = () => {
      clear();
      if (stopped || idx >= queue.length) { if (!stopped) status.textContent = 'Leitura concluída.'; stopped = true; return; }
      current = queue[idx++]; current.classList.add('tts-highlight');
      current.scrollIntoView({ block: 'center', behavior: a11y.motion ? 'auto' : 'smooth' });
      const ut = new SpeechSynthesisUtterance(current.innerText);
      ut.lang = 'pt-BR'; ut.rate = +$('#ttsRate').value;
      const v = synth.getVoices().find((x) => /pt(-|_)BR/i.test(x.lang)); if (v) ut.voice = v;
      ut.onend = speakNext; ut.onerror = (ev) => { if (ev.error !== 'interrupted' && ev.error !== 'canceled') speakNext(); };
      synth.speak(ut);
    };
    $('#ttsPlay').addEventListener('click', () => {
      if (synth.paused) { synth.resume(); status.textContent = 'Lendo a página...'; return; }
      synth.cancel();
      queue = $$('main h1, main h2, main h3, main p, main li').filter((el) => el.offsetParent !== null && el.innerText.trim().length > 1 && !el.closest('.no-tts'));
      idx = 0; stopped = false; status.textContent = 'Lendo a página...'; speakNext();
    });
    $('#ttsPause').addEventListener('click', () => { if (synth.speaking && !synth.paused) { synth.pause(); status.textContent = 'Leitura pausada.'; } });
    $('#ttsStop').addEventListener('click', () => { stopped = true; synth.cancel(); clear(); status.textContent = 'Leitura interrompida.'; });
    window.addEventListener('beforeunload', () => synth.cancel());
  }

  /* Assistente virtual */
  function buildChat() {
    const p = document.createElement('div');
    p.className = 'panel a11y-exempt'; p.id = 'chatPanel'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Assistente virtual Orbis');
    p.innerHTML = `<div class="panel-head"><img src="assets/img/brand/orbis-mark-64.png" alt="" width="36" height="36" style="border-radius:50%"><h3>Assistente Orbis<small><span class="dot" style="color:var(--success)"></span> Online agora</small></h3><button type="button" class="icon-btn" data-close-panel aria-label="Fechar">${icon('x')}</button></div>
      <div class="panel-body"><div class="chat-messages" id="chatMsgs" aria-live="polite"></div></div>
      <form class="chat-form" id="chatForm"><label for="chatInput" class="sr-only">Mensagem</label><input class="input" id="chatInput" placeholder="Digite sua pergunta..." autocomplete="off" maxlength="300"><button class="btn" type="submit" aria-label="Enviar">${icon('send')}</button></form>`;
    document.body.appendChild(p);
    const btn = $('#chatBtn'); const msgs = $('#chatMsgs'); const body = $('.panel-body', p);
    let started = false;
    btn.addEventListener('click', () => {
      togglePanel(p, btn);
      if (!started) { started = true; const u = O.user(); bot(`Olá${u ? ', ' + esc(u.name.split(' ')[0]) : ''}! 👋 Sou o assistente da Orbis. Posso buscar vagas, explicar como se candidatar ou indicar ferramentas de carreira. Como posso ajudar?`, ['Buscar vagas', 'Como me candidatar?', 'Dicas de entrevista', 'Falar com a equipe']); }
    });
    $('[data-close-panel]', p).addEventListener('click', () => togglePanel(p, btn, false));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && p.classList.contains('open')) togglePanel(p, btn, false); });
    const add = (html, who) => { const d = document.createElement('div'); d.className = 'msg ' + who; d.innerHTML = html; msgs.appendChild(d); body.scrollTop = body.scrollHeight; return d; };
    function bot(html, quick = []) {
      const t = add('<span class="typing"><span></span><span></span><span></span></span>', 'bot');
      setTimeout(() => {
        t.innerHTML = html;
        if (quick.length) { const q = document.createElement('div'); q.className = 'chat-quick'; q.innerHTML = quick.map((x) => `<button type="button">${esc(x)}</button>`).join(''); msgs.appendChild(q); }
        body.scrollTop = body.scrollHeight;
      }, 550);
    }
    msgs.addEventListener('click', (e) => { const b = e.target.closest('.chat-quick button'); if (b) { b.parentElement.remove(); ask(b.textContent); } });
    $('#chatForm').addEventListener('submit', (e) => { e.preventDefault(); const i = $('#chatInput'); const v = i.value.trim(); if (!v) return; i.value = ''; ask(v); });

    const STOP = new Set('a o as os de da do das dos e em um uma para por com que vaga vagas emprego empregos trabalho quero procuro tem ha há me mim eu na no nas nos sobre buscar busco encontrar alguma algum preciso ver de'.split(' '));
    function ask(text) {
      add(esc(text), 'user');
      const q = norm(text);
      const has = (...w) => w.some((x) => q.includes(x));
      if (has('ola', 'oi', 'bom dia', 'boa tarde', 'boa noite', 'e ai')) return bot('Olá! Em que posso ajudar? Você pode me pedir, por exemplo, “vagas de administrativo” ou “vagas em Catanduva”.', ['Buscar vagas', 'Criar conta']);
      if (has('obrigad', 'valeu', 'agradec')) return bot('Por nada! Se precisar de mais alguma coisa, é só chamar. Boa sorte na sua jornada! 🚀');
      if (has('falar com', 'humano', 'atendente', 'equipe', 'contato', 'telefone', 'email', 'e-mail', 'whatsapp')) return bot(`Você pode falar com a nossa equipe pelo <a href="contato.html">formulário de contato</a> ou pelo e-mail <a href="mailto:${O.config.email}">${O.config.email}</a>. Respondemos em até 1 dia útil.`);
      if (has('candidat', 'aplicar', 'inscrever', 'inscricao')) return bot('Para se candidatar: <ul><li>Crie sua conta (é grátis)</li><li>Complete seu perfil e anexe o currículo</li><li>Abra a vaga e clique em <strong>Candidatar-se</strong></li></ul>Depois é só acompanhar em <a href="candidaturas.html">Minhas candidaturas</a>.', ['Buscar vagas', 'Criar conta']);
      if (has('cadastr', 'criar conta', 'registr')) return bot('Criar sua conta leva menos de 1 minuto: <a href="cadastro.html">clique aqui para se cadastrar</a>. 😊');
      if (has('senha', 'login', 'entrar', 'acessar')) return bot('Você pode <a href="login.html">entrar aqui</a>. Esqueceu a senha? Use a <a href="recuperar-senha.html">recuperação de senha</a>.');
      if (has('curriculo', 'cv')) return bot('No seu <a href="perfil.html">perfil</a> você preenche experiências, formação e habilidades, anexa seu PDF e ainda pode <strong>gerar um currículo pronto para imprimir</strong>. Veja também: <a href="artigo.html?slug=curriculo-que-chama-atencao">como montar um currículo que chama atenção</a>.');
      if (has('entrevista')) return bot('Na <a href="preparacao-entrevistas.html">Preparação para entrevistas</a> você encontra checklist, guia das perguntas mais comuns e um <a href="preparacao-entrevistas.html#simulador">simulador com avaliação automática</a>.');
      if (has('carreira', 'orientac', 'mudar de area', 'nao sei')) return bot('Faça o <a href="orientacao-carreira.html">diagnóstico de Orientação de Carreira</a>: em 2 minutos você recebe sugestões de áreas, vagas e próximos passos.');
      if (has('habilidade', 'curso', 'estudar', 'aprender')) return bot('Na trilha de <a href="desenvolvimento-habilidades.html">Desenvolvimento de Habilidades</a> você monta um plano de estudos e acompanha seu progresso.');
      if (has('empresa', 'anunciar', 'recrutar', 'contratar', 'plano')) return bot('É empresa e quer contratar? Veja os planos em <a href="para-empresas.html">Para empresas</a> — o plano Essencial é gratuito.');
      if (has('acessib', 'libras', 'daltonismo', 'fonte', 'contraste')) return bot('Clique no botão de acessibilidade (ícone de pessoa, acima deste chat) para ajustar fonte, contraste, cores e leitura em voz alta. O VLibras traduz o conteúdo para Libras.');
      if (has('salario', 'quanto paga', 'remuneracao')) return bot('As faixas salariais aparecem em cada vaga. Na <a href="vagas.html">busca de vagas</a> você pode ordenar por <strong>maior salário</strong>.');
      if (has('ia', 'inteligencia artificial', 'dify')) return bot(`Quer conversar com o nosso assistente de IA? <a href="${O.config.difyChat}" target="_blank" rel="noopener">Abrir assistente com IA</a> (abre em nova aba).`);
      // Busca de vagas por palavras-chave / cidades / áreas
      const words = q.split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !STOP.has(w));
      if (has('buscar vagas') || !words.length) return bot('Claro! Me diga a área, cargo ou cidade. Exemplos: “administrativo”, “caixa”, “tecnologia”, “Bebedouro”.', ['Administrativo', 'Tecnologia', 'Varejo', 'Alimentação']);
      const scored = D.jobs.map((j) => { const hay = norm(`${j.title} ${j.area} ${j.city} ${(O.getCompany(j.company) || {}).name} ${j.skills.join(' ')}`); return { j, s: words.filter((w) => hay.includes(w)).length }; }).filter((x) => x.s > 0).sort((a, b) => b.s - a.s || a.j.daysAgo - b.j.daysAgo);
      if (!scored.length) return bot(`Não encontrei vagas para “${esc(text)}”. Tente outra palavra ou <a href="vagas.html">veja todas as vagas</a>. Se preferir, <a href="contato.html">fale com a equipe</a>.`, ['Buscar vagas']);
      const top = scored.slice(0, 4).map(({ j }) => `<li><a href="vaga.html?id=${encodeURIComponent(j.id)}">${esc(j.title)}</a> — ${esc(O.getCompany(j.company).name)}, ${esc(j.city)}</li>`).join('');
      bot(`Encontrei <strong>${plural(scored.length, 'vaga')}</strong>. Algumas delas:<ul>${top}</ul><a href="vagas.html?q=${encodeURIComponent(words.join(' '))}">Ver todos os resultados →</a>`);
    }
  }

  /* VLibras (Libras) — carregado sob demanda, sem quebrar a página se indisponível */
  function loadVLibras() {
    if (document.body.dataset.novlibras !== undefined) return;
    const w = document.createElement('div');
    w.setAttribute('vw', ''); w.className = 'enabled a11y-exempt';
    w.innerHTML = '<div vw-access-button class="active"></div><div vw-plugin-wrapper><div class="vw-plugin-top-wrapper"></div></div>';
    document.body.appendChild(w);
    const s = document.createElement('script');
    s.src = 'https://vlibras.gov.br/app/vlibras-plugin.js'; s.async = true;
    s.onload = () => { try { if (window.VLibras) new window.VLibras.Widget('https://vlibras.gov.br/app'); } catch (e) { /* indisponível */ } };
    s.onerror = () => w.remove();
    document.body.appendChild(s);
  }

  /* Banner de cookies (LGPD) */
  function cookieBar() {
    if (store.get('cookies')) return;
    const b = document.createElement('div');
    b.className = 'cookie-bar a11y-exempt'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Aviso de cookies');
    b.innerHTML = `<h4>🍪 Sua privacidade importa</h4><p>Usamos armazenamento local e cookies essenciais para manter sua sessão e preferências, e opcionais para melhorar a experiência. Saiba mais na <a href="privacidade.html">Política de Privacidade</a>.</p>
      <div class="actions"><button class="btn btn-sm" data-c="all">Aceitar todos</button><button class="btn btn-outline btn-sm" data-c="essential">Apenas essenciais</button><button class="btn btn-ghost btn-sm" data-c="prefs">Personalizar</button></div>`;
    document.body.appendChild(b);
    b.addEventListener('click', (e) => {
      const c = e.target.closest('[data-c]'); if (!c) return;
      if (c.dataset.c === 'prefs') { cookiePrefs(); return; }
      store.set('cookies', { essential: true, analytics: c.dataset.c === 'all', marketing: c.dataset.c === 'all', date: new Date().toISOString() });
      b.remove();
    });
  }
  function cookiePrefs() {
    const cur = store.get('cookies', { analytics: false, marketing: false });
    const row = (k, t, d, dis, on) => `<div class="settings-row"><div><h4>${t}</h4><p>${d}</p></div><label class="switch"><input type="checkbox" name="${k}" ${on ? 'checked' : ''} ${dis ? 'disabled' : ''}><span class="track"></span><span class="sr-only">${t}</span></label></div>`;
    const { el, close } = O.modal({
      title: 'Preferências de cookies', subtitle: 'Escolha quais categorias você permite.',
      body: `<form id="ckForm">${row('essential', 'Essenciais', 'Necessários para login, segurança e preferências. Sempre ativos.', true, true)}${row('analytics', 'Desempenho', 'Ajudam a entender como o site é usado para melhorá-lo.', false, cur.analytics)}${row('marketing', 'Personalização', 'Permitem recomendações de vagas e conteúdos mais relevantes.', false, cur.marketing)}</form>`,
      footer: '<button class="btn btn-outline" data-close>Cancelar</button><button class="btn" data-save-ck>Salvar preferências</button>'
    });
    $('[data-save-ck]', el).addEventListener('click', () => {
      const f = $('#ckForm', el);
      store.set('cookies', { essential: true, analytics: f.analytics.checked, marketing: f.marketing.checked, date: new Date().toISOString() });
      const bar = $('.cookie-bar'); if (bar) bar.remove();
      close(); toast('Preferências salvas', '', 'success', 2500);
    });
  }

  /* Animações de entrada */
  function reveal() {
    const els = $$('.reveal');
    if (!('IntersectionObserver' in window) || a11y.motion) { els.forEach((e) => e.classList.add('in')); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -40px 0px', threshold: 0.05 });
    els.forEach((e) => io.observe(e));
    // Segurança: garante visibilidade caso o observador não dispare (ex.: impressão, captura de tela)
    setTimeout(() => els.forEach((e) => e.classList.add('in')), 2500);
  }
  O.reveal = reveal;

  /* Contadores animados */
  O.countUp = function (el, to, suffix = '') {
    if (a11y.motion) { el.textContent = to.toLocaleString('pt-BR') + suffix; return; }
    const start = performance.now(); const dur = 1200;
    const step = (t) => { const p = Math.min(1, (t - start) / dur); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))).toLocaleString('pt-BR') + suffix; if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };

  /* Accordion genérico */
  O.bindAccordion = function (root = document) {
    $$('.acc-btn', root).forEach((b) => {
      if (b.dataset.bound) return; b.dataset.bound = '1';
      const panel = document.getElementById(b.getAttribute('aria-controls'));
      b.addEventListener('click', () => { const open = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', open); panel.hidden = !open; });
    });
  };
  O.accordionHTML = (items, prefix = 'acc') => `<div class="accordion">${items.map((it, i) => `<div class="acc-item"><h3 style="margin:0;font-size:inherit"><button type="button" class="acc-btn" aria-expanded="false" aria-controls="${prefix}-${i}">${esc(it.q)}${icon('down')}</button></h3><div class="acc-panel" id="${prefix}-${i}" hidden><p>${esc(it.a)}</p></div></div>`).join('')}</div>`;

  /* Abas genéricas */
  O.bindTabs = function (root, onChange) {
    const tabs = $$('[role=tab]', root);
    const select = (t, focus) => {
      tabs.forEach((x) => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; const p = document.getElementById(x.getAttribute('aria-controls')); if (p) p.hidden = !on; });
      if (focus) t.focus();
      if (onChange) onChange(t);
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') select(tabs[(i + 1) % tabs.length], true);
        if (e.key === 'ArrowLeft') select(tabs[(i - 1 + tabs.length) % tabs.length], true);
      });
    });
    return select;
  };

  /* Menu lateral da área logada */
  O.renderDashNav = function (active) {
    const host = $('#dashNav'); const u = O.user(); if (!host || !u) return;
    const apps = u.applications.filter((a) => a.status !== 'retirada').length;
    const unread = u.notifications.filter((n) => !n.read).length;
    const item = (key, href, ico, label, count) => `<a href="${href}" class="${active === key ? 'active' : ''}" ${active === key ? 'aria-current="page"' : ''}>${icon(ico)}${label}${count ? `<span class="count">${count}</span>` : ''}</a>`;
    host.innerHTML = item('painel', 'painel.html', 'dashboard', 'Visão geral', unread) + item('perfil', 'perfil.html', 'user', 'Meu perfil') + item('candidaturas', 'candidaturas.html', 'send', 'Candidaturas', apps)
      + item('salvas', 'candidaturas.html?tab=salvas', 'bookmark', 'Vagas salvas', u.saved.length) + item('curriculo', 'curriculo.html', 'printer', 'Gerar currículo') + '<hr>'
      + item('config', 'configuracoes.html', 'settings', 'Configurações') + `<a href="#" data-logout-side>${icon('logout')}Sair</a>`;
    $('[data-logout-side]', host).addEventListener('click', (e) => { e.preventDefault(); logout(true); });
  };

  /* Ícones declarados no HTML: <span data-icon="nome"></span> */
  O.hydrateIcons = function (root = document) {
    $$('[data-icon]', root).forEach((el) => {
      const svg = icon(el.dataset.icon);
      if (el.className) { el.innerHTML = svg; el.removeAttribute('data-icon'); } else el.outerHTML = svg;
    });
  };

  /* ---------------------------------------------------------------------
     INICIALIZAÇÃO
     --------------------------------------------------------------------- */
  O.hydrateIcons();
  advanceApplications();
  renderHeader();
  renderFooter();
  renderFabs();
  cookieBar();
  reveal();
  if (!document.querySelector('.skip-link')) {
    const sk = document.createElement('a'); sk.className = 'skip-link'; sk.href = '#conteudo'; sk.textContent = 'Pular para o conteúdo';
    document.body.prepend(sk);
  }
  const mainEl = $('main'); if (mainEl && !mainEl.id) mainEl.id = 'conteudo';
  if (mainEl) mainEl.setAttribute('tabindex', '-1');

  // Mensagens entre páginas (ex.: "Você saiu da conta")
  try { const f = JSON.parse(sessionStorage.getItem('orbis.flash') || 'null'); if (f) { sessionStorage.removeItem('orbis.flash'); setTimeout(() => toast(f[0], f[1], f[2]), 300); } } catch (e) { /* */ }
  O.flash = (title, text, type = 'success') => sessionStorage.setItem('orbis.flash', JSON.stringify([title, text, type]));

  // Sincroniza abas abertas (login/logout em outra aba)
  window.addEventListener('storage', (e) => { if (e.key === 'orbis.session') location.reload(); });

  if ('requestIdleCallback' in window) requestIdleCallback(loadVLibras, { timeout: 3000 }); else setTimeout(loadVLibras, 1500);
})();
