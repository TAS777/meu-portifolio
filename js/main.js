/* =========================================================
   Portfólio — renderização do conteúdo e efeitos visuais.
   O conteúdo vem de js/data.js (window.PORTFOLIO).
   ========================================================= */
(() => {
  'use strict';

  const D = window.PORTFOLIO;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(pointer: fine)').matches;

  /* ---------- utilitários ---------- */
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  const initials = (name) => String(name).split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join('').toUpperCase();

  const stroke = (inner) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  const ICONS = {
    github: '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z"/></svg>',
    email: stroke('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>'),
    whatsapp: stroke('<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>'),
    external: stroke('<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>'),
    download: stroke('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>'),
    copy: stroke('<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>'),
    send: stroke('<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>'),
  };

  function socialLinks() {
    const c = D.contact || {};
    const list = [];
    if (c.github) list.push({ href: c.github, label: 'GitHub', icon: ICONS.github });
    if (c.linkedin) list.push({ href: c.linkedin, label: 'LinkedIn', icon: ICONS.linkedin });
    if (c.whatsapp) list.push({ href: `https://wa.me/${c.whatsapp.replace(/\D/g, '')}`, label: 'WhatsApp', icon: ICONS.whatsapp });
    if (c.email) list.push({ href: `mailto:${c.email}`, label: 'E-mail', icon: ICONS.email });
    return list
      .map((l) => `<a href="${esc(l.href)}" ${l.href.startsWith('http') ? 'target="_blank" rel="noopener"' : ''} aria-label="${l.label}" title="${l.label}">${l.icon}</a>`)
      .join('');
  }

  /* ---------- renderização ---------- */
  function renderHero() {
    const title = `${D.name} | ${D.roles?.[0] || 'Desenvolvedor'}`;
    document.title = title;
    $('meta[property="og:title"]')?.setAttribute('content', title);
    $('meta[name="description"]')?.setAttribute('content', D.tagline);

    const nameEl = $('#heroName');
    nameEl.textContent = D.name;
    nameEl.dataset.text = D.name;
    nameEl.setAttribute('aria-label', D.name);

    $('#navLogo').textContent = D.logo || initials(D.name).toLowerCase();
    $('#heroTagline').textContent = D.tagline;
    if (!D.available) $('#heroStatus').remove();

    const resume = $('#resumeBtn');
    if (D.resume) { resume.href = D.resume; resume.insertAdjacentHTML('afterbegin', ICONS.download); }
    else resume.remove();

    $('#heroSocial').innerHTML = socialLinks();

    // foto (se não existir, mostra as iniciais)
    const box = $('#photoBox');
    const img = $('#photo');
    $('#photoFallback').textContent = initials(D.name);
    img.alt = `Foto de ${D.name}`;
    img.addEventListener('error', () => box.classList.add('no-photo'));
    if (D.photo) img.src = D.photo;
    else box.classList.add('no-photo');

    $('#photoChips').innerHTML = (D.heroChips || []).slice(0, 4).map((c) => {
      const tone = (D.highlights || {})[c];
      return `<span class="chip-float${tone ? ` tech--${esc(tone)}` : ''}">${esc(c)}</span>`;
    }).join('');
  }

  function renderAbout() {
    $('#aboutText').innerHTML = (D.about || []).map((p) => `<p>${rich(p)}</p>`).join('');
    $('#stats').innerHTML = (D.stats || [])
      .map((s, i) => `
        <div class="stat reveal" style="--d:${i * 0.1}s">
          <span class="stat__num" data-target="${Number(s.value) || 0}" data-suffix="${esc(s.suffix)}">0${esc(s.suffix)}</span>
          <span class="stat__label">${esc(s.label)}</span>
        </div>`)
      .join('');
  }

  function renderSkills() {
    $('#skills').innerHTML = (D.skills || [])
      .map((g, i) => `
        <article class="skill-card reveal" style="--d:${i * 0.1}s">
          <div class="skill-card__icon">${esc(g.icon)}</div>
          <h3>${esc(g.group)}</h3>
          <ul>${(g.items || []).map((it) => `<li class="tag">${esc(it)}</li>`).join('')}</ul>
        </article>`)
      .join('');
  }

  function renderProjects() {
    const projects = D.projects || [];
    const cats = [...new Set(projects.map((p) => p.category).filter(Boolean))];

    const filters = $('#filters');
    if (cats.length > 1) {
      filters.innerHTML = ['Todos', ...cats]
        .map((c, i) => `<button type="button" class="filter${i === 0 ? ' active' : ''}" data-filter="${i === 0 ? '*' : esc(c)}" aria-pressed="${i === 0}">${esc(c)}</button>`)
        .join('');
    } else filters.remove();

    $('#projects').innerHTML = projects
      .map((p, i) => `
        <article class="project reveal" data-category="${esc(p.category)}" style="--d:${(i % 3) * 0.12}s">
          <div class="project__media${p.image ? '' : ' no-img'}">
            ${p.image ? `<img src="${esc(p.image)}" alt="Tela do projeto ${esc(p.title)}" loading="lazy"${p.imageFit === 'contain' ? ' class="fit-contain"' : ''}>` : ''}
            <div class="project__placeholder" aria-hidden="true"><span>${esc(initials(p.title))}</span></div>
            ${p.featured ? '<span class="project__badge">★ Destaque</span>' : ''}
          </div>
          <div class="project__body">
            ${p.category ? `<span class="project__cat">${esc(p.category)}</span>` : ''}
            <h3 class="project__title">${esc(p.title)}</h3>
            <p class="project__desc">${esc(p.description)}</p>
            <ul class="project__tags">${(p.tags || []).map((t) => `<li class="tag">${esc(t)}</li>`).join('')}</ul>
            <div class="project__links">
              ${p.demo ? `<a class="link-btn link-btn--primary" href="${esc(p.demo)}" target="_blank" rel="noopener">${ICONS.external} Ver online</a>` : ''}
              ${p.repo ? `<a class="link-btn" href="${esc(p.repo)}" target="_blank" rel="noopener">${ICONS.github} Código</a>` : ''}
            </div>
          </div>
        </article>`)
      .join('');

    // imagem quebrada -> capa neon automática
    $$('.project__media img').forEach((img) =>
      img.addEventListener('error', () => { img.parentElement.classList.add('no-img'); img.remove(); })
    );

    filters.addEventListener?.('click', (e) => {
      const btn = e.target.closest('.filter');
      if (!btn) return;
      $$('.filter', filters).forEach((b) => { b.classList.toggle('active', b === btn); b.setAttribute('aria-pressed', b === btn); });
      const f = btn.dataset.filter;
      $$('.project').forEach((card) => {
        const show = f === '*' || card.dataset.category === f;
        card.classList.toggle('is-hidden', !show);
        if (show && !reduceMotion) {
          card.animate([{ opacity: 0, transform: 'scale(.94)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 400, easing: 'ease-out' });
        }
      });
    });
  }

  function renderTimeline() {
    $('#timeline').innerHTML = (D.timeline || [])
      .map((t, i) => `
        <li class="tl-item reveal" style="--d:${i * 0.1}s">
          <div class="tl-card">
            <span class="tl-card__period">${esc(t.period)}</span>
            <h3>${esc(t.title)}</h3>
            <p class="tl-card__place">${esc(t.place)}</p>
            <p>${esc(t.description)}</p>
          </div>
        </li>`)
      .join('');
  }

  function renderContact() {
    const c = D.contact || {};
    $('#contactText').textContent = c.message || '';
    $('#contactSocial').innerHTML = socialLinks();
    const mail = $('#contactEmail');
    const copy = $('#copyEmail');
    if (c.email) {
      mail.href = `mailto:${c.email}`;
      mail.insertAdjacentHTML('afterbegin', ICONS.send);
      copy.insertAdjacentHTML('afterbegin', ICONS.copy);
      copy.addEventListener('click', async () => {
        try { await navigator.clipboard.writeText(c.email); copy.lastChild.textContent = 'Copiado!'; }
        catch { copy.lastChild.textContent = c.email; }
        setTimeout(() => { copy.lastChild.textContent = 'Copiar e-mail'; }, 2200);
      });
    } else { mail.remove(); copy.remove(); }

    $('#footerName').textContent = D.name;
    $('#year').textContent = new Date().getFullYear();
  }

  /* ---------- efeitos ---------- */
  function boot() {
    const el = $('#boot');
    let skip = reduceMotion || document.documentElement.classList.contains('no-boot');
    try { sessionStorage.setItem('booted', '1'); } catch { /* modo privado */ }
    if (skip) { el.remove(); return Promise.resolve(); }

    document.body.classList.add('is-booting');
    const lines = [
      '> inicializando portfolio.sys ...',
      '> carregando módulos ........... [OK]',
      '> compilando projetos .......... [OK]',
      '> calibrando neon .............. [OK]',
      '> conectando ao recrutador ..... [OK]',
      '> acesso liberado ✔',
    ];
    const log = $('#bootLog');
    const bar = $('#bootBar');

    return new Promise((resolve) => {
      let n = 0;
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        el.classList.add('boot--done');
        document.body.classList.remove('is-booting');
        setTimeout(() => el.remove(), 700);
        resolve();
      };
      el.addEventListener('click', finish);
      addEventListener('keydown', finish, { once: true });
      const step = () => {
        if (done) return;
        if (n < lines.length) {
          log.textContent += lines[n++] + '\n';
          bar.style.width = `${(n / lines.length) * 100}%`;
          setTimeout(step, 240);
        } else setTimeout(finish, 380);
      };
      step();
    });
  }

  function scramble(el, text, duration = 900) {
    if (reduceMotion) { el.textContent = text; return; }
    const chars = '!<>-_\\/[]{}=+*^?#01';
    const start = performance.now();
    const frame = (now) => {
      const t = Math.min(Math.max((now - start) / duration, 0), 1);
      const shown = Math.floor(t * text.length);
      let out = text.slice(0, shown);
      for (let i = shown; i < text.length; i++) out += text[i] === ' ' ? ' ' : chars[(Math.random() * chars.length) | 0];
      el.textContent = out;
      if (t < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  // Marca, letra a letra, qual tecnologia (D.highlights) cada caractere pertence.
  function toneMap(word) {
    const tones = new Array(word.length).fill('');
    Object.entries(D.highlights || {}).forEach(([term, tone]) => {
      let at = word.indexOf(term);
      while (at !== -1) {
        for (let k = at; k < at + term.length; k++) tones[k] = tone;
        at = word.indexOf(term, at + term.length);
      }
    });
    return tones;
  }

  // Monta o trecho já digitado, envolvendo as tecnologias em <span> colorido.
  function paintTyped(word, tones, n) {
    let html = '', k = 0;
    while (k < n) {
      const tone = tones[k];
      let j = k;
      while (j < n && tones[j] === tone) j++;
      const part = esc(word.slice(k, j));
      html += tone ? `<span class="tech-word tech--${esc(tone)}">${part}</span>` : part;
      k = j;
    }
    return html;
  }

  function typeLoop(el, words) {
    if (!words?.length) return;
    const maps = words.map(toneMap);
    if (reduceMotion) { el.innerHTML = paintTyped(words[0], maps[0], words[0].length); return; }
    let w = 0, i = 0, deleting = false;
    const tick = () => {
      const word = words[w];
      i += deleting ? -1 : 1;
      el.innerHTML = paintTyped(word, maps[w], i);
      let delay = deleting ? 35 : 80;
      if (!deleting && i === word.length) { deleting = true; delay = 1900; }
      else if (deleting && i === 0) { deleting = false; w = (w + 1) % words.length; delay = 350; }
      setTimeout(tick, delay);
    };
    tick();
  }

  function countUp(el) {
    const target = Number(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    if (reduceMotion) { el.textContent = target + suffix; return; }
    const start = performance.now();
    const dur = 1600;
    const frame = (now) => {
      const t = Math.min(Math.max((now - start) / dur, 0), 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (t < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  function revealOnScroll() {
    const show = (el) => {
      el.classList.add('visible');
      $$('[data-scramble]', el).forEach((t) => scramble(t, t.textContent));
      $$('.stat__num', el).forEach(countUp);
    };
    const items = $$('.reveal');
    if (!('IntersectionObserver' in window)) { items.forEach(show); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        show(entry.target);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach((el) => {
      // o que já está na tela aparece imediatamente
      if (el.getBoundingClientRect().top < innerHeight * 0.95) show(el);
      else io.observe(el);
    });
  }

  function particles() {
    const canvas = $('#bg');
    const ctx = canvas.getContext('2d');
    const colors = ['0,240,255', '255,43,214', '157,77,255'];
    const mouse = { x: -9999, y: -9999 };
    let w, h, pts = [], running = true;

    function resize() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(110, Math.floor((w * h) / 13000));
      pts = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.45, vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 1.6 + 0.6,
        c: colors[(Math.random() * colors.length) | 0],
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        if (!reduceMotion) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
          const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
          if (d < 110 && d > 0) { p.x += (dx / d) * 1.4; p.y += (dy / d) * 1.4; }
          p.x = Math.max(0, Math.min(w, p.x)); p.y = Math.max(0, Math.min(h, p.y));
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.c},.85)`;
        ctx.shadowBlur = 8; ctx.shadowColor = `rgba(${p.c},1)`;
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const a = pts[i], b = pts[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 130) {
            ctx.strokeStyle = `rgba(0,240,255,${(1 - d / 130) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        const m = Math.hypot(pts[i].x - mouse.x, pts[i].y - mouse.y);
        if (m < 190) {
          ctx.strokeStyle = `rgba(255,43,214,${(1 - m / 190) * 0.45})`;
          ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
      }
      if (running && !reduceMotion) requestAnimationFrame(draw);
    }

    let t;
    addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => { resize(); if (reduceMotion) draw(); }, 200); });
    addEventListener('mousemove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
    document.addEventListener('mouseleave', () => { mouse.x = mouse.y = -9999; });
    document.addEventListener('visibilitychange', () => {
      const wasRunning = running;
      running = !document.hidden;
      if (running && !wasRunning && !reduceMotion) requestAnimationFrame(draw);
    });
    resize();
    draw();
  }

  function cursorGlow() {
    if (!finePointer || reduceMotion) return;
    const glow = $('#cursorGlow');
    let x = 0, y = 0, queued = false;
    addEventListener('mousemove', (e) => {
      x = e.clientX; y = e.clientY;
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { glow.style.transform = `translate(${x - 260}px, ${y - 260}px)`; queued = false; });
    });
  }

  function tiltCards() {
    if (!finePointer || reduceMotion) return;
    $$('.project').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        card.style.setProperty('--ry', `${(px - 0.5) * 10}deg`);
        card.style.setProperty('--rx', `${(0.5 - py) * 10}deg`);
        card.style.setProperty('--mx', `${px * 100}%`);
        card.style.setProperty('--my', `${py * 100}%`);
      });
      card.addEventListener('mouseleave', () => {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });
  }

  function navigation() {
    const nav = $('#nav');
    const toggle = $('#navToggle');
    const menu = $('#navMenu');

    const onScroll = () => nav.classList.toggle('scrolled', scrollY > 40);
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const setMenu = (open) => {
      menu.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open);
      toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      document.body.classList.toggle('menu-open', open);
    };
    toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
    $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
    addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

    // link ativo conforme a seção visível
    const links = $$('a', menu);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) links.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === `#${en.target.id}`));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach((s) => io.observe(s));
  }

  function consoleEgg() {
    console.log(
      '%c<' + D.name + ' />%c\nCurioso para ver o código? Que bom! É assim que eu trabalho também. 👀\n' + (D.contact?.github || ''),
      'font: 900 22px monospace; color:#00f0ff; text-shadow:0 0 8px #00f0ff; background:#05060a; padding:6px 12px;',
      'color:#ff2bd6; font: 14px monospace;'
    );
  }

  /* ---------- sempre abrir no topo ----------
     Links internos rolam até a seção sem gravar #seção no endereço,
     assim um link copiado/compartilhado abre no início da página. */
  function keepTopOnOpen() {
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href').slice(1);
      const target = id && document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    });
    window.addEventListener('load', () => window.scrollTo({ top: 0, left: 0, behavior: 'instant' }));
  }

  /* ---------- inicialização ---------- */
  keepTopOnOpen();
  renderHero();
  renderAbout();
  renderSkills();
  renderProjects();
  renderTimeline();
  renderContact();
  navigation();
  particles();
  cursorGlow();
  tiltCards();
  consoleEgg();

  boot().then(() => {
    revealOnScroll();
    scramble($('#heroName'), D.name, 1100);
    setTimeout(() => typeLoop($('#typed'), D.roles), 600);
  });
})();
