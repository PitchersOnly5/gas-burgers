// Gas Burgers — hash router + menu renderer. No dependencies; works from file://.
document.body.classList.remove('no-js');

const pages = [...document.querySelectorAll('.page')];

function route() {
  const id = (location.hash || '#home').slice(1);
  const known = pages.some(p => p.id === id);
  const target = known ? id : 'home';
  pages.forEach(p => p.classList.toggle('active', p.id === target));
  document.querySelectorAll('a[data-page]').forEach(a =>
    a.classList.toggle('current', a.getAttribute('href') === '#' + target));
  window.scrollTo(0, 0);
  const nav = document.querySelector('.topnav');
  nav.classList.remove('open');
  nav.querySelector('.nav-toggle').setAttribute('aria-expanded', 'false');
}

window.addEventListener('hashchange', route);

// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
toggle.addEventListener('click', () => {
  const nav = document.querySelector('.topnav');
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});

// Menu board renderer (data from js/menu-data.js)
function renderMenu() {
  const board = document.querySelector('#menu .menu-board');
  const chips = document.querySelector('#menu .menu-chips');
  if (!board || typeof GB_MENU === 'undefined') return;

  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  board.insertAdjacentHTML('beforeend', GB_MENU.map(sec => `
    <section class="menu-section" id="ms-${slug(sec.section)}">
      <h3 class="menu-section-title">${sec.section}</h3>
      ${sec.note ? `<p class="menu-note">${sec.note}</p>` : ''}
      <ul class="menu-items">${sec.items.map(it => `
        <li>
          <div class="mi-head">
            <span class="mi-name">${it.name}</span>
            <span class="mi-dots"></span>
            <span class="mi-price">${it.price}</span>
          </div>
          ${it.desc ? `<p class="mi-desc">${it.desc}</p>` : ''}
        </li>`).join('')}
      </ul>
    </section>`).join(''));

  chips.innerHTML = GB_MENU.map(sec =>
    `<a href="#ms-${slug(sec.section)}">${sec.section}</a>`).join('');

  // Chip clicks scroll within the menu page without triggering the router
  chips.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a) return;
    e.preventDefault();
    document.querySelector(a.getAttribute('href'))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

renderMenu();
route();

// Scroll reveals — cards and grid items rise in as they enter the viewport.
// Skipped entirely for reduced-motion users (CSS shows everything statically).
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.15 });
  document.querySelectorAll(
    '.sourcing-grid li, .sig-photo, .sig-card, .review-card, .event-card, ' +
    '.timeline-track li, .visit-card, .vibe-strip li, .story-photo, .journey-strip figure, .product-card'
  ).forEach(el => { el.classList.add('reveal'); io.observe(el); });
}

// ---------------------------------------------------------------------------
// List-builder popup — 3 steps: question → email (offer) → SMS.
// Demo build: submissions stay in the browser. Post-sale, POST each step to an
// ESP (Klaviyo / Mailchimp / Toast marketing) instead of just advancing.
// Shows once per browser session; footer "Join the list" reopens it anytime.
// ---------------------------------------------------------------------------
(function () {
  const backdrop = document.getElementById('gb-popup');
  if (!backdrop) return;
  const popup = backdrop.querySelector('.popup');
  const steps = [...popup.querySelectorAll('.popup-step')];
  const dots = [...popup.querySelectorAll('.popup-dots span')];
  const SEEN_KEY = 'gb-popup-seen';
  let lastFocus = null;

  const compliments = {
    classic: 'A purist. Respect.',
    bert: 'The Fire Chief — bold choice.',
    smokey: 'Heat seeker. We like it.',
    veggie: 'The Eco Boost has you covered.'
  };

  function show(step) {
    steps.forEach(s => { s.hidden = s.dataset.step !== String(step); });
    dots.forEach((d, i) => d.classList.toggle('on', i === Math.min(step, 3) - 1));
    const first = steps[step - 1].querySelector('input, button:not(.popup-close)');
    if (first) first.focus();
  }

  function open() {
    lastFocus = document.activeElement;
    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    show(1);
  }

  function close() {
    backdrop.hidden = true;
    document.body.style.overflow = '';
    sessionStorage.setItem(SEEN_KEY, '1');
    if (lastFocus) lastFocus.focus();
  }

  // Step 1: question → personalize step 2's eyebrow
  popup.querySelectorAll('.popup-option').forEach(btn =>
    btn.addEventListener('click', () => {
      popup.querySelector('[data-compliment]').textContent =
        compliments[btn.dataset.answer] || 'Good answer.';
      show(2);
    }));

  // Steps 2–3: forms
  popup.querySelectorAll('.popup-form').forEach(form =>
    form.addEventListener('submit', e => {
      e.preventDefault();
      const error = form.parentElement.querySelector('.popup-error');
      if (form.dataset.form === 'email') {
        const v = form.email.value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { error.hidden = false; return; }
        error.hidden = true;
        show(3);
      } else {
        const digits = form.phone.value.replace(/\D/g, '');
        if (digits.length < 10) { error.hidden = false; return; }
        error.hidden = true;
        show(4);
      }
    }));

  popup.querySelector('[data-skip]').addEventListener('click', () => show(4));
  popup.querySelector('[data-done]').addEventListener('click', close);
  popup.querySelector('.popup-close').addEventListener('click', close);
  backdrop.addEventListener('click', e => { if (e.target === backdrop) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !backdrop.hidden) close(); });

  // Footer trigger reopens on demand (handy mid-pitch)
  document.querySelectorAll('[data-open-popup]').forEach(b => b.addEventListener('click', open));

  // Auto-show once per session, shortly after load.
  // Re-check the flag at fire time too — it may have been set after scheduling.
  if (!sessionStorage.getItem(SEEN_KEY)) {
    setTimeout(() => { if (!sessionStorage.getItem(SEEN_KEY) && backdrop.hidden) open(); }, 2400);
  }
})();
