/*
  SHARED SITE PARTS
  - The header (navigation) and footer are written ONCE here and added to
    every page automatically. To add a page to the menu, add it to NAV_LINKS.
  - Also here: the mobile menu, scroll animations, image placeholders,
    the symptom word cloud filter, the recovery checklist, and the home quiz.
*/

const SITE_NAME = 'TBI';
const SITE_TAGLINE = 'The Truth Behind the Injury';

const NAV_LINKS = [
  { key: 'home',        label: 'Home',                href: 'index.html' },
  { key: 'experiences', label: 'First Hand Stories',  href: 'experiences.html' },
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
      : 'rounded-full px-4 py-2 text-sm font-semibold transition-colors';
    const state = isActive
      ? 'bg-white text-brand-800'
      : 'text-brand-100 hover:bg-white/10 hover:text-white';
    return `<a href="${l.href}" class="${base} ${state}" ${isActive ? 'aria-current="page"' : ''}>${l.label}</a>`;
  };

  slot.outerHTML = `
  <header class="sticky top-0 z-50 bg-brand-900/95 shadow-lg backdrop-blur">
    <a href="#main" class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-white focus:px-3 focus:py-2">Skip to content</a>
    <nav class="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6" aria-label="Main">
      <a href="index.html" class="group flex items-baseline gap-3">
        <span class="font-display text-2xl font-bold text-white">${SITE_NAME}</span>
        <span class="hidden text-xs uppercase tracking-[0.2em] text-brand-300 sm:inline">${SITE_TAGLINE}</span>
      </a>
      <div class="hidden items-center gap-1 lg:flex">
        ${NAV_LINKS.map(l => link(l, false)).join('')}
      </div>
      <button id="menu-button" class="rounded-lg p-2 text-white hover:bg-white/10 lg:hidden" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu">
        <svg class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
      </button>
    </nav>
    <div id="mobile-menu" class="hidden border-t border-white/10 px-4 py-3 lg:hidden">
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
  <footer class="bg-brand-900 text-brand-100">
    <div class="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
      <div>
        <p class="font-display text-3xl font-bold text-white">${SITE_NAME}</p>
        <p class="mt-1 text-sm uppercase tracking-[0.2em] text-brand-300">${SITE_TAGLINE}</p>
        <p class="mt-4 text-sm text-brand-200">A student science-communication project about traumatic brain injury.</p>
      </div>
      <div>
        <p class="text-sm font-semibold text-white">Explore</p>
        <ul class="mt-3 space-y-2 text-sm">
          ${NAV_LINKS.map(l => `<li><a class="hover:text-white" href="${l.href}">${l.label}</a></li>`).join('')}
        </ul>
      </div>
      <div class="rounded-2xl bg-white/5 p-5 text-sm ring-1 ring-white/10">
        <p class="font-semibold text-white">This site is for education, not medical advice.</p>
        <p class="mt-2">If someone has a head injury and their symptoms are getting worse, call 911 or go to the emergency room.</p>
      </div>
    </div>
    <div class="border-t border-white/10 py-5 text-center text-xs text-brand-300">
      © ${year} ${SITE_NAME}: ${SITE_TAGLINE} · Created by Iona &amp; Anna
    </div>
  </footer>`;
}

/* ---------- Scroll-in animation ----------
   Add data-reveal to any element to have it fade up as it scrolls into view. */
function setupReveal() {
  const els = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window)) return;
  els.forEach(el => el.classList.add('opacity-0', 'translate-y-6', 'transition', 'duration-700', 'ease-out'));
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.remove('opacity-0', 'translate-y-6');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  els.forEach(el => io.observe(el));
}

/* ---------- Image placeholders ----------
   <img data-placeholder="What goes here" src="assets/images/file.jpg">
   If the image file hasn't been uploaded yet, a dashed placeholder box shows
   instead. Upload a file with that exact name and the image appears. */
function setupImagePlaceholders() {
  document.querySelectorAll('img[data-placeholder]').forEach(img => {
    const swap = () => {
      const box = document.createElement('div');
      // keep the image's own size/position classes so the box sits where the image would
      box.className = `${img.className.replace('object-cover', '')} relative flex min-h-[14rem] items-center justify-center border-2 border-dashed border-brand-300 bg-brand-50 p-6 text-center text-sm text-brand-700`;
      box.innerHTML = `<span><strong class="block">${img.dataset.placeholder}</strong><span class="mt-1 block opacity-70">Upload: ${img.getAttribute('src')}</span></span>`;
      img.replaceWith(box);
    };
    if (img.complete && img.naturalWidth === 0) swap();
    else img.addEventListener('error', swap);
  });
}

/* ---------- Symptom word cloud filter (medical page) ---------- */
function setupWordCloud() {
  const cloud = document.getElementById('symptom-cloud');
  if (!cloud) return;
  const buttons = document.querySelectorAll('[data-filter]');
  buttons.forEach(btn => btn.addEventListener('click', () => {
    const f = btn.dataset.filter;
    buttons.forEach(b => {
      const on = b === btn;
      b.classList.toggle('bg-brand-700', on);
      b.classList.toggle('text-white', on);
      b.classList.toggle('bg-white', !on);
      b.classList.toggle('text-brand-800', !on);
      b.setAttribute('aria-pressed', String(on));
    });
    cloud.querySelectorAll('[data-group]').forEach(w => {
      const show = f === 'all' || w.dataset.group === f;
      w.classList.toggle('opacity-20', !show);
      w.classList.toggle('blur-[1px]', !show);
    });
  }));
}

/* ---------- Recovery checklist (medical page) ---------- */
function setupChecklist() {
  const list = document.getElementById('recovery-checklist');
  if (!list) return;
  const boxes = list.querySelectorAll('input[type=checkbox]');
  const bar = document.getElementById('recovery-progress');
  const label = document.getElementById('recovery-count');
  const update = () => {
    const done = [...boxes].filter(b => b.checked).length;
    bar.style.width = `${(done / boxes.length) * 100}%`;
    label.textContent = `${done} of ${boxes.length}`;
  };
  boxes.forEach(b => b.addEventListener('change', update));
  update();
}

/* ---------- Quote carousel (home page) ---------- */
function setupCarousel() {
  const track = document.getElementById('quote-track');
  if (!track) return;
  const step = () => track.querySelector('figure').offsetWidth + 24;
  document.getElementById('quote-prev')?.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  document.getElementById('quote-next')?.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
}

/* ---------- Quiz (home page) ----------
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
  {
    q: 'Which of these is a common concussion symptom?',
    options: ['Itchy, watery eyes', 'A fever', 'Sensitivity to light', 'Muscle cramps'],
    answer: 2,
    explain: 'Light sensitivity is one of the most common concussion symptoms, along with headache, nausea, and trouble concentrating. Itchy eyes, fevers, and muscle cramps usually point to something else, like allergies or an infection.',
    link: 'medical.html#symptoms',
    linkText: 'See the symptoms map →',
  },
  // Questions below come from the papers on the Research page. Each explanation links to its paper card.
  {
    q: 'After a concussion, is it best to rest completely for five days?',
    options: ['Yes, the more rest the better', 'No, a short rest and then a gradual return to activity'],
    answer: 1,
    explain: 'In a 2015 trial, teens told to rest strictly for 5 days recovered no better than those who rested 1–2 days and then eased back into activity, and they reported more symptoms.',
    link: 'research.html#paper-rest',
  },
  {
    q: 'Teen athletes who did light aerobic exercise (kept below the point where symptoms got worse) after a concussion recovered…',
    options: ['Faster', 'Slower', 'No differently'],
    answer: 0,
    explain: 'In a 2019 trial, the exercise group recovered in about 13 days, compared with about 17 days for a group that only stretched.',
    link: 'research.html#paper-exercise',
  },
  {
    q: 'In a 2021 study, people who avoided screens for the first 48 hours after a concussion had symptoms for about how long?',
    options: ['About 3.5 days', 'About 8 days', 'About 3 weeks'],
    answer: 0,
    explain: 'Those who avoided screens had symptoms for about 3.5 days, compared with about 8 days for people allowed screen time.',
    link: 'research.html#paper-screens',
  },
  {
    q: 'In a 2025 study of rats, how long did a mild brain injury disrupt memory for "what happened where"?',
    options: ['About four days, then it recovered', 'It never recovered', 'It had no effect'],
    answer: 0,
    explain: 'Memory performance dropped for the first four days after injury, then recovered by days 5–8. This study is a preprint, so it hasn’t been peer reviewed yet.',
    link: 'research.html#paper-nah-episodic',
  },
  // To add a question, copy a block above. "link" is optional.
];

/* ---------- Symptoms quiz (medical page) ----------
   Same format as the home quiz. "answer" can be a list when more than one option is right.
*/
const SYMPTOMS_QUIZ = [
  {
    q: 'What is the neurocognitive disorder associated with a chronic concussion?',
    options: ['Post-traumatic headache (PTH)', 'Traumatic brain injury (TBI)', 'Peripheral neuropathy (PN)', 'Central nervous system (CNS)'],
    answer: 1,
    explain: 'A concussion is a mild traumatic brain injury (TBI). When concussions happen again and again or their effects last, TBI can lead to long-term problems with thinking, memory, and mood.',
    link: 'medical.html#long-term',
    linkText: 'Learn about long-term symptoms →',
  },
  {
    q: 'What are some common symptoms of a concussion?',
    options: ['Headache', 'Death', 'Increased appetite', 'Sensitivity to light', 'Nausea'],
    answer: [0, 3, 4],
    multi: true,
    explain: 'Headache, sensitivity to light, and nausea are all common concussion symptoms that Alanna sees in her patients.',
    link: 'medical.html#symptoms',
    linkText: 'See the symptoms map →',
  },
  {
    q: 'True or false: a person with a TBI may experience emotional changes, such as increased sadness or anger.',
    options: ['True', 'False'],
    answer: 0,
    explain: 'Mood changes are common. Alanna says people often feel more emotional, extra tearful, or extra angry after a concussion.',
    link: 'medical.html#symptoms',
    linkText: 'See the symptoms map →',
  },
  {
    q: 'What evaluation does Alanna use to assess concussions in her office?',
    options: ['Sport Concussion Assessment Tool (SCAT)', 'Faces pain rating scale', 'Sport Concussion Office Assessment Tool (SCOAT)', 'Numerical rating scale'],
    answer: 2,
    explain: 'The SCOAT is used by health care professionals in a clinic or office. The SCAT is a similar tool, but it’s meant for checking athletes right after an injury, like on the sideline.',
    link: 'medical.html#treatment',
    linkText: 'Learn about the SCOAT6 →',
  },
  {
    q: 'True or false: a person must experience all of the symptoms in the video to have a concussion.',
    options: ['True', 'False'],
    answer: 1,
    explain: 'Every concussion is different. Someone might have only a few symptoms, and which ones they have can vary a lot from person to person.',
  },
  {
    q: 'What is the recommended treatment for a concussion?',
    options: ['Rest', 'Return to contact sports', 'No excessive screen time', 'Nothing'],
    answer: [0, 2],
    multi: true,
    explain: 'There’s no formal treatment, but resting a reasonable amount, getting good sleep, and limiting screen time help the brain recover. Contact sports wait until a doctor clears you.',
    link: 'medical.html#treatment',
    linkText: 'See the treatment map →',
  },
  {
    q: 'Can someone have more than one concussion in their lifetime?',
    options: ['Yes', 'No'],
    answer: 0,
    explain: 'Yes. Having one concussion doesn’t protect you from another, which is why prevention and a careful return to activity matter.',
  },
  {
    q: 'What is the biggest way to prevent concussions discussed in the interview?',
    options: ['Hit your head again', 'Avoid all physical activity', 'Wear a helmet', 'Eat more protein'],
    answer: 2,
    explain: 'Wearing a helmet is the biggest prevention step Alanna recommends.',
    link: 'medical.html#prevention',
    linkText: 'See prevention tips →',
  },
  {
    q: 'What are some long-term effects of multiple concussions?',
    options: ['Symptoms can get more severe with each concussion', 'There are none', 'Losing the ability to walk and talk', 'Paralysis', 'Post-trauma vision syndrome'],
    answer: [0, 2, 4],
    multi: true,
    explain: 'With more concussions, symptoms can get more severe each time. In serious cases, repeated brain injuries can affect a person’s ability to walk and talk, and some people develop long-lasting problems like post-trauma vision syndrome.',
    link: 'medical.html#long-term',
    linkText: 'Learn about long-term symptoms →',
  },
  {
    q: 'Should athletes follow a gradual return-to-play process?',
    options: ['Yes', 'No'],
    answer: 0,
    explain: 'Yes. Athletes should go step by step, moving on only when symptoms don’t get worse, and get cleared by a doctor before contact sports.',
    link: 'medical.html#return-to-activity',
    linkText: 'See the return-to-activity steps →',
  },
];

/* ---------- Researcher interview quiz (research page) ---------- */
const RESEARCHER_QUIZ = [
  {
    q: 'What does Gabriel study in the Rowe Lab at CU Boulder?',
    options: ['How helmets prevent concussions', 'Possible treatments for sleep problems after a TBI', 'How concussions affect vision', 'Blood tests for diagnosing concussions'],
    answer: 1,
    explain: 'Gabriel tests possible therapies for the sleep problems people have after a TBI, like trouble falling asleep, staying asleep, and broken-up sleep.',
  },
  {
    q: 'Gabriel compares microglia, the brain’s immune cells, to what?',
    options: ['Messengers that carry signals', 'Trash collectors that clean up debris', 'Batteries that power brain cells', 'Walls that protect the brain'],
    answer: 1,
    explain: 'Microglia move around the brain cleaning up debris. After a brain injury, they can overreact and cause harmful inflammation.',
  },
  {
    q: 'A TBI has a primary injury (the impact itself) and a secondary injury. What is the secondary injury?',
    options: ['A second hit to the head', 'The brain’s immune response, which can last days to years', 'A headache the next day', 'Swelling of the scalp'],
    answer: 1,
    explain: 'The secondary injury is the immune response that follows the impact. It can last days, weeks, months, or even years.',
  },
  {
    q: 'How does Gabriel’s lab track whether mice are awake or asleep?',
    options: ['Special cages that sense breathing, movement, and heart rate', 'By watching them overnight', 'Brain surgery to place sensors', 'Weighing them each morning'],
    answer: 0,
    explain: 'The cages use breathing, movement, and heart rate to tell whether a mouse is awake, asleep, or in REM sleep, without hurting the animal.',
  },
  {
    q: 'In Gabriel’s rat memory study, what did the rats have to remember?',
    options: ['The way out of a maze', 'Which smells they had already found, and where', 'A sound that meant food', 'Which person fed them'],
    answer: 1,
    explain: 'Rats had to remember the scents they had smelled and the setting where they smelled them, a test of “what happened where” memory.',
    link: 'research.html#paper-nah-episodic',
    linkText: 'See the study →',
  },
  {
    q: 'What first got Gabriel interested in brain injury research?',
    options: ['A TV show about scientists', 'A teammate’s football injury', 'His own concussion from a car accident', 'A required college class'],
    answer: 2,
    explain: 'After a car accident in college, Gabriel had a concussion that made it hard to remember what he learned, and he wanted to know what was happening in his own brain.',
  },
  {
    q: 'According to Gabriel, which organization funds most research in the United States?',
    options: ['The National Institutes of Health (NIH)', 'Private companies', 'Individual universities', 'State governments'],
    answer: 0,
    explain: 'Gabriel says most U.S. research is funded by the NIH. Other funders include the National Science Foundation, the Department of Defense, and smaller organizations.',
  },
  {
    q: 'What does Gabriel suggest people can do to support science?',
    options: ['Nothing, it’s up to scientists', 'Reach out to their local government and representatives', 'Only donate to large hospitals', 'Avoid talking about research'],
    answer: 1,
    explain: 'Contacting your representatives helps, because there’s more good research than funding to support it.',
    link: 'research.html#take-action',
    linkText: 'See how to take action →',
  },
];

function renderQuiz(rootId = 'quiz', data = QUIZ, endHtml = `<p class="mt-2 text-brand-100">Want to learn more? Visit the <a class="font-semibold text-accent-300 underline" href="medical.html">Medical Information</a> page.</p>`) {
  const root = document.getElementById(rootId);
  if (!root) return;
  let i = 0, score = 0;
  const id = s => `${rootId}-${s}`;
  const isRight = (item, n) => Array.isArray(item.answer) ? item.answer.includes(n) : n === item.answer;

  const show = () => {
    if (i >= data.length) {
      root.innerHTML = `
        <p class="font-display text-3xl font-bold text-white">You got ${score} of ${data.length}!</p>
        ${endHtml}
        <button class="mt-6 rounded-full bg-accent-500 px-5 py-2 font-semibold text-brand-900 hover:bg-accent-400" id="${id('restart')}">Try again</button>`;
      document.getElementById(id('restart')).onclick = () => { i = 0; score = 0; show(); };
      return;
    }
    const item = data[i];
    root.innerHTML = `
      <div class="flex items-center justify-between text-sm font-semibold text-brand-200">
        <span>Question ${i + 1} of ${data.length}</span>
        <span class="flex gap-1">${data.map((_, n) => `<span class="h-1.5 w-6 rounded-full ${n <= i ? 'bg-accent-400' : 'bg-white/20'}"></span>`).join('')}</span>
      </div>
      <p class="mt-4 font-display text-2xl font-bold text-white">${item.q}</p>
      ${item.multi ? '<p class="mt-1 text-sm text-brand-200">Select all that apply, then check your answer.</p>' : Array.isArray(item.answer) ? '<p class="mt-1 text-sm text-brand-200">More than one answer is right. Pick one.</p>' : ''}
      <div class="mt-6 grid gap-3 sm:grid-cols-${item.options.length === 4 ? 2 : Math.min(item.options.length, 3)}">
        ${item.options.map((o, n) => `<button data-n="${n}" class="quiz-opt rounded-xl bg-white/10 px-4 py-3 text-left font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/20">${o}</button>`).join('')}
      </div>
      <div id="${id('feedback')}" class="mt-6"></div>`;

    const opts = [...root.querySelectorAll('.quiz-opt')];
    const reveal = (correct, picked) => {
      if (correct) score++;
      opts.forEach(b => {
        b.disabled = true;
        b.classList.remove('hover:bg-white/20', '!bg-white/30', 'ring-white');
        const n = Number(b.dataset.n);
        if (isRight(item, n)) b.classList.add('!bg-emerald-500/30', 'ring-emerald-300');
        else if (picked.includes(n)) b.classList.add('!bg-accent-500/30', 'ring-accent-300');
      });
      document.getElementById(id('feedback')).innerHTML = `
        <p class="font-semibold ${correct ? 'text-emerald-300' : 'text-accent-300'}">${correct ? 'Correct!' : 'Not quite.'}</p>
        <p class="mt-1 text-brand-100">${item.explain}</p>
        ${item.link ? `<a href="${item.link}" class="mt-2 inline-block text-sm font-semibold text-accent-300 underline hover:text-white">${item.linkText || 'Read the study behind this answer →'}</a>` : ''}
        <button id="${id('next')}" class="mt-4 rounded-full bg-accent-500 px-5 py-2 font-semibold text-brand-900 hover:bg-accent-400">${i + 1 < data.length ? 'Next question' : 'See my score'}</button>`;
      document.getElementById(id('next')).onclick = () => { i++; show(); };
    };

    if (item.multi) {
      const picked = new Set();
      opts.forEach(btn => {
        btn.setAttribute('aria-pressed', 'false');
        btn.onclick = () => {
          const n = Number(btn.dataset.n);
          picked.has(n) ? picked.delete(n) : picked.add(n);
          btn.setAttribute('aria-pressed', String(picked.has(n)));
          btn.classList.toggle('!bg-white/30', picked.has(n));
          btn.classList.toggle('ring-white', picked.has(n));
          check.disabled = picked.size === 0;
        };
      });
      const fb = document.getElementById(id('feedback'));
      fb.innerHTML = `<button id="${id('check')}" disabled class="rounded-full bg-accent-500 px-5 py-2 font-semibold text-brand-900 hover:bg-accent-400 disabled:opacity-40">Check answer</button>`;
      const check = document.getElementById(id('check'));
      check.onclick = () => {
        const want = item.answer;
        const correct = picked.size === want.length && want.every(n => picked.has(n));
        reveal(correct, [...picked]);
      };
    } else {
      opts.forEach(btn => {
        btn.onclick = () => {
          const n = Number(btn.dataset.n);
          reveal(isRight(item, n), [n]);
        };
      });
    }
  };
  show();
}

renderHeader();
renderFooter();
setupImagePlaceholders();
setupReveal();
setupWordCloud();
setupChecklist();
setupCarousel();
renderQuiz();
renderQuiz('researcher-quiz-box', RESEARCHER_QUIZ, `<p class="mt-2 text-brand-100">Want to hear it from Gabriel himself? <a class="font-semibold text-accent-300 underline" href="#gabriel-interview">Watch the full interview</a>.</p>`);
renderQuiz('symptoms-quiz-box', SYMPTOMS_QUIZ, `<p class="mt-2 text-brand-100">Want to review? Go back to the <a class="font-semibold text-accent-300 underline" href="#symptoms">symptoms map</a>, or try the <a class="font-semibold text-accent-300 underline" href="index.html#quiz">quiz on the home page</a>.</p>`);
