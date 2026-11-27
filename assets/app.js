(() => {
  const config = window.MR_MAHIR;
  const digits = config.whatsapp.replace(/\D/g, '');
  document.querySelectorAll('[data-whatsapp]').forEach(link => {
    const name = link.dataset.whatsapp;
    const message = name ? `Hello MR MAHIR, I would like to know more about ${name}.` : 'Hello MR MAHIR, I would like to know more about your products.';
    link.href = `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
  });
  document.querySelectorAll('[data-phone]').forEach(link => {
    link.href = `tel:+${digits}`;
    if (link.hasAttribute('data-phone-label')) link.textContent = config.phoneDisplay;
  });
  document.querySelectorAll('[data-map]').forEach(link => link.href = config.mapUrl);
  if (config.address) document.querySelectorAll('[data-address]').forEach(node => node.textContent = config.address);
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  const closeMenu = () => { toggle?.setAttribute('aria-expanded', 'false'); nav?.classList.remove('is-open'); };
  toggle?.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('is-open', !expanded);
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
  document.addEventListener('click', event => { if (!event.target.closest('.header-inner')) closeMenu(); });
  document.querySelectorAll('.faq details').forEach(item => item.addEventListener('toggle', () => {
    if (item.open) document.querySelectorAll('.faq details').forEach(other => { if (other !== item) other.open = false; });
  }));
  if (config.publicOrigin) {
    const origin = config.publicOrigin.replace(/\/$/, '');
    const url = `${origin}${location.pathname}`;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.append(canonical); }
    canonical.href = url;
  }
})();
