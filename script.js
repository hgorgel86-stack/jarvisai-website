(() => {
  const menu = document.querySelector('.menu');
  const nav = document.querySelector('#nav');
  const backTop = document.querySelector('.back-top');

  const closeMenu = () => {
    if (!menu || !nav) return;
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Menüyü aç');
    document.body.classList.remove('menu-open');
  };

  if (menu && nav) {
    menu.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(isOpen));
      menu.setAttribute('aria-label', isOpen ? 'Menüyü kapat' : 'Menüyü aç');
      document.body.classList.toggle('menu-open', isOpen);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
    document.addEventListener('click', event => {
      if (nav.classList.contains('open') && !nav.contains(event.target) && !menu.contains(event.target)) closeMenu();
    });
  }

  // Reveal sections as they enter the viewport; keep content visible if motion is reduced.
  const revealItems = document.querySelectorAll('.statement, .feature-card, .vision-content, .updates-row, .faq-list details, .final-cta');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    revealItems.forEach(item => item.classList.add('will-reveal'));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  }

  // FAQ accordion: one answer open at a time.
  document.querySelectorAll('.faq-list details').forEach(detail => {
    detail.addEventListener('toggle', () => {
      if (detail.open) document.querySelectorAll('.faq-list details').forEach(other => {
        if (other !== detail) other.open = false;
      });
    });
  });

  const updateBackTop = () => {
    if (backTop) backTop.classList.toggle('visible', window.scrollY > 500);
  };
  window.addEventListener('scroll', updateBackTop, { passive: true });
  updateBackTop();
})();
