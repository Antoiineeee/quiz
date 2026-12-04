/* =========================================================
   Effets communs : police pixel, icônes, anecdotes historiques,
   bulle « Le saviez-vous ? », feu d’artifice et easter eggs.
   ========================================================= */
const FX = (() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Police pixel 3×5 ---------- */
  const G = {
    A: ['.#.', '#.#', '###', '#.#', '#.#'], B: ['##.', '#.#', '##.', '#.#', '##.'], C: ['.##', '#..', '#..', '#..', '.##'],
    D: ['##.', '#.#', '#.#', '#.#', '##.'], E: ['###', '#..', '##.', '#..', '###'], F: ['###', '#..', '##.', '#..', '#..'],
    G: ['.##', '#..', '#.#', '#.#', '.##'], H: ['#.#', '#.#', '###', '#.#', '#.#'], I: ['###', '.#.', '.#.', '.#.', '###'],
    J: ['..#', '..#', '..#', '#.#', '.#.'], K: ['#.#', '#.#', '##.', '#.#', '#.#'], L: ['#..', '#..', '#..', '#..', '###'],
    M: ['#.#', '###', '###', '#.#', '#.#'], N: ['##.', '#.#', '#.#', '#.#', '#.#'], O: ['.#.', '#.#', '#.#', '#.#', '.#.'],
    P: ['##.', '#.#', '##.', '#..', '#..'], Q: ['.#.', '#.#', '#.#', '##.', '.##'], R: ['##.', '#.#', '##.', '#.#', '#.#'],
    S: ['.##', '#..', '.#.', '..#', '##.'], T: ['###', '.#.', '.#.', '.#.', '.#.'], U: ['#.#', '#.#', '#.#', '#.#', '###'],
    V: ['#.#', '#.#', '#.#', '#.#', '.#.'], W: ['#.#', '#.#', '###', '###', '#.#'], X: ['#.#', '#.#', '.#.', '#.#', '#.#'],
    Y: ['#.#', '#.#', '.#.', '.#.', '.#.'], Z: ['###', '..#', '.#.', '#..', '###'],
    0: ['###', '#.#', '#.#', '#.#', '###'], 1: ['.#.', '##.', '.#.', '.#.', '###'], 2: ['##.', '..#', '.#.', '#..', '###'],
    3: ['##.', '..#', '.#.', '..#', '##.'], 4: ['#.#', '#.#', '###', '..#', '..#'], 5: ['###', '#..', '##.', '..#', '##.'],
    6: ['.##', '#..', '###', '#.#', '###'], 7: ['###', '..#', '.#.', '.#.', '.#.'], 8: ['###', '#.#', '###', '#.#', '###'],
    9: ['###', '#.#', '###', '..#', '##.'], '.': ['...', '...', '...', '...', '.#.'], '!': ['.#.', '.#.', '.#.', '...', '.#.'],
    "'": ['.#.', '.#.', '...', '...', '...'], '-': ['...', '...', '###', '...', '...'], ' ': ['...', '...', '...', '...', '...']
  };
  function pixText(ctx, txt, x, y, col){
    ctx.fillStyle = col;
    let cx = x;
    for (const raw of txt.toUpperCase()) {
      const ch = raw === 'É' || raw === 'È' ? 'E' : raw;
      const g = G[ch] || G[' '];
      g.forEach((row, yy) => [...row].forEach((p, xx) => { if (p === '#') ctx.fillRect(cx + xx, y + yy, 1, 1); }));
      if (raw === 'É') ctx.fillRect(cx + 1, y - 2, 1, 1);
      cx += 4;
    }
  }
  const textWidth = txt => txt.length * 4 - 1;

  /* ---------- Icônes pixel 12×12 ---------- */
  const PAL = {
    o: '#0a1440', w: '#ffffff', g: '#9fd8ff', b: '#0055a4', r: '#ef4135', y: '#f3d36b', e: '#f5e6b8', a: '#d4b25a',
    d: '#8f1d24', s: '#e7dcc2', n: '#1e293b', k: '#111827', l: '#94a3b8', h: '#8b5a2b', v: '#22c55e', c: '#3fd0ff', p: '#1f6bff'
  };
  const ICONS = {
    urne: ['....eeee....', '....eaae....', '....eeee....', 'oooooooooooo', 'oggggooggggo', 'owgggggggggo', 'owgggggggggo', 'oggggggggggo', 'ogggbwrggggo', 'ogggbwrggggo', 'oggggggggggo', 'oooooooooooo'],
    hemicycle: ['............', '...rrrrrr...', '.rrr....rrr.', 'rr..wwww..rr', 'r.ww....ww.r', 'r.w..bb..w.r', 'rw..b..b..wr', 'rw.b....b.wr', 'rwb......bwr', 'rwb..yy..bwr', '....yyyy....', 'oooooooooooo'],
    bonnet: ['...rrr......', '..rrrrr.....', '.rr..rrr....', '.r....rrr...', '......rrrr..', '.....rrrrrr.', '....rrrrrrr.', '...rrrrrrrrr', '..rrbwrrrrrr', '..rrbwrrrrrr', '..rrrrrrrrrr', '..dddddddddd'],
    ecole: ['.....fbwr...', '.....f......', '.....o......', '....ooo.....', '...osssso...', '..ossssssoo.', '.oooooooooo.', '.snsnssnsns.', '.snsnssnsns.', '.snsnssnsns.', 'osssssssssso', 'oooooooooooo'],
    balance: ['.....yy.....', '.yyyyyyyyyy.', '.y...yy...y.', 'y.y..yy..y.y', 'y..y.yy.y..y', 'yyyy.yy.yyyy', '.yy..yy..yy.', '.....yy.....', '.....yy.....', '....yyyy....', '...yyyyyy...', '............'],
    livre: ['............', 'oooooooooooo', 'owwwwoowwwwo', 'owllwoowllwo', 'owwwwoowwwwo', 'owllwoowllwo', 'owwwwoowwwwo', 'owllwoowllwo', 'owwwwoowwwwo', 'oooooooooooo', '.....rr.....', '.....rr.....'],
    plume: ['..........w.', '.........ww.', '........wlw.', '.......wlw..', '......wlw...', '.....ww.....', '....ww......', '...o........', '..ooo.......', '.obbbo......', '.obbbo......', '.ooooo......'],
    journal: ['oooooooooooo', 'owwwwwwwwwwo', 'owkkkkkkkkwo', 'owwwwwwwwwwo', 'owbbbwllllwo', 'owbbbwwwwwwo', 'owbbbwllllwo', 'owwwwwwwwwwo', 'owllllllllwo', 'owllllllwwwo', 'owwwwwwwwwwo', 'oooooooooooo'],
    bulle: ['............', '.oooooooooo.', 'owwwwwwwwwwo', 'owkkwkkkwkwo', 'owwwwwwwwwwo', 'owkkkwkkkkwo', 'owwwwwwwwwwo', '.oooowwoooo.', '....owo.....', '....oo......', '............', '............'],
    phone: ['..oooooooo..', '..oppppppo..', '..opppyppo..', '..oppyyypo..', '..oppykypo..', '..opyykyyo..', '..opyyyyyo..', '..opyykyyo..', '..oppppppo..', '..oooooooo..', '..oooowooo..', '..oooooooo..'],
    loupe: ['..ooooo.....', '.ogggggo....', 'ogggggvgo...', 'oggggvggo...', 'ogvgvgggo...', 'oggvggggo...', '.ogggggo....', '..ooooohh...', '.......hh...', '........hh..', '.........hh.', '..........hh'],
    tele: ['..o.....o...', '...o...o....', '....o.o.....', 'oooooooooooo', 'oppppppppoyo', 'opwppppppoko', 'oppppppppoyo', 'oppppppppoko', 'oppppppppooo', 'oooooooooooo', '.oo......oo.', '............'],
    temple: ['............', '.....oo.....', '...oossoo...', '.oossssssoo.', 'oooooooooooo', 'ss.ss..ss.ss', 'ss.ss..ss.ss', 'ss.ss..ss.ss', 'ss.ss..ss.ss', 'ssssssssssss', 'oooooooooooo', '............'],
    parchemin: ['.aaaaaaaaaa.', 'aeeeeeeeeeea', '.eeeeeeeeee.', '.elllllllle.', '.eeeeeeeeee.', '.elllllleee.', '.eeeeeeeeee.', '.elllllllle.', '.eeeeeeerre.', '.eeeeeeerre.', 'aeeeeeeeeeea', '.aaaaaaaaaa.'],
    tables: ['..ss....ss..', '.ssss..ssss.', 'ssssssssssss', 'sllllsslllls', 'ssssssssssss', 'sllllsslllls', 'ssssssssssss', 'sllllsslllls', 'ssssssssssss', 'sllllsslllls', 'ssssssssssss', 'yyyyyyyyyyyy'],
    oeillet: ['...r.r.r....', '..rrrrrrr...', '.rrdrrrdrr..', '..rrrrrrr...', '...rrdrr....', '.....v......', '...v.v......', '....vv......', '.....v..v...', '.....vvv....', '.....v......', '.....v......'],
    globe: ['...oooooo...', '..obbvvbbo..', '.obvvvbbbbo.', 'obbvvbbbvvbo', 'obbbvbbvvvbo', 'obbbbbbvvbbo', 'obvvbbbbbbbo', 'obvvvbbbbvbo', '.obvvbbbvvo.', '..obbbbbbo..', '...oooooo...', '....yyyy....'],
    file: ['............', '.hh..ee..hh.', '.hh..ee..hh.', '.bb..rr..vv.', 'bbbbrrrrvvvv', '.bb..rr..vv.', '.bb..rr..vv.', '.k.k.kk.k.k.', '.k.k.k.kk.k.', '............', 'oooooooooooo', '............'],
    cocarde: ['....rrrr....', '..rrrrrrrr..', '.rrwwwwwwrr.', '.rwwwwwwwwr.', 'rrwwbbbbwwrr', 'rwwbbbbbbwwr', 'rwwbbbbbbwwr', 'rrwwbbbbwwrr', '.rwwwwwwwwr.', '.rrwwwwwwrr.', '..rrrrrrrr..', '....rrrr....']
  };
  PAL.f = '#5b3a1e';
  function drawIcon(canvas, name){
    const ic = ICONS[name] || ICONS.urne, c = canvas.getContext('2d');
    canvas.width = 12; canvas.height = 12;
    c.clearRect(0, 0, 12, 12);
    ic.forEach((row, y) => [...row].forEach((ch, x) => { if (PAL[ch]) { c.fillStyle = PAL[ch]; c.fillRect(x, y, 1, 1); } }));
  }

  /* ---------- Anecdotes (histoire de la démocratie en France) ---------- */
  const YEARS = {
    1789: 'Le 26 août 1789, l’Assemblée nationale adopte la Déclaration des droits de l’homme et du citoyen.',
    1792: 'En septembre 1792, la royauté est abolie et la Première République est proclamée. La même année, Rouget de Lisle compose « La Marseillaise ».',
    1848: 'En 1848, la France adopte le suffrage universel masculin et abolit définitivement l’esclavage.',
    1880: 'Le 14 juillet est la fête nationale française depuis une loi de 1880.',
    1881: 'La loi du 29 juillet 1881 garantit la liberté de la presse. Elle s’applique encore aujourd’hui.',
    1882: 'Avec les lois Jules Ferry de 1881 et 1882, l’école primaire publique devient gratuite, laïque et obligatoire.',
    1901: 'La loi du 1er juillet 1901 garantit la liberté d’association.',
    1905: 'La loi du 9 décembre 1905 sépare les Églises et l’État et garantit la liberté de conscience.',
    1944: 'Par l’ordonnance du 21 avril 1944, les femmes obtiennent le droit de vote. Elles votent pour la première fois en 1945.',
    1958: 'La Constitution du 4 octobre 1958 fonde la Ve République. Son article 2 inscrit la devise « Liberté, Égalité, Fraternité ».',
    1962: 'Depuis le référendum de 1962, le président de la République est élu au suffrage universel direct.',
    1974: 'En 1974, la majorité passe de 21 à 18 ans : on peut voter dès 18 ans.',
    1981: 'En 1981, la France abolit la peine de mort.'
  };
  const EXTRA = [
    'La cocarde tricolore apparaît en juillet 1789. Selon la tradition, le bleu et le rouge, couleurs de Paris, encadrent le blanc.',
    'Marianne, coiffée du bonnet phrygien, symbolise la République. Ce bonnet est traditionnellement associé à celui des esclaves affranchis dans la Rome antique : c’est un symbole de liberté.',
    'L’article 1er de la Constitution de 1958 affirme : « La France est une République indivisible, laïque, démocratique et sociale. »'
  ];
  const ALL = [...Object.entries(YEARS).map(([y, t]) => ({ y, t })), ...EXTRA.map(t => ({ y: '', t }))];
  const THEME_FACTS = {
    'Démocratie': [1792, 1848, 1944, 1962, 1974, 1958],
    'Laïcité': [1905, 1882, 'L’article 1er de la Constitution de 1958 affirme que la France est une République « laïque ».', 'La loi du 15 mars 2004 encadre le port de signes religieux ostensibles par les élèves des écoles, collèges et lycées publics.'],
    'Liberté d’expression': [1789, 1881, 'Sur les murs de Paris, on lit encore « Défense d’afficher – loi du 29 juillet 1881 » : la loi sur la liberté de la presse encadre aussi l’affichage.', 1901],
    'Désinformation et réseaux sociaux': ['En 1914-1918, on parlait déjà de « bourrage de crâne » pour dénoncer la propagande de guerre.', 'Depuis 2018, le mot recommandé en français pour « fake news » est « infox ».', 'Une loi du 22 décembre 2018 permet de saisir un juge pour faire cesser la diffusion massive de fausses informations pendant les campagnes électorales.', 'Depuis 2021, le service Viginum protège la France contre les ingérences numériques étrangères.']
  };
  const resolve = f => typeof f === 'number' ? { y: String(f), t: YEARS[f] } : { y: '', t: f };
  const counters = {};
  function themeFact(theme){
    const list = THEME_FACTS[theme] || Object.keys(YEARS).map(Number);
    counters[theme] = (counters[theme] || 0) % list.length;
    return resolve(list[counters[theme]++]);
  }
  let bag = [];
  function randomFact(){
    if (!bag.length) bag = ALL.slice().sort(() => Math.random() - 0.5);
    return bag.pop();
  }

  /* ---------- Bulle « Le saviez-vous ? » ---------- */
  const toast = document.getElementById('toast');
  let toastTimer = null;
  function fact(title, text){
    toast.querySelector('.toast-title').textContent = title;
    toast.querySelector('p').textContent = text;
    toast.hidden = false;
    toast.classList.remove('in'); void toast.offsetWidth; toast.classList.add('in');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 11000);
  }
  toast.querySelector('.toast-x').onclick = () => { toast.hidden = true; clearTimeout(toastTimer); };

  /* ---------- Feu d’artifice pixel ---------- */
  const fx = document.getElementById('fx'), fc = fx.getContext('2d');
  let parts = [], running = false;
  const COLS = ['#0055a4', '#ffffff', '#ef4135', '#f3d36b', '#3fd0ff'];
  function burst(x, y, n){
    const col = COLS[Math.floor(Math.random() * COLS.length)];
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, s = 1.5 + Math.random() * 4;
      parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 50 + Math.random() * 30, col: Math.random() < .25 ? '#ffffff' : col });
    }
  }
  function loop(){
    fc.clearRect(0, 0, fx.width, fx.height);
    parts.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += 0.06; p.vx *= 0.985; p.life--; fc.globalAlpha = Math.max(0, Math.min(1, p.life / 30)); fc.fillStyle = p.col; fc.fillRect(Math.round(p.x / 4) * 4, Math.round(p.y / 4) * 4, 4, 4); });
    fc.globalAlpha = 1;
    parts = parts.filter(p => p.life > 0);
    if (parts.length) requestAnimationFrame(loop); else { running = false; fc.clearRect(0, 0, fx.width, fx.height); }
  }
  function fireworks(count = 6, at){
    if (reduce) return;
    fx.width = innerWidth; fx.height = innerHeight;
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const x = at ? at.x : innerWidth * (0.15 + Math.random() * 0.7);
        const y = at ? at.y : innerHeight * (0.12 + Math.random() * 0.4);
        burst(x, y, at ? 26 : 46);
        if (!running) { running = true; requestAnimationFrame(loop); }
      }, i * (at ? 0 : 260));
    }
  }

  /* ---------- Easter egg : taper une grande date ---------- */
  let typed = '';
  document.addEventListener('keydown', e => {
    if (e.target.closest && e.target.closest('input,textarea')) return;
    if (!/^[0-9]$/.test(e.key)) { typed = ''; return; }
    typed = (typed + e.key).slice(-4);
    if (YEARS[typed]) {
      fact(`${typed} — date secrète trouvée !`, YEARS[typed]);
      fireworks(typed === '1789' || typed === '1880' ? 9 : 5);
      typed = '';
    }
  });

  /* ---------- Easter egg : le 14 juillet ---------- */
  const now = new Date();
  const isBastilleDay = now.getMonth() === 6 && now.getDate() === 14;
  function bastilleDay(){
    if (!isBastilleDay) return;
    setTimeout(() => { fireworks(10); fact('Bonne fête nationale !', YEARS[1880]); }, 800);
  }

  return { pixText, textWidth, drawIcon, fact, fireworks, themeFact, randomFact, bastilleDay, YEARS, reduce };
})();
