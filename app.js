/* Routes: #/ (shelf), #/game/<id>, #/visuals.
   The play hub shows these pages as tabs of its own page. It sets window.LIBRARY before this script:
   { main: element, base: folder of this library, shelfHash, title, hideWorks, has(id), play(g) -> url, actions(g) -> [elements], plain() -> [{id, name, tagline, url}] }
   and then routes itself: this script only adds LIBRARY.show(view), view = '' (shelf), 'visuals' or 'game/<id>'. Without it the library runs on its own. */
(function () {
  const cfg = window.LIBRARY || null, opt = cfg || {}, base = opt.base || '';
  const main = opt.main || document.getElementById('main'), box = document.getElementById('box');
  const shot = (g, n) => base + 'img/shots/' + g.id + '--' + n + '.webp', cover = g => base + 'img/covers/' + g.id + '.webp';
  const inWorks = g => g.works || (g.soon && !g.desktop);
  // the games shown: all of them on our own, in the hub only those it offers (read on every page, the list arrives after the start)
  const games = () => GAMES.filter(g => !(opt.hideWorks && inWorks(g)) && (!opt.has || opt.has(g.id)));
  const playUrl = g => g.url && opt.play ? opt.play(g) : g.url;
  const el = (tag, attrs, ...kids) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) if (k.startsWith('on')) e[k] = v; else e.setAttribute(k, v);
    e.append(...kids.filter(k => k != null));
    return e;
  };
  const accent = g => '--a:' + g.accent;
  const zoom = (src, alt) => el('button', { type: 'button', 'aria-label': 'Enlarge: ' + alt, onclick: () => { box.firstChild.src = src; box.firstChild.alt = alt; box.hidden = false; } }, el('img', { src, alt, loading: 'lazy' }));
  box.onclick = () => { box.hidden = true; };
  addEventListener('keydown', e => { if (e.key === 'Escape') box.hidden = true; });

  // ---- reviews: reviews/index.json lists them per game (newest first), the text is loaded on the game page. Format: README.md
  const CATS = { gameplay: 'Gameplay', balance: 'Balance and pacing', controls: 'Controls and interface', presentation: 'Look and sound', first_session: 'First session', replay: 'Replay value', technical: 'Technical', accessibility: 'Accessibility' };
  const WEIGHT = { major: 'Big problem', minor: 'Smaller problem', polish: 'Detail' };
  let REVIEWS = {};
  const json = f => fetch(base + f, { cache: 'no-cache' }).then(r => { if (!r.ok) throw Error(r.status); return r.json(); });
  const day = d => new Date(d + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const last = g => (REVIEWS[g.id] || [])[0];
  const score = (n, cls) => el('span', { class: 'score ' + (cls || ''), 'aria-label': 'Our score: ' + n + ' out of 10', title: 'Our own score' }, el('b', null, String(n)), el('i', null, '/10'));

  function bars(r) {
    return el('ul', { class: 'bars' }, ...Object.entries(CATS).map(([id, name]) => {
      const c = r.categories.find(x => x.id === id);
      if (!c) return null;
      return el('li', null, el('div', { class: 'row' }, el('span', null, name), el('b', null, c.score == null ? 'not scored' : String(c.score))),
        el('div', { class: 'track', 'aria-hidden': 'true' }, el('div', { style: 'width:' + (c.score || 0) * 10 + '%' })), el('p', null, c.text));
    }).filter(Boolean));
  }
  function reviewText(r, f) {
    const state = f ? Object.fromEntries(f.points.map(p => [p.id, p])) : {}, done = f ? f.points.filter(p => p.status === 'fixed').length : 0;
    const rank = Object.keys(WEIGHT), bad = [...r.bad].sort((a, b) => rank.indexOf(a.severity) - rank.indexOf(b.severity)), t = r.time_played, rr = r.rereview;
    return el('div', { class: 'review' },
      el('p', { class: 'inhouse' }, el('b', null, 'In-house review. '), r.disclosure.replace(/^This is an in-house review: we rate our own game\. /, 'We rate our own game. ')),
      el('p', { class: 'verdict' }, r.verdict),
      f ? el('div', { class: 'follow' }, el('b', null, 'Worked on since this review: ' + done + ' of ' + f.points.length + ' points fixed'),
        el('span', null, [day(f.date), f.rules].filter(Boolean).join(', ') + '. This is what we changed; it was not reviewed again yet, so the scores stay as they were.'), f.text ? el('p', null, f.text) : null) : null,
      rr ? el('div', { class: 'prose' }, el('h3', null, 'What changed since the last review'), el('ul', null, ...rr.changes.map(c => el('li', null, c)),
        ...rr.score_changes.map(c => el('li', null, CATS[c.category] + ': ' + c.from + ' → ' + c.to + '. ' + c.why)))) : null,
      el('div', { class: 'two' },
        el('div', null, el('div', { class: 'prose' }, ...r.body.map(p => el('p', null, p))),
          el('h3', null, 'What is good'), el('ul', { class: 'good' }, ...r.good.map(x => el('li', null, x.text))),
          el('h3', null, 'What is not'), el('ul', { class: 'bad' }, ...bad.map(x => {
            const s = state[x.id];
            return el('li', { class: s && s.status === 'fixed' ? 'done' : '' }, x.text, el('span', { class: 'chips' }, el('span', { class: 'chip ' + x.severity }, WEIGHT[x.severity]), s ? el('span', { class: 'chip ' + s.status }, s.status) : null));
          }))),
        el('div', null, el('h3', null, 'Scores'), bars(r),
          el('h3', null, 'How it was tested'), el('p', { class: 'note' }, 'Played ' + Math.round(t.played_min) + ' minutes at normal speed in ' + t.runs + ' runs. ' + r.platforms.join('; ') + '.'),
          el('h3', null, 'Not tested'), el('ul', { class: 'note' }, ...r.not_tested.map(n => el('li', null, el('b', null, n.what + '. '), n.why))))));
  }
  function reviewBlock(g, row, open) {
    const body = el('div', { class: 'load' }, el('p', { class: 'note' }, 'Loading the review …')), file = 'reviews/' + g.id + '/' + row.id;
    let started = false;
    const load = () => {
      if (started) return; started = true;
      Promise.all([json(file + '.json'), row.followup ? json(file + '.followup.json').catch(() => null) : null])
        .then(([r, f]) => body.replaceChildren(reviewText(r, f)))
        .catch(() => { started = false; body.replaceChildren(el('p', { class: 'note' }, 'The review could not be loaded. Check your connection and open the page again.')); });
    };
    const head = el('div', { class: 'rhead' }, score(row.overall, 'big'), el('div', null, el('h3', { class: 'rtitle' }, row.headline), el('p', { class: 'note' }, 'Reviewed on ' + day(row.date) + (row.rules ? ', version ' + row.rules : ''))));
    if (open) { load(); return el('article', null, head, body); }
    const d = el('details', { class: 'older' }, el('summary', null, day(row.date) + ' · ' + row.overall + '/10 · ' + row.headline), body);
    d.addEventListener('toggle', () => d.open && load());
    return d;
  }
  function reviews(g) {
    const rows = REVIEWS[g.id];
    if (!rows || !rows.length) return null;
    return el('section', { id: 'review', style: accent(g) }, el('h2', null, 'Review'), reviewBlock(g, rows[0], true),
      ...(rows.length > 1 ? [el('h3', null, 'Older reviews'), ...rows.slice(1).map(r => reviewBlock(g, r, false))] : []));
  }

  // `soon: true` in games.js = no Play button (unless `test: true`: playable), artwork instead of screenshots; on the Visuals page only with `test: true`
  // shelves: `desktop: true` = desktop games; `works: true` (finished page) or `soon` without `desktop` = "In the works"; the rest = mobile games
  const covers = list => el('div', { class: 'shelf' }, ...list.map(g => el('a', { class: 'cover', href: g.plain ? g.url : '#/game/' + g.id, style: accent(g) },
    ...[g.plain ? null : el('img', { src: cover(g), alt: 'Cover art of ' + g.name }), g.soon && !g.test ? el('span', { class: 'soon' }, 'In the works') : null, last(g) ? score(last(g).overall) : null,
    el('div', { class: 'txt' }, g.genre ? el('span', { class: 'genre' }, g.genre) : null, el('h2', { style: 'font-family:' + (g.font || 'var(--ui)') }, g.name), el('p', null, g.tagline || ''))].filter(Boolean))));
  function shelf() {
    const list = games(), works = list.filter(inWorks);
    const desktop = list.filter(g => g.desktop && !works.includes(g)), mobile = list.filter(g => !works.includes(g) && !desktop.includes(g));
    return [el('p', { class: 'lead' }, 'Pick a game. Each one opens with its story, screenshots, themes and our own review. The number is our own score, not that of an independent magazine.'),
      group('Mobile games', null, mobile),
      group('Desktop games (+ mobile)', 'Made for the desktop; some can also be played by touch.', desktop),
      group('In the works', 'Games in development, so details may change.', works),
      group('More games', null, opt.plain ? opt.plain().map(g => Object.assign({ plain: true, accent: '#98a0b8' }, g)) : [])].filter(Boolean);
  }
  function group(title, lead, list) {
    return list.length ? el('section', null, el('h2', null, title), lead ? el('p', { class: 'lead' }, lead) : null, covers(list)) : null;
  }

  // the game's own asset sheet (?demo): every picture it loads, live, so it is never out of date
  const sheet = g => el('p', { class: 'assets' }, el('a', { href: playUrl(g) + '?demo' }, 'Asset sheet: every picture of ' + g.name), el('span', null, 'Opens in the game. Your browser’s back button brings you here again.'));

  const sub = t => el('h3', { class: 'sub' }, t);

  // the same scene in every theme: all of them in a row, then a wipe between two of them
  function compare(g) {
    const styles = g.styles;
    if (styles.length < 2) return el('div', null, sub('Themes'), el('p', { class: 'note' }, 'This game has one theme, ' + styles[0][1] + '.'),
      el('div', { class: g.wide ? 'strip wide' : 'strip' }, el('figure', null, zoom(shot(g, styles[0][0]), g.name + ', ' + styles[0][1]), el('figcaption', null, styles[0][1]))), sheet(g));
    let left = styles[styles.length - 1][0], right = styles[0][0];
    const label = id => styles.find(s => s[0] === id)[1];
    const a = el('img', { alt: '' }), b = el('img', { alt: '', class: 'right' }), la = el('span', { class: 'lab l' }), lb = el('span', { class: 'lab r' });
    const wipe = el('div', { class: 'wipe' });
    const range = el('input', { type: 'range', min: '0', max: '100', value: '50', 'aria-label': 'Move the divider between the two themes', oninput: () => wipe.style.setProperty('--x', range.value + '%') });
    wipe.append(a, b, el('div', { class: 'bar' }), la, lb, range);
    const rows = [['Left side', () => left, v => { left = v; }], ['Right side', () => right, v => { right = v; }]].map(([title, get, set]) => {
      const row = el('div', { class: 'pick', role: 'group', 'aria-label': title }, el('b', null, title));
      for (const [id, name] of styles) row.append(el('button', { type: 'button', 'data-s': id, onclick: () => { set(id); update(); } }, name));
      row.get = get;
      return row;
    });
    function update() {
      a.src = shot(g, left); b.src = shot(g, right); a.alt = g.name + ', ' + label(left); b.alt = g.name + ', ' + label(right);
      la.textContent = label(left); lb.textContent = label(right);
      for (const row of rows) for (const btn of row.querySelectorAll('button')) btn.setAttribute('aria-pressed', String(btn.dataset.s === row.get()));
    }
    update();
    const side = el('div', null, ...rows, el('p', { class: 'note' }, 'Both pictures show the same moment. Drag the divider. ' +
      'In the game, switch under Settings → Video' + (g.id === 'castle-storm' ? '; medieval or samurai scenery is on the Game tab.' : '.')));
    return el('div', null, sub('Themes'),
      el('div', { class: g.wide ? 'strip all wide' : 'strip all' }, ...styles.map(([id, name]) => el('figure', null, zoom(shot(g, id), g.name + ', ' + name), el('figcaption', null, name)))),
      sub('Comparison'), el('div', { class: g.wide ? 'cmp wide' : 'cmp' }, wipe, side), sheet(g));
  }

  function game(g) {
    return [el('a', { class: 'back', href: opt.shelfHash || '#/' }, '← All games'),
      el('div', { style: accent(g) },
        el('div', { class: 'hero' },
          el('div', { class: 'art' }, el('img', { src: cover(g), alt: 'Cover art of ' + g.name, width: '720', height: '977' })),
          el('div', null,
            el('h1', { style: 'font-family:' + g.font }, g.name), el('p', { class: 'tag' }, g.tagline),
            g.url ? el('a', { class: 'play', href: playUrl(g) }, '▶ Play') : el('p', { class: 'wait' }, 'In the works. It cannot be played yet.'),
            ...(opt.actions ? opt.actions(g) : []),
            g.works ? el('p', { class: 'note' }, 'In the works: you can play it, but details may still change.') : null,
            g.test ? el('p', { class: 'note' }, 'The first start loads about 10 MB.') : null,
            last(g) ? el('button', { type: 'button', class: 'toreview', onclick: () => document.getElementById('review').scrollIntoView() }, score(last(g).overall), el('span', null, last(g).headline)) : null,
            el('dl', null, ...Object.entries(Object.assign({ Genre: g.genre }, g.facts)).map(([k, v]) => el('div', null, el('dt', null, k), el('dd', null, v)))),
            el('div', { class: 'prose' }, ...g.about.map(t => el('p', null, t)), el('h3', null, g.soon && !g.test ? 'How it will play' : 'How to play'), el('ul', null, ...g.how.map(t => el('li', null, t))))))),
      g.screens ? el('section', null, el('h2', null, 'Screenshots'), el('p', { class: 'lead' }, 'Tap a picture to enlarge it.'),
        el('div', { class: 'strip wide' }, ...g.screens.map(([n, t]) => el('figure', null, zoom(shot(g, n), g.name + ': ' + t), el('figcaption', null, t))))) : null,
      el('section', null, el('h2', null, g.soon ? 'Artwork' : 'Screenshots'), el('p', { class: 'lead' }, g.soon ? 'How it is meant to look one day, not pictures from the game. Tap one to enlarge it.' : 'Tap a picture to enlarge it.'),
        el('div', { class: g.soon ? 'strip wide' : 'strip' }, ...g.shots.map(([n, t]) => el('figure', null, zoom(shot(g, n), g.name + ': ' + t), el('figcaption', null, t))))),
      g.soon && !g.test ? null : el('section', null, el('h2', null, 'Visuals'), el('p', { class: 'lead' }, 'The same demo scene in each theme.'), compare(g)),
      reviews(g)].filter(Boolean);
  }

  function visuals() {
    return [el('p', { class: 'lead' }, 'Compare the themes of every game, each on the same demo scene.'),
      ...games().filter(g => !g.soon || g.test).map(g => el('section', { style: accent(g) }, el('h2', { style: 'font-family:' + g.font }, el('a', { href: '#/game/' + g.id, style: 'text-decoration:none' }, g.name)), compare(g)))];
  }

  let view = '';
  // draws the current view; returns the game of a game page
  function draw() {
    const g = view.startsWith('game/') ? games().find(x => x.id === view.slice(5)) : null;
    box.hidden = true;
    main.replaceChildren(...(g ? game(g) : view === 'visuals' ? visuals() : shelf()));
    return g;
  }
  const loadReviews = () => json('reviews/index.json').then(x => { REVIEWS = x.games; });      // the shelf also works without reviews

  if (cfg) {      // inside the play hub: it routes and sets the title
    cfg.show = v => { view = v; const g = draw(); document.title = (g ? g.name : view === 'visuals' ? 'Visuals' : 'Games') + ' · ' + cfg.title; };
    loadReviews().then(() => { if (!main.hidden) draw(); }).catch(() => { });
    return;
  }
  function route(keep) {
    view = location.hash.replace(/^#\/?/, '');
    const g = draw();
    document.title = g ? g.name + ' · Game Library' : view === 'visuals' ? 'Visuals · Game Library' : 'Game Library';
    for (const [id, on] of [['nGames', view !== 'visuals'], ['nVisuals', view === 'visuals']]) { const n = document.getElementById(id); if (on) n.setAttribute('aria-current', 'page'); else n.removeAttribute('aria-current'); }
    if (keep !== true) scrollTo(0, 0);
  }
  addEventListener('hashchange', () => route());
  route();
  loadReviews().then(() => route(true)).catch(() => { });
})();
