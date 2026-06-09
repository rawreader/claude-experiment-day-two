// Site interactivity: scroll reveals, active-nav tracking, mobile menu,
// publication filter, and email obfuscation.

document.addEventListener('DOMContentLoaded', () => {

  /* ── Scroll reveals ───────────────────────────────────────────────── */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ── Active nav tracking ──────────────────────────────────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__links a');
  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    sections.forEach((s) => navObserver.observe(s));
  }

  /* ── Mobile menu ──────────────────────────────────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-menu__link');

  const closeMenu = () => {
    hamburger.classList.remove('is-open');
    mobileMenu.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  hamburger.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('is-open');
    hamburger.classList.toggle('is-open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    mobileMenu.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  });
  mobileLinks.forEach((link) => link.addEventListener('click', closeMenu));

  /* ── Publication filter ───────────────────────────────────────────── */
  const filterBtns = document.querySelectorAll('.pub-filter__btn');
  const pubCards = document.querySelectorAll('.card--pub');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      pubCards.forEach((card) => {
        const show = filter === 'all' || card.dataset.type === filter;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  /* ── Email obfuscation ────────────────────────────────────────────── */
  const emailLink = document.querySelector('.contact__email-link');
  const emailNote = document.querySelector('.contact__email-note');
  if (emailLink) {
    const addr = `${emailLink.dataset.user}@${emailLink.dataset.domain}`;
    emailLink.addEventListener('click', (e) => {
      e.preventDefault();
      emailLink.textContent = addr;
      emailLink.href = `mailto:${addr}`;
      if (emailNote) emailNote.remove();
    });
  }
});
