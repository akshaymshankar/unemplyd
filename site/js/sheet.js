/* flightplan. — sheet renderer + progress tracking (localStorage, no account needed). */
(function () {
  const D = window.FLIGHTPLAN;
  const KEY = 'unemplyd.flightplan.v1';
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
  const has = (list, v) => !list || list.split(' ').includes(v);

  /* ---------- state ---------- */
  // Everything (ticks, revision list, open chapters, language, track, scroll spot) lives in localStorage,
  // so a returning visitor picks up exactly where they left off. No account, nothing leaves the browser.
  const fresh = () => ({ done: {}, rev: {}, open: {}, lang: 'cpp', track: 'it', y: 0, savedAt: 0 });
  const load = () => { try { return Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { return fresh(); } };
  let S = load();
  const returning = S.savedAt > 0;
  let canSave = true;
  // ask the browser not to evict this site's storage under disk pressure (Chrome/Edge/Firefox honour it)
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { /* ignore */ }
  const q = new URLSearchParams(location.search);
  if (D.langs.some(l => l.id === q.get('lang'))) S.lang = q.get('lang');
  if (D.tracks.some(t => t.id === q.get('track'))) S.track = q.get('track');
  const save = () => {
    S.savedAt = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify(S)); canSave = true; } catch (e) { canSave = false; }
    showSaved();
  };
  function showSaved() {
    const el = document.getElementById('saveState'); if (!el) return;
    if (!canSave) { el.textContent = "// can't save here (private window?). progress will reset when you close this tab."; el.classList.add('warn'); return; }
    el.classList.remove('warn');
    if (!S.savedAt) { el.textContent = '// progress saves automatically in this browser. no sign-up.'; return; }
    const m = Math.round((Date.now() - S.savedAt) / 60000);
    const ago = m < 1 ? 'just now' : m < 60 ? m + ' min ago' : m < 1440 ? Math.round(m / 60) + ' h ago' : new Date(S.savedAt).toLocaleDateString();
    el.textContent = `// ✓ saved in this browser · ${ago}`;
  }
  let view = { filter: 'all', search: '' };

  /* stable ids */
  D.legs.forEach(leg => leg.topics.forEach(tp => {
    tp.key = leg.id + '.' + tp.id;
    tp.items.forEach(it => { it.id = tp.key + '.' + slug(it.t) + (it.only ? '.' + it.only.replace(/ /g, '') : ''); });
  }));

  const visibleTopic = tp => has(tp.d, S.track);
  const visibleItem = it => has(it.d, S.track) && has(it.only, S.lang);
  const itemsOf = tp => visibleTopic(tp) ? tp.items.filter(visibleItem) : [];
  const urlOf = it => typeof it.u === 'string' ? it.u : it.u[S.lang];
  const SRC = { 'geeksforgeeks.org': 'GfG', 'indiabix.com': 'IndiaBix', 'w3schools.com': 'W3Schools', 'leetcode.com': 'LeetCode',
    'platform.claude.com': 'Claude docs', 'render.com': 'Render docs', 'ai.google.dev': 'Google AI Edge', 'developer.hashicorp.com': 'Terraform', 'prometheus.io': 'Prometheus', 'sourceware.org': 'GDB manual', 'linux-kernel-labs.github.io': 'Kernel labs', 'en.wikipedia.org': 'Wikipedia', 'anthropic.com': 'Anthropic', 'developer.mozilla.org': 'MDN', 'docs.aws.amazon.com': 'AWS docs',
    'aws.amazon.com': 'AWS', 'docs.docker.com': 'Docker docs', 'kubernetes.io': 'Kubernetes', 'fastapi.tiangolo.com': 'FastAPI',
    'docs.github.com': 'GitHub docs', 'git-scm.com': 'Pro Git', 'freertos.org': 'FreeRTOS', 'react.dev': 'React', 'ti.com': 'TI app note',
    'modelcontextprotocol.io': 'MCP docs', 'roadmap.sh': 'roadmap.sh', 'embedded.com': 'Embedded.com' };
  const srcOf = u => { const h = new URL(u).hostname.replace(/^www\./, ''); return SRC[h] || h; };
  const trackOf = id => D.tracks.find(t => t.id === id);

  /* ---------- static shells ---------- */
  function renderPickers() {
    $('#langPick').innerHTML = D.langs.map(l =>
      `<label class="pick"><input type="radio" name="lang" value="${l.id}"${l.id === S.lang ? ' checked' : ''}>` +
      `<span class="pick-b"><b>${esc(l.label)}</b><small>${esc(l.note)}</small></span></label>`).join('');
    $('#trackPick').innerHTML = D.tracks.map(t =>
      `<label class="pick"><input type="radio" name="track" value="${t.id}"${t.id === S.track ? ' checked' : ''}>` +
      `<span class="pick-b"><b>${esc(t.label)}<i class="tag">${t.code}</i></b><small>${esc(t.note)}</small></span></label>`).join('');
  }

  function renderSheet() {
    const tr = trackOf(S.track);
    $('#legs').innerHTML = D.legs.map(leg => {
      const topics = leg.topics.filter(tp => itemsOf(tp).length);
      return `<section class="leg" id="leg-${leg.id}" data-leg="${leg.id}">
        <header class="leg-head">
          <p class="leg-k mono"><span class="red">LEG ${leg.n}</span> · ${esc(leg.gate)}</p>
          <h2 class="leg-h">${esc(leg.name)}${leg.picksLang ? ` <span class="leg-pick">in ${esc(D.langs.find(l => l.id === S.lang).label)}</span>` : ''}${leg.picksTrack ? ` <span class="leg-pick">for ${esc(tr.label)}</span>` : ''}</h2>
          <p class="leg-line">${esc(leg.line)}</p>
          <div class="leg-prog"><span class="bar"><i></i></span><span class="mono leg-n"></span></div>
        </header>
        ${topics.map(tp => {
          const items = itemsOf(tp);
          return `<details class="topic" data-topic="${tp.key}"${S.open[tp.key] ? ' open' : ''}>
            <summary><span class="tp-name">${esc(tp.name)}${tp.d ? `<i class="tag">${tr.code}</i>` : ''}</span>
              <span class="tp-prog"><span class="bar"><i></i></span><span class="mono tp-n"></span></span><span class="chev" aria-hidden="true"></span></summary>
            <ol class="rows">${items.map(row).join('')}</ol>
          </details>`;
        }).join('')}
      </section>`;
    }).join('');
    $('#route').innerHTML = D.legs.map(leg =>
      `<li><a href="#leg-${leg.id}" data-leg="${leg.id}"><span class="rt-n mono">${leg.n}</span><span class="rt-name">${esc(leg.name)}</span><span class="rt-pct mono"></span></a></li>`).join('');
    applyView();
    updateProgress();
    document.dispatchEvent(new CustomEvent('fp:render'));
  }

  function row(it) {
    const u = urlOf(it);
    const done = !!S.done[it.id], rev = !!S.rev[it.id];
    return `<li class="item${done ? ' is-done' : ''}" data-id="${it.id}" data-star="${it.star ? 1 : 0}" data-text="${esc(it.t.toLowerCase())}">
      <label class="ck"><input type="checkbox"${done ? ' checked' : ''} aria-label="Mark done: ${esc(it.t)}"><span class="box" aria-hidden="true"></span></label>
      <span class="it-t">${esc(it.t)}${it.star ? '<i class="must" title="Must-do before interviews">must-do</i>' : ''}${it.d ? `<i class="tag">${trackOf(S.track).code}</i>` : ''}</span>
      <span class="links"><a class="lnk" href="${esc(u)}" target="_blank" rel="noopener">${esc(srcOf(u))}<span aria-hidden="true"> ↗</span></a>${it.p ? `<a class="lnk lnk-p" href="${esc(it.p)}" target="_blank" rel="noopener">Practice<span aria-hidden="true"> ↗</span></a>` : ''}</span>
      <button class="rev${rev ? ' on' : ''}" type="button" aria-pressed="${rev}" title="Add to revision list" aria-label="Revise later: ${esc(it.t)}">
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2h8v12l-4-3-4 3z"/></svg></button>
    </li>`;
  }

  /* ---------- progress ---------- */
  function updateProgress() {
    let all = 0, done = 0, must = 0, mustDone = 0;
    const legStats = [];
    D.legs.forEach(leg => {
      let la = 0, ld = 0;
      leg.topics.forEach(tp => {
        const items = itemsOf(tp);
        if (!visibleTopic(tp)) return;
        const d = items.filter(it => S.done[it.id]).length;
        la += items.length; ld += d;
        items.forEach(it => { if (it.star) { must++; if (S.done[it.id]) mustDone++; } });
        const el = $(`.topic[data-topic="${tp.key}"]`);
        if (el) { $('.tp-n', el).textContent = `${d}/${items.length}`; $('.bar i', el).style.width = pct(d, items.length) + '%'; el.classList.toggle('complete', items.length > 0 && d === items.length); }
      });
      all += la; done += ld;
      legStats.push({ id: leg.id, n: leg.n, name: leg.name, done: ld, all: la });
      const sec = $(`#leg-${leg.id}`);
      if (sec) { $('.leg-n', sec).textContent = `${ld}/${la} · ${pct(ld, la)}%`; $('.leg-prog .bar i', sec).style.width = pct(ld, la) + '%'; }
      const rt = $(`#route a[data-leg="${leg.id}"]`);
      if (rt) { $('.rt-pct', rt).textContent = pct(ld, la) + '%'; rt.classList.toggle('complete', la > 0 && ld === la); rt.style.setProperty('--p', pct(ld, la) + '%'); }
    });
    const p = pct(done, all);
    tweenNum($('#pctN'), p);
    $('#ring').style.setProperty('--rp', p);
    $('#doneN').textContent = done; $('#allN').textContent = all;
    $('#mustN').textContent = `${mustDone}/${must}`;
    $('#revN').textContent = Object.keys(S.rev).length;
    $('#passLang').textContent = D.langs.find(l => l.id === S.lang).label;
    $('#passTrack').textContent = trackOf(S.track).label;
    $('#passStatus').textContent = p === 100 ? 'CLEARED' : p >= 60 ? 'FINAL CALL' : p > 0 ? 'BOARDING' : 'CHECK-IN';
    document.dispatchEvent(new CustomEvent('fp:progress', { detail: { pct: p, legs: legStats } }));
  }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function tweenNum(el, to) {
    const from = +el.textContent || 0;
    if (reduce || from === to) { el.textContent = to; return; }
    const t0 = performance.now(), d = 700;
    cancelAnimationFrame(el._raf);
    const step = t => { const k = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(from + (to - from) * e); if (k < 1) el._raf = requestAnimationFrame(step); };
    el._raf = requestAnimationFrame(step);
  }
  const pct = (a, b) => b ? Math.round(a * 100 / b) : 0;

  /* ---------- filters + search ---------- */
  function applyView() {
    const f = view.filter, s = view.search;
    document.querySelectorAll('.item').forEach(li => {
      const id = li.dataset.id;
      let show = true;
      if (f === 'pending') show = !S.done[id];
      else if (f === 'must') show = li.dataset.star === '1';
      else if (f === 'rev') show = !!S.rev[id];
      if (s && !li.dataset.text.includes(s)) show = false;
      li.hidden = !show;
    });
    const narrowing = f !== 'all' || !!s;
    let any = false;
    document.querySelectorAll('.topic').forEach(tp => {
      const n = tp.querySelectorAll('.item:not([hidden])').length;
      tp.hidden = narrowing && n === 0;
      if (narrowing && n) { tp.open = true; any = true; }
      else if (!narrowing) tp.open = !!S.open[tp.dataset.topic];
    });
    document.querySelectorAll('.leg').forEach(l => { l.hidden = narrowing && !l.querySelector('.topic:not([hidden])'); });
    $('#empty').hidden = !narrowing || any;
  }

  /* ---------- events ---------- */
  document.addEventListener('change', e => {
    const t = e.target;
    if (t.name === 'lang' || t.name === 'track') {
      S[t.name] = t.value; save();
      const u = new URL(location.href); u.searchParams.set(t.name, t.value); history.replaceState(null, '', u);
      renderSheet(); return;
    }
    const li = t.closest('.item');
    if (li && t.type === 'checkbox') {
      if (t.checked) S.done[li.dataset.id] = 1; else delete S.done[li.dataset.id];
      li.classList.toggle('is-done', t.checked);
      const tp = li.closest('.topic'), lg = li.closest('.leg');
      const wasTp = tp.classList.contains('complete'), wasLeg = lg.querySelectorAll('.topic:not(.complete)').length === 0;
      save(); updateProgress();
      document.dispatchEvent(new CustomEvent('fp:tick', { detail: {
        li, checked: t.checked, topic: tp, leg: lg,
        topicCleared: !wasTp && tp.classList.contains('complete'),
        legCleared: !wasLeg && lg.querySelectorAll('.topic:not(.complete)').length === 0 } }));
      if (view.filter === 'pending') setTimeout(applyView, 350);
    }
  });
  document.addEventListener('click', e => {
    const r = e.target.closest('.rev');
    if (r) {
      const id = r.closest('.item').dataset.id, on = !S.rev[id];
      if (on) S.rev[id] = 1; else delete S.rev[id];
      r.classList.toggle('on', on); r.setAttribute('aria-pressed', on); save(); updateProgress();
      if (view.filter === 'rev') applyView();
      return;
    }
    const f = e.target.closest('[data-filter]');
    if (f) {
      view.filter = f.dataset.filter;
      document.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', b === f));
      applyView(); return;
    }
    if (e.target.closest('#expandAll') || e.target.closest('#collapseAll')) {
      const open = !!e.target.closest('#expandAll');
      document.querySelectorAll('.topic').forEach(tp => { tp.open = open; if (open) S.open[tp.dataset.topic] = 1; else delete S.open[tp.dataset.topic]; });
      save(); return;
    }
    if (e.target.closest('#resetAll')) {
      if (!confirmReset()) return;
      S.done = {}; S.rev = {}; save(); renderSheet();
    }
  });
  // remember which chapters are open (only when the user toggles, not when a filter opens them)
  document.addEventListener('toggle', e => {
    const tp = e.target;
    if (!tp.classList || !tp.classList.contains('topic') || view.filter !== 'all' || view.search) return;
    if (tp.open) S.open[tp.dataset.topic] = 1; else delete S.open[tp.dataset.topic];
    save();
  }, true);
  $('#search').addEventListener('input', e => { view.search = e.target.value.trim().toLowerCase(); applyView(); });

  // two-step reset instead of a blocking confirm() dialog
  let armed = 0;
  function confirmReset() {
    const b = $('#resetAll');
    if (Date.now() - armed < 4000) { armed = 0; b.textContent = 'Reset progress'; return true; }
    armed = Date.now(); b.textContent = 'Tap again to wipe';
    setTimeout(() => { if (armed && Date.now() - armed >= 4000) { armed = 0; b.textContent = 'Reset progress'; } }, 4100);
    return false;
  }

  /* nav sheet (mobile) */
  const menu = $('#navMenu'), sheet = $('#navSheet');
  if (menu) menu.addEventListener('click', () => { const o = sheet.hidden; sheet.hidden = !o; menu.setAttribute('aria-expanded', o); });

  // keep the scroll spot, and keep tabs in sync if the sheet is open twice
  let yT;
  addEventListener('scroll', () => { clearTimeout(yT); yT = setTimeout(() => { S.y = Math.round(scrollY); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } }, 400); }, { passive: true });
  addEventListener('pagehide', () => { S.y = Math.round(scrollY); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } });
  addEventListener('storage', e => { if (e.key !== KEY) return; const y = scrollY; S = load(); renderPickers(); renderSheet(); scrollTo(0, y); showSaved(); });
  setInterval(showSaved, 60000);

  if (window.LOGO_SVG) document.querySelectorAll('.logo-slot').forEach(el => { el.innerHTML = window.LOGO_SVG; el.classList.add('has-svg'); });
  renderPickers();
  renderSheet();
  showSaved();
  if (returning) {
    const done = Object.keys(S.done).length;
    const wb = document.getElementById('welcomeBack');
    if (wb && done) { wb.innerHTML = `Welcome back. <b>${done}</b> topic${done === 1 ? '' : 's'} done so far.`; wb.hidden = false; }
    if (S.y > 0 && !location.hash) requestAnimationFrame(() => scrollTo(0, S.y));
  }
})();
