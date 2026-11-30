/*
  SHARED SITE PARTS
  - The header (navigation) and footer are written ONCE here and added to
    every page automatically. To add a page to the menu, add it to NAV_LINKS.
  - The mobile menu button and the home-page quiz also live here.
*/

const SITE_NAME = 'Beyond the Impact'; // TODO: your team's brand name
const SITE_TAGLINE = 'Understanding traumatic brain injury';

const NAV_LINKS = [
  { key: 'home',        label: 'Home',                href: 'index.html' },
  { key: 'experiences', label: 'Experiences',         href: 'experiences.html' },
  { key: 'medical',     label: 'Medical Information', href: 'medical.html' },
  { key: 'research',    label: 'Research',            href: 'research.html' },
  { key: 'resources',   label: 'Resources',           href: 'resources.html' },
];

/* ---------- Header ---------- */
function renderHeader() {
  const slot = document.getElementById('site-header');
  if (!slot) return;
  const active = slot.dataset.active;

  const link = (l, mobile) => {
    const isActive = l.key === active;
    const base = mobile
      ? 'block rounded-lg px-3 py-2 text-base font-medium'
      : 'rounded-lg px-3 py-2 text-sm font-medium transition-colors';
    const state = isActive
      ? 'bg-brand-50 text-brand-700'
      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900';
    return `<a href="${l.href}" class="${base} ${state}" ${isActive ? 'aria-current="page"' : ''}>${l.label}</a>`;
  };

  slot.outerHTML = `
  <header class="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
    <a href="#main" class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-white focus:px-3 focus:py-2">Skip to content</a>
    <nav class="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6" aria-label="Main">
      <a href="index.html" class="flex items-center gap-2">
        <!-- TODO: replace this circle with your logo image, e.g. <img src="assets/images/logo.svg" class="h-9 w-9" alt=""> -->
        <span class="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 font-display text-lg font-bold text-white">B</span>
        <span class="font-display text-lg font-semibold text-slate-900">${SITE_NAME}</span>
      </a>
      <div class="hidden items-center gap-1 md:flex">
        ${NAV_LINKS.map(l => link(l, false)).join('')}
      </div>
      <button id="menu-button" class="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu">
        <svg class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
      </button>
    </nav>
    <div id="mobile-menu" class="hidden border-t border-slate-200 px-4 py-3 md:hidden">
      ${NAV_LINKS.map(l => link(l, true)).join('')}
    </div>
  </header>`;

  const btn = document.getElementById('menu-button');
  const menu = document.getElementById('mobile-menu');
  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('hidden') === false;
    btn.setAttribute('aria-expanded', String(open));
  });
}

/* ---------- Footer ---------- */
function renderFooter() {
  const slot = document.getElementById('site-footer');
  if (!slot) return;
  const year = new Date().getFullYear();

  slot.outerHTML = `
  <footer class="mt-24 border-t border-slate-200 bg-slate-50">
    <div class="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
      <div>
        <p class="font-display text-lg font-semibold text-slate-900">${SITE_NAME}</p>
        <p class="mt-2 text-sm text-slate-600">${SITE_TAGLINE}. A student science-communication project.</p>
      </div>
      <div>
        <p class="text-sm font-semibold text-slate-900">Explore</p>
        <ul class="mt-2 space-y-1 text-sm">
          ${NAV_LINKS.map(l => `<li><a class="text-slate-600 hover:text-brand-700" href="${l.href}">${l.label}</a></li>`).join('')}
        </ul>
      </div>
      <div class="rounded-xl border border-accent-400 bg-accent-100 p-4 text-sm text-slate-800">
        <p class="font-semibold">This site is for education, not medical advice.</p>
        <p class="mt-1">If someone has a head injury and symptoms are getting worse, call 911 or go to the emergency room.</p>
      </div>
    </div>
    <div class="border-t border-slate-200 py-4 text-center text-xs text-slate-500">
      © ${year} ${SITE_NAME} · <!-- TODO: team member names --> Team names here · Course name here
    </div>
  </footer>`;
}

/* ---------- Quiz (home page) ----------
   Gamification + public feedback. Edit the questions below.
   Each question: text, options, the index of the correct option (0 = first),
   and a short plain-language explanation. Check facts against your sources.
*/
const QUIZ = [
  {
    q: 'Is a concussion a type of traumatic brain injury?',
    options: ['Yes', 'No'],
    answer: 0,
    explain: 'A concussion is considered a mild traumatic brain injury. "Mild" describes the initial injury, not how much it can affect someone’s life.',
  },
  {
    q: 'Do you have to be knocked out (lose consciousness) to have a concussion?',
    options: ['Yes', 'No'],
    answer: 1,
    explain: 'Most concussions happen without anyone being knocked out.',
  },
  // TODO: add more questions, e.g.
  // { q: '...', options: ['A', 'B', 'C'], answer: 2, explain: '...' },
];

function renderQuiz() {
  const root = document.getElementById('quiz');
  if (!root) return;
  let i = 0, score = 0;

  const show = () => {
    if (i >= QUIZ.length) {
      root.innerHTML = `
        <p class="font-display text-2xl font-semibold text-slate-900">You got ${score} of ${QUIZ.length}!</p>
        <p class="mt-2 text-slate-600">Want to learn more? Visit the <a class="font-medium text-brand-700 underline" href="medical.html">Medical Information</a> page.</p>
        <button class="mt-6 rounded-lg bg-brand-600 px-4 py-2 font-medium text-white hover:bg-brand-700" id="quiz-restart">Try again</button>`;
      document.getElementById('quiz-restart').onclick = () => { i = 0; score = 0; show(); };
      return;
    }
    const item = QUIZ[i];
    root.innerHTML = `
      <p class="text-sm font-medium text-brand-700">Question ${i + 1} of ${QUIZ.length}</p>
      <p class="mt-2 font-display text-xl font-semibold text-slate-900">${item.q}</p>
      <div class="mt-5 grid gap-3 sm:grid-cols-2">
        ${item.options.map((o, n) => `<button data-n="${n}" class="quiz-opt rounded-lg border border-slate-300 bg-white px-4 py-3 text-left font-medium hover:border-brand-500 hover:bg-brand-50">${o}</button>`).join('')}
      </div>
      <div id="quiz-feedback" class="mt-5"></div>`;

    root.querySelectorAll('.quiz-opt').forEach(btn => {
      btn.onclick = () => {
        const correct = Number(btn.dataset.n) === item.answer;
        if (correct) score++;
        root.querySelectorAll('.quiz-opt').forEach(b => {
          b.disabled = true;
          b.classList.remove('hover:border-brand-500', 'hover:bg-brand-50');
          if (Number(b.dataset.n) === item.answer) b.classList.add('border-brand-600', 'bg-brand-50');
        });
        if (!correct) btn.classList.add('border-red-400', 'bg-red-50');
        document.getElementById('quiz-feedback').innerHTML = `
          <p class="font-semibold ${correct ? 'text-brand-700' : 'text-red-700'}">${correct ? 'Correct!' : 'Not quite.'}</p>
          <p class="mt-1 text-slate-700">${item.explain}</p>
          <button id="quiz-next" class="mt-4 rounded-lg bg-brand-600 px-4 py-2 font-medium text-white hover:bg-brand-700">${i + 1 < QUIZ.length ? 'Next question' : 'See my score'}</button>`;
        document.getElementById('quiz-next').onclick = () => { i++; show(); };
      };
    });
  };
  show();
}

renderHeader();
renderFooter();
renderQuiz();
