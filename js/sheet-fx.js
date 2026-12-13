/* flightplan. — motion layer. Listens to events from sheet.js (fp:render, fp:progress, fp:tick).
   Everything here is decoration: with prefers-reduced-motion it falls back to instant, static states. */
(function () {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const D = window.FLIGHTPLAN;
  document.documentElement.classList.toggle('fx', !RM);

  /* ---------- hero title: letters lift off one by one ---------- */
  const h = $('.fp-h');
  if (h && !RM) {
    const word = h.firstChild.textContent;
    h.firstChild.remove();
    const frag = document.createDocumentFragment();
    [...word].forEach((ch, i) => { const s = document.createElement('span'); s.className = 'ch'; s.style.setProperty('--i', i); s.textContent = ch; frag.appendChild(s); });
    h.insertBefore(frag, h.firstChild);
    h.setAttribute('aria-label', word + '.');
  }

  /* ---------- flight path: a plane flies the five legs up to your progress ---------- */
  const fp = $('#flightPath');
  let path, lit, plane, nodes = [], len = 0, shown = 0, target = 0;
  if (fp) {
    const NS = 'http://www.w3.org/2000/svg';
    const W = 640, H = 130;
    fp.innerHTML = `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">
      <defs><linearGradient id="fpG" x1="0" x2="1"><stop offset="0" stop-color="#F20A14" stop-opacity=".35"/><stop offset="1" stop-color="#FF3B40"/></linearGradient></defs>
      <path class="fp-track" d="M16 104 C 110 110, 150 40, 250 48 S 400 112, 470 78 S 580 20, 624 22"/>
      <path class="fp-lit" d="M16 104 C 110 110, 150 40, 250 48 S 400 112, 470 78 S 580 20, 624 22"/>
      <g class="fp-plane"><path transform="scale(-1 1)" d="M-9 0 L-3 -2 L3 -9 L5 -9 L2 -2 L8 -2 L10 -5 L12 -5 L11 0 L12 5 L10 5 L8 2 L2 2 L5 9 L3 9 L-3 2 Z"/></g>
    </svg>`;
    path = $('.fp-track', fp); lit = $('.fp-lit', fp); plane = $('.fp-plane', fp);
    len = path.getTotalLength();
    lit.style.strokeDasharray = len; lit.style.strokeDashoffset = len;
    D.legs.forEach((leg, i) => {
      const pt = path.getPointAtLength(len * (i / (D.legs.length - 1)));
      const a = document.createElement('a');
      a.className = 'fp-node'; a.href = '#leg-' + leg.id; a.dataset.leg = leg.id;
      a.style.left = (pt.x / W * 100) + '%'; a.style.top = (pt.y / H * 100) + '%';
      a.innerHTML = `<i></i><span class="mono"><b>${leg.n}</b> ${leg.name.split(/[ ,&]/)[0]}</span>`;
      if (pt.y > H * .55) a.classList.add('up');
      fp.appendChild(a); nodes.push(a);
    });
    placePlane(0);
  }
  function placePlane(f) {
    const L = Math.max(0.001, Math.min(len - 0.001, len * f));
    const p = path.getPointAtLength(L), q = path.getPointAtLength(Math.min(len, L + 1)), o = path.getPointAtLength(Math.max(0, L - 1));
    const ang = Math.atan2(q.y - o.y, q.x - o.x) * 180 / Math.PI;
    plane.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${ang})`);
    lit.style.strokeDashoffset = len - L;
  }
  let raf;
  function flyTo(f) {
    target = f;
    if (!path) return;
    if (RM) { shown = f; placePlane(f); return; }
    cancelAnimationFrame(raf);
    const from = shown, t0 = performance.now(), d = 900 + Math.abs(f - from) * 1400;
    const step = t => { const k = Math.min(1, (t - t0) / d), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; shown = from + (f - from) * e; placePlane(shown); if (k < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
  }

  /* ---------- progress → plane + waypoint lights ---------- */
  let firstProgress = true;
  document.addEventListener('fp:progress', e => {
    const { legs } = e.detail;
    // the plane's position: each leg owns one segment between waypoints, filled by that leg's share done
    let f = 0; const seg = 1 / (legs.length - 1);
    legs.forEach((l, i) => {
      const share = l.all ? l.done / l.all : 0;
      if (i < legs.length - 1) f += seg * share;
      const node = nodes[i]; if (node) { node.classList.toggle('done', l.all > 0 && l.done === l.all); node.classList.toggle('started', l.done > 0); }
    });
    if (legs[legs.length - 1] && legs[legs.length - 1].all && legs.every(l => l.done === l.all)) f = 1;
    if (firstProgress && !RM) { firstProgress = false; setTimeout(() => flyTo(f), 650); } else flyTo(f);
  });

  /* ---------- scroll reveals ---------- */
  const io = !RM && 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(x => {
    if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); }
  }), { rootMargin: '0px 0px -8% 0px', threshold: .08 }) : null;
  function reveal() {
    const els = $$('.fp-setup, .leg-head, .topic, .toolbar');
    els.forEach((el, i) => {
      if (!io) { el.classList.add('in'); return; }
      if (el.classList.contains('in')) return;
      el.classList.add('rv');
      if (el.classList.contains('topic')) el.style.setProperty('--d', ([...el.parentNode.children].indexOf(el) % 8) * 55 + 'ms');
      io.observe(el);
    });
  }

  /* ---------- chapters open and close smoothly ---------- */
  document.addEventListener('click', e => {
    const sum = e.target.closest('.topic > summary');
    if (!sum || RM) return;
    const det = sum.parentNode, rows = $('.rows', det);
    if (!rows) return;
    e.preventDefault();
    if (det.open) {
      const h0 = rows.offsetHeight;
      det.classList.add('closing');
      rows.animate([{ height: h0 + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 260, easing: 'cubic-bezier(.4,0,.2,1)' })
        .onfinish = () => { det.open = false; det.classList.remove('closing'); };
    } else {
      det.open = true;
      const h1 = rows.offsetHeight;
      rows.animate([{ height: '0px', opacity: 0 }, { height: h1 + 'px', opacity: 1 }], { duration: 340, easing: 'cubic-bezier(.16,1,.3,1)' });
      $$('.item:not([hidden])', rows).slice(0, 14).forEach((li, i) =>
        li.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: 40 + i * 28, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }));
    }
  });

  /* ---------- ticks, cleared chapters, cleared legs ---------- */
  document.addEventListener('fp:tick', e => {
    const { li, checked, topic, leg, topicCleared, legCleared } = e.detail;
    if (RM) return;
    if (checked) {
      burst($('.ck', li), 10, 26);
      li.animate([{ background: 'rgba(242,10,20,.12)' }, { background: 'transparent' }], { duration: 700, easing: 'ease-out' });
    }
    if (topicCleared) {
      const s = $('summary', topic);
      s.animate([{ boxShadow: 'inset 0 0 0 1px rgba(127,211,154,.9), 0 0 0 0 rgba(127,211,154,.5)' }, { boxShadow: 'inset 0 0 0 1px rgba(127,211,154,0), 0 0 40px 6px rgba(127,211,154,0)' }], { duration: 1100, easing: 'ease-out' });
      stamp(topic, 'CLEARED');
    }
    if (legCleared) {
      const L = D.legs.find(l => 'leg-' + l.id === leg.id);
      toast(`LEG ${L.n} CLEARED`, L.name);
      confetti();
    }
  });

  function burst(at, n, r) {
    if (!at) return;
    const b = at.getBoundingClientRect(), cx = b.left + b.width / 2, cy = b.top + b.height / 2;
    for (let i = 0; i < n; i++) {
      const s = document.createElement('i'); s.className = 'spark';
      s.style.left = cx + 'px'; s.style.top = cy + 'px';
      document.body.appendChild(s);
      const a = (i / n) * Math.PI * 2 + Math.random() * .4, d = r * (.6 + Math.random() * .6);
      s.animate([{ transform: 'translate(-50%,-50%) scale(1)', opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d}px)) scale(.2)`, opacity: 0 }],
        { duration: 520 + Math.random() * 200, easing: 'cubic-bezier(.2,.8,.3,1)' }).onfinish = () => s.remove();
    }
  }
  function stamp(topic, text) {
    const s = document.createElement('span'); s.className = 'stamp mono'; s.textContent = text;
    $('summary', topic).appendChild(s);
    s.animate([{ opacity: 0, transform: 'translateY(-50%) rotate(-12deg) scale(2.2)' }, { opacity: 1, transform: 'translateY(-50%) rotate(-12deg) scale(1)', offset: .35 }, { opacity: 1, transform: 'translateY(-50%) rotate(-12deg) scale(1)', offset: .8 }, { opacity: 0, transform: 'translateY(-50%) rotate(-12deg) scale(1)' }],
      { duration: 1800, easing: 'cubic-bezier(.2,.8,.3,1)' }).onfinish = () => s.remove();
  }
  function toast(k, v) {
    const t = document.createElement('div'); t.className = 'fp-toast'; t.setAttribute('role', 'status');
    t.innerHTML = `<svg viewBox="-12 -10 24 20" aria-hidden="true"><path transform="scale(-1 1)" d="M-9 0 L-3 -2 L3 -9 L5 -9 L2 -2 L8 -2 L10 -5 L12 -5 L11 0 L12 5 L10 5 L8 2 L2 2 L5 9 L3 9 L-3 2 Z"/></svg><span class="mono">${k}</span><b>${v}</b>`;
    document.body.appendChild(t);
    t.animate([{ opacity: 0, transform: 'translate(-50%, 30px)' }, { opacity: 1, transform: 'translate(-50%, 0)', offset: .12 }, { opacity: 1, transform: 'translate(-50%, 0)', offset: .85 }, { opacity: 0, transform: 'translate(-50%, -10px)' }], { duration: 3200, easing: 'cubic-bezier(.16,1,.3,1)' }).onfinish = () => t.remove();
  }
  function confetti() {
    const cols = ['#F20A14', '#FF3B40', '#ECE9E2', '#7FD39A', '#F5C26B'];
    for (let i = 0; i < 60; i++) {
      const c = document.createElement('i'); c.className = 'conf';
      c.style.left = (10 + Math.random() * 80) + 'vw'; c.style.background = cols[i % cols.length];
      document.body.appendChild(c);
      const x = (Math.random() - .5) * 240, rot = (Math.random() - .5) * 900;
      c.animate([{ transform: 'translate(0,-20px) rotate(0)', opacity: 1 }, { transform: `translate(${x}px, 105vh) rotate(${rot}deg)`, opacity: .9 }],
        { duration: 1600 + Math.random() * 1400, delay: Math.random() * 300, easing: 'cubic-bezier(.25,.6,.4,1)' }).onfinish = () => c.remove();
    }
  }

  /* ---------- route sidebar + flight path follow the scroll ---------- */
  let spy;
  function scrollSpy() {
    if (spy) spy.disconnect();
    if (!('IntersectionObserver' in window)) return;
    spy = new IntersectionObserver(es => es.forEach(x => {
      if (!x.isIntersecting) return;
      const id = x.target.dataset.leg;
      $$('#route a').forEach(a => a.classList.toggle('active', a.dataset.leg === id));
      nodes.forEach(n => n.classList.toggle('here', n.dataset.leg === id));
    }), { rootMargin: '-40% 0px -55% 0px' });
    $$('.leg').forEach(l => spy.observe(l));
  }

  /* ---------- switching language/track: cross-fade instead of a jump ---------- */
  document.addEventListener('change', e => {
    if (RM || (e.target.name !== 'lang' && e.target.name !== 'track')) return;
    const legs = $('#legs');
    legs.animate([{ opacity: .15, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.16,1,.3,1)' });
    const pick = e.target.closest('.pick');
    if (pick) pick.animate([{ transform: 'scale(.97)' }, { transform: 'scale(1.015)' }, { transform: 'none' }], { duration: 380, easing: 'ease-out' });
  });

  /* ---------- cards catch a soft spotlight under the cursor ---------- */
  if (!RM && matchMedia('(hover:hover)').matches) {
    document.addEventListener('pointermove', e => {
      const c = e.target.closest && e.target.closest('.topic, .pick-b, .pass-card');
      if (!c) return;
      const r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
  }

  document.addEventListener('fp:render', () => { reveal(); scrollSpy(); });
  reveal(); scrollSpy();
})();
