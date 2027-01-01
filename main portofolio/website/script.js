const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

const toastEl = document.querySelector('#toast');
function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toastEl.classList.remove('show'), 2200);
}

// Mobile navigation drawer
const menuBtn = document.querySelector('#menu-icon');
const menu = document.querySelector('.navbar');
if (menuBtn && menu) {
  menuBtn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });

  menu.addEventListener('click', e => {
    if (e.target.closest('a')) {
      menu.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });
}

// Photography lightbox modal
const box = document.querySelector('#lightbox');
if (box) {
  document.querySelectorAll('.gallery button').forEach(button => {
    button.addEventListener('click', () => {
      const img = button.querySelector('img');
      const dialogImg = box.querySelector('img');
      if (!img || !dialogImg) return;
      dialogImg.src = img.src;
      dialogImg.alt = img.alt;
      typeof box.showModal === 'function' ? box.showModal() : box.setAttribute('open', '');
    });
  });

  box.addEventListener('click', e => {
    if (e.target === box || e.target.tagName === 'IMG') box.close();
  });
}

// Scroll progress bar & back-to-top button
const bar = document.createElement('div');
bar.id = 'progress';
document.body.append(bar);

const topBtn = document.createElement('button');
topBtn.id = 'to-top';
topBtn.type = 'button';
topBtn.textContent = '↑';
topBtn.setAttribute('aria-label', 'Back to top');
document.body.append(topBtn);
topBtn.addEventListener('click', () => scrollTo({ top: 0 }));

addEventListener(
  'scroll',
  () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = max > 0 ? `${(scrollY / max) * 100}%` : '0%';
    topBtn.classList.toggle('show', scrollY > 500);
  },
  { passive: true }
);

// Staggered scroll reveal
const seen = new IntersectionObserver(
  entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('show');
        seen.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);

if (!calm) {
  document
    .querySelectorAll('.grid-card, .project-card, .section-title')
    .forEach((el, idx) => {
      el.style.setProperty('--i', String(idx % 4));
      el.classList.add('reveal');
      seen.observe(el);
    });
}

// Radial hover glow on cards
document.querySelectorAll('.grid-card, .project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--x', `${e.clientX - r.left}px`);
    card.style.setProperty('--y', `${e.clientY - r.top}px`);
  });
});

// Subtle desktop 3D tilt on project cards
if (matchMedia('(hover: hover) and (pointer: fine)').matches && !calm) {
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.setProperty('--ry', `${(px * 7).toFixed(2)}deg`);
      card.style.setProperty('--rx', `${(-py * 7).toFixed(2)}deg`);
    });

    card.addEventListener('mouseleave', () => {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  });
}

// Scramble rotating hero word
const scrambleWords = ['fast', 'responsive', 'accessible', 'secure'];
const scrambleTarget = document.querySelector('#rotating');
const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@*';

function scrambleTo(el, target) {
  let frame = 0;
  const total = 14;
  clearInterval(el._scramble);
  el._scramble = setInterval(() => {
    el.textContent = target
      .split('')
      .map((ch, idx) => (frame / total > idx / target.length ? ch : glyphs[Math.floor(Math.random() * glyphs.length)]))
      .join('');
    frame++;
    if (frame > total) {
      el.textContent = target;
      clearInterval(el._scramble);
    }
  }, 35);
}

if (scrambleTarget && !calm) {
  let wordIndex = 0;
  setInterval(() => {
    wordIndex = (wordIndex + 1) % scrambleWords.length;
    scrambleTo(scrambleTarget, scrambleWords[wordIndex]);
  }, 2600);
}

// Highlight current section in navbar
const navLinks = document.querySelectorAll('.navbar a');
const spy = new IntersectionObserver(
  entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      navLinks.forEach(a =>
        a.classList.toggle('active', a.getAttribute('href') === `#${e.target.id}`)
      );
    });
  },
  { rootMargin: '-40% 0px -55% 0px' }
);
document.querySelectorAll('section[id]').forEach(s => spy.observe(s));

// Case-study drawer
const drawer = document.querySelector('#project-drawer');
const drawerClose = document.querySelector('#drawer-close');
if (drawer) {
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', e => {
      if (e.target.closest('a')) return;
      const title = card.querySelector('h3')?.textContent || 'Project';
      const stack = card.querySelector('span')?.textContent || '';
      const desc = card.querySelector('p')?.textContent || '';
      const img = card.querySelector('img')?.getAttribute('src') || '';
      const links = [...card.querySelectorAll('.btn-group a')];
      const demo = links.find(a => /demo/i.test(a.textContent));
      const repo = links.find(a => /repo|github/i.test(a.textContent));

      drawer.querySelector('#drawer-title').textContent = title;
      drawer.querySelector('#drawer-stack').textContent = stack;
      drawer.querySelector('#drawer-desc').textContent = desc;

      const dImg = drawer.querySelector('#drawer-img');
      dImg.src = img;
      dImg.alt = title;

      const dDemo = drawer.querySelector('#drawer-demo');
      const dRepo = drawer.querySelector('#drawer-repo');
      dDemo.style.display = demo ? '' : 'none';
      if (demo) dDemo.href = demo.href;
      dRepo.style.display = repo ? '' : 'none';
      if (repo) dRepo.href = repo.href;

      typeof drawer.showModal === 'function' ? drawer.showModal() : drawer.setAttribute('open', '');
    });
  });

  drawerClose?.addEventListener('click', () => drawer.close());
  drawer.addEventListener('click', e => {
    if (e.target === drawer) drawer.close();
  });
}

// HUD + Command Palette (Recruiter / SecAudit / Perf)
(() => {
  const hudBtn = document.querySelector('#hud-toggle');
  const kbd = document.querySelector('#hud-kbd');
  const palette = document.querySelector('#cmd-palette');
  const cmdInput = document.querySelector('#cmd-input');
  const cmdList = document.querySelector('#cmd-list');
  const cmdClose = document.querySelector('#cmd-close');
  const telemetry = document.querySelector('#cmd-telemetry');

  if (kbd && /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent)) {
    kbd.textContent = '⌘K';
  }

  if (!hudBtn || !palette || !cmdList) return;

  let mode = 'recruiter';

  function applyMode(nextMode) {
    mode = nextMode;
    document.body.classList.toggle('audit-mode', mode === 'audit');
    document.body.classList.toggle('perf-mode', mode === 'perf');

    const sectionCount = document.querySelectorAll('section[id]').length;
    const imgCount = document.querySelectorAll('img').length;
    const elapsedMs = Math.round(performance.now());

    if (telemetry) {
      const summaries = {
        recruiter: `Mode: Recruiter · ${sectionCount} sections · Formspree AJAX ready`,
        audit: 'Mode: SecAudit · rel="noopener" active · honeypot field present',
        perf: `Mode: Perf · ${imgCount} images · DOM elapsed ~${elapsedMs}ms`
      };

      telemetry.innerHTML = `
        <div class="cmd-modes">
          <button type="button" data-mode="recruiter" class="${mode === 'recruiter' ? 'active' : ''}">Recruiter</button>
          <button type="button" data-mode="audit" class="${mode === 'audit' ? 'active' : ''}">SecAudit</button>
          <button type="button" data-mode="perf" class="${mode === 'perf' ? 'active' : ''}">Perf</button>
        </div>
        <p class="cmd-summary">${summaries[mode]}</p>
      `;

      telemetry.querySelectorAll('[data-mode]').forEach(btn => {
        btn.addEventListener('click', () => {
          applyMode(btn.dataset.mode || 'recruiter');
          renderCommands(cmdInput?.value || '');
        });
      });
    }
  }

  const actions = [
    { label: 'Recruiter View', meta: 'Default', run: () => applyMode('recruiter') },
    { label: 'SecAudit Overlay', meta: 'Security badges', run: () => applyMode('audit') },
    { label: 'Perf Telemetry', meta: 'Asset & timing', run: () => applyMode('perf') },
    { label: 'Jump to About', meta: '#about', run: () => { location.hash = '#about'; } },
    { label: 'Jump to Projects', meta: '#projects', run: () => { location.hash = '#projects'; } },
    { label: 'Jump to Contact', meta: '#contact', run: () => { location.hash = '#contact'; } },
    {
      label: 'Copy Email (ditarira04@gmail.com)',
      meta: 'Clipboard',
      run: async () => {
        try {
          await navigator.clipboard?.writeText('ditarira04@gmail.com');
          showToast('Copied ditarira04@gmail.com');
        } catch {
          showToast('ditarira04@gmail.com');
        }
      }
    }
  ];

  function renderCommands(filter = '') {
    const q = filter.trim().toLowerCase();
    cmdList.innerHTML = '';
    actions
      .filter(a => a.label.toLowerCase().includes(q) || a.meta.toLowerCase().includes(q))
      .forEach(a => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cmd-item';
        btn.innerHTML = `<span>${a.label}</span><small>${a.meta}</small>`;
        btn.addEventListener('click', async () => {
          await a.run();
          palette.close();
        });
        cmdList.append(btn);
      });
  }

  function openPalette() {
    applyMode(mode);
    renderCommands(cmdInput?.value || '');
    typeof palette.showModal === 'function' ? palette.showModal() : palette.setAttribute('open', '');
    hudBtn.setAttribute('aria-expanded', 'true');
    setTimeout(() => cmdInput?.focus(), 0);
  }

  hudBtn.addEventListener('click', openPalette);
  cmdClose?.addEventListener('click', () => palette.close());
  palette.addEventListener('close', () => hudBtn.setAttribute('aria-expanded', 'false'));
  palette.addEventListener('click', e => {
    if (e.target === palette) palette.close();
  });
  cmdInput?.addEventListener('input', e => renderCommands(e.target.value));

  addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      palette.open ? palette.close() : openPalette();
    }
  });
})();