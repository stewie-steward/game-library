/* Routes: #/ (shelf), #/game/<id>, #/visuals. */
(function () {
  const main = document.getElementById('main'), box = document.getElementById('box');
  const shot = (g, n) => 'img/shots/' + g.id + '--' + n + '.webp', cover = g => 'img/covers/' + g.id + '.webp';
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

  function shelf() {
    return [el('p', { class: 'lead' }, 'Pick a game. Each one opens with its story, screenshots and art styles.'),
      el('div', { class: 'shelf' }, ...GAMES.map(g => el('a', { class: 'cover', href: '#/game/' + g.id, style: accent(g) },
        el('img', { src: cover(g), alt: 'Cover art of ' + g.name }),
        el('div', { class: 'txt' }, el('span', { class: 'genre' }, g.genre), el('h2', { style: 'font-family:' + g.font }, g.name), el('p', null, g.tagline)))))];
  }

  // the same scene in every art style: a wipe between two of them, then all of them in a row
  function compare(g) {
    const styles = g.styles;
    if (styles.length < 2) return el('div', null, el('p', { class: 'note' }, 'This game has one art style, ' + styles[0][1] + '.'),
      el('div', { class: 'strip' }, el('figure', null, zoom(shot(g, styles[0][0]), g.name + ', ' + styles[0][1]), el('figcaption', null, styles[0][1]))));
    let left = styles[styles.length - 1][0], right = styles[0][0];
    const label = id => styles.find(s => s[0] === id)[1];
    const a = el('img', { alt: '' }), b = el('img', { alt: '', class: 'right' }), la = el('span', { class: 'lab l' }), lb = el('span', { class: 'lab r' });
    const wipe = el('div', { class: 'wipe' });
    const range = el('input', { type: 'range', min: '0', max: '100', value: '50', 'aria-label': 'Move the divider between the two styles', oninput: () => wipe.style.setProperty('--x', range.value + '%') });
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
    const side = el('div', null, ...rows, el('p', { class: 'note' }, 'Both pictures show the same moment. Drag the divider. In the game, switch under Settings → Video' +
      (g.id === 'castle-storm' ? '; medieval or samurai scenery is on the Game tab.' : '.')));
    return el('div', null, el('div', { class: 'cmp' }, wipe, side),
      el('div', { class: 'strip all' }, ...styles.map(([id, name]) => el('figure', null, zoom(shot(g, id), g.name + ', ' + name), el('figcaption', null, name)))));
  }

  function game(g) {
    return [el('a', { class: 'back', href: '#/' }, '← All games'),
      el('div', { style: accent(g) },
        el('div', { class: 'hero' },
          el('div', { class: 'art' }, el('img', { src: cover(g), alt: 'Cover art of ' + g.name, width: '720', height: '977' })),
          el('div', null,
            el('h1', { style: 'font-family:' + g.font }, g.name), el('p', { class: 'tag' }, g.tagline),
            el('a', { class: 'play', href: g.url }, '▶ Play'),
            el('dl', null, ...Object.entries(Object.assign({ Genre: g.genre }, g.facts)).map(([k, v]) => el('div', null, el('dt', null, k), el('dd', null, v)))),
            el('div', { class: 'prose' }, ...g.about.map(t => el('p', null, t)), el('h3', null, 'How to play'), el('ul', null, ...g.how.map(t => el('li', null, t))))))),
      el('section', null, el('h2', null, 'Screenshots'), el('p', { class: 'lead' }, 'Tap a picture to enlarge it.'),
        el('div', { class: 'strip' }, ...g.shots.map(([n, t]) => el('figure', null, zoom(shot(g, n), g.name + ': ' + t), el('figcaption', null, t))))),
      el('section', null, el('h2', null, 'Visuals'), el('p', { class: 'lead' }, 'The same demo scene in each art style.'), compare(g))];
  }

  function visuals() {
    return [el('p', { class: 'lead' }, 'Compare the art styles of every game, each on the same demo scene.'),
      ...GAMES.map(g => el('section', { style: accent(g) }, el('h2', { style: 'font-family:' + g.font }, el('a', { href: '#/game/' + g.id, style: 'text-decoration:none' }, g.name)), compare(g)))];
  }

  function route() {
    const h = location.hash.replace(/^#\/?/, ''), g = h.startsWith('game/') ? GAMES.find(x => x.id === h.slice(5)) : null;
    box.hidden = true;
    main.replaceChildren(...(g ? game(g) : h === 'visuals' ? visuals() : shelf()));
    document.title = g ? g.name + ' · Game Library' : h === 'visuals' ? 'Visuals · Game Library' : 'Game Library';
    for (const [id, on] of [['nGames', h !== 'visuals'], ['nVisuals', h === 'visuals']]) { const n = document.getElementById(id); if (on) n.setAttribute('aria-current', 'page'); else n.removeAttribute('aria-current'); }
    scrollTo(0, 0);
  }
  addEventListener('hashchange', route);
  route();
})();
