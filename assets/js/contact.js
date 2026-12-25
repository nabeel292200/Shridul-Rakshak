/* Family contact numbers, shown between the celebrations and the closing note. */
(() => {
  'use strict';
  const cfg = window.OLIVE_CONFIG?.contact;
  const root = document.getElementById('sections');
  if (!cfg?.people?.length || !root) return;

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const phoneIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h3.5l1.6 4.2-2.2 1.4a11 11 0 0 0 6.5 6.5l1.4-2.2L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4z"/></svg>';
  const waIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l1.3-4A8 8 0 1 1 8.4 19z"/><path d="M9.2 8.6c.3 2.6 2.6 5 5.2 5.4l1-1.2-1.7-.9-.8.7a4.6 4.6 0 0 1-2.4-2.4l.7-.8-.9-1.7z"/></svg>';
  const pretty = (n) => `+91 ${n.slice(0, 5)} ${n.slice(5)}`;

  const people = cfg.people.map((p) => {
    const n = String(p.phone).replace(/\D/g, '').slice(-10);
    return `<li>
      <p class="zt-cname">${esc(p.name)}</p>
      <a class="zt-cnum" href="tel:+91${n}">${pretty(n)}</a>
      <div class="btns">
        <a class="btn" href="tel:+91${n}">${phoneIcon}${esc(cfg.callLabel || 'Call')}</a>
        <a class="btn" href="https://wa.me/91${n}" target="_blank" rel="noopener">${waIcon}${esc(cfg.whatsappLabel || 'WhatsApp')}</a>
      </div>
    </li>`;
  }).join('');

  const section = document.createElement('section');
  section.className = 'sec alt zt-contact';
  section.innerHTML = `
    <div class="frame in">
      <p class="eyebrow">${esc(cfg.eyebrow || '')}</p><h2 class="h2">${esc(cfg.heading || 'Contact')}</h2><div class="orn"><i></i></div>
      <ul class="zt-contacts">${people}</ul>
      <img class="sprig br" src="./assets/images/sprig-v2.webp" alt="" aria-hidden="true" />
    </div>`;

  const place = () => {
    if (root.contains(section)) return;
    const closing = root.querySelector('.closing');
    if (closing) closing.before(section);
  };
  new MutationObserver(place).observe(root, { childList: true });
  place();
})();
