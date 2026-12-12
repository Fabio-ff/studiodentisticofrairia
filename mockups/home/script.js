// Mockup behaviour only: nothing here is sent anywhere.
(() => {
  const dialog = document.getElementById('richiesta');
  const form = dialog.querySelector('[data-request]');
  const fields = form.querySelector('.fields');
  const sent = form.querySelector('.sent');

  // Sticky header hairline
  const header = document.querySelector('.site-header');
  const onScroll = () => header.classList.toggle('is-stuck', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Open / close the request dialog
  document.querySelectorAll('[data-open-request]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      fields.hidden = false;
      sent.hidden = true;
      if (el.dataset.reason) form.elements.motivo.value = el.dataset.reason;
      dialog.showModal();
      form.elements.nome.focus();
    });
  });
  dialog.querySelectorAll('[data-close]').forEach((el) => el.addEventListener('click', () => dialog.close()));
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });

  // Deep link: /#richiesta opens the form directly
  if (location.hash === '#richiesta') { dialog.showModal(); }


  // Validation with messages that name the problem and the fix
  const messages = {
    nome: 'Scrivi nome e cognome, così sappiamo chi cercare.',
    telefono: 'Scrivi un numero di telefono a cui richiamarti.',
    motivo: 'Scegli il motivo, anche solo indicativo.',
    privacy: 'Serve il tuo consenso per poterti ricontattare.',
  };
  const setError = (name, on) => {
    const input = form.elements[name];
    const err = document.getElementById(`rq-${name}-err`);
    input.setAttribute('aria-invalid', on ? 'true' : 'false');
    if (on) input.setAttribute('aria-describedby', err.id);
    err.textContent = on ? messages[name] : '';
  };
  const valid = (name) => {
    const input = form.elements[name];
    if (name === 'privacy') return input.checked;
    if (name === 'telefono') return input.value.replace(/\D/g, '').length >= 6;
    return input.value.trim() !== '';
  };
  Object.keys(messages).forEach((name) => {
    form.elements[name].addEventListener('change', () => setError(name, !valid(name)));
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const bad = Object.keys(messages).filter((name) => !valid(name));
    Object.keys(messages).forEach((name) => setError(name, bad.includes(name)));
    if (bad.length) { form.elements[bad[0]].focus(); return; }
    fields.hidden = true;
    sent.hidden = false;
    sent.focus();
    form.reset();
  });

  // Newsletter (mock)
  const news = document.querySelector('[data-news]');
  news.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = news.querySelector('.form-msg');
    const email = news.elements.email;
    const consent = news.querySelector('[type=checkbox]');
    const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
    msg.classList.toggle('is-error', !okEmail || !consent.checked);
    email.setAttribute('aria-invalid', okEmail ? 'false' : 'true');
    if (!okEmail) { msg.textContent = 'Controlla l\'indirizzo email: sembra incompleto.'; email.focus(); return; }
    if (!consent.checked) { msg.textContent = 'Spunta il consenso per iscriverti.'; consent.focus(); return; }
    msg.textContent = 'Iscrizione registrata (bozza: nessuna email viene inviata).';
    news.reset();
  });

  // Placeholders: links whose destination is not known yet
  document.querySelectorAll('a[data-placeholder]').forEach((a) => {
    a.addEventListener('click', (e) => e.preventDefault());
    a.title = 'Segnaposto: il dato arriva dallo studio';
  });

  // Mobile menu
  const menuBtn = document.querySelector('.menu-btn');
  const menu = document.getElementById('menu');
  const setMenu = (open) => { menu.classList.toggle('is-open', open); menuBtn.setAttribute('aria-expanded', String(open)); };
  menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  // Mobile action bar: only once the hero actions have scrolled away
  const bar = document.querySelector('.mobile-bar');
  new IntersectionObserver(([entry]) => bar.classList.toggle('is-visible', !entry.isIntersecting))
    .observe(document.querySelector('.hero .actions'));

  // Draft-only logo comparison
  const buttons = document.querySelectorAll('[data-logo-set]');
  buttons.forEach((b) => b.addEventListener('click', () => {
    document.body.dataset.logo = b.dataset.logoSet;
    buttons.forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
  }));
  document.body.dataset.logo = document.body.dataset.logo || 'attuale';

  // Draft-only section order comparison: assurances first, or the need picker first
  const assurances = document.querySelector('.assurances');
  const needs = document.querySelector('.needs');
  const orderButtons = document.querySelectorAll('[data-order-set]');
  orderButtons.forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.orderSet === 'bisogni') assurances.before(needs); else needs.before(assurances);
    orderButtons.forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
  }));
  if (location.hash === '#ordine-bisogni') document.querySelector('[data-order-set="bisogni"]').click();
  if (location.hash === '#logo-nuovo') document.querySelector('[data-logo-set="nuovo"]').click();
  if (location.hash === '#menu') setMenu(true);
})();
