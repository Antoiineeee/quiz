/* =========================================================
   Fond de l’accueil : une rue haussmannienne vue de la chaussée,
   avec un café en terrasse, une mairie, une colonne Morris et la
   tour Eiffel au loin. Quelques éléments cachent des anecdotes.
   ========================================================= */
const PARIS = (() => {
  const cv = document.getElementById('paris');
  const ctx = cv.getContext('2d');
  const stat = document.createElement('canvas'), sctx = stat.getContext('2d');
  const H = 180, BW = 64;
  const Y = { roofTop: 18, shop: 117, walk: 142, curb: 160 };
  let W = 320, cafeX = 128, mairieX = null, morrisX = null, ex = 256, t = 0;
  let hotspots = [], walkers = [], seated = [], tables = [], pigeons = [], stars = [], flickerWin = null, sparkleUntil = 0;

  const R = c => (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
  function ell(c, cx, cy, rx, ry, col){
    c.fillStyle = col;
    for (let y = -ry; y <= ry; y++) {
      const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / (ry * ry))));
      c.fillRect(cx - w, cy + y, 2 * w + 1, 1);
    }
  }
  function rng(seed){
    return () => {
      seed = seed + 0x6D2B79F5 | 0;
      let v = Math.imul(seed ^ seed >>> 15, 1 | seed);
      v = v + Math.imul(v ^ v >>> 7, 61 | v) ^ v;
      return ((v ^ v >>> 14) >>> 0) / 4294967296;
    };
  }
  const pick = (rand, arr) => arr[Math.floor(rand() * arr.length)];

  const SKINS = ['#f1c7a5', '#e0ac85', '#c68863', '#9c6744', '#6f4a33'];
  const HAIRS = ['#2b1a10', '#5a3a1e', '#a86b32', '#e2c27a', '#1a1a1a', '#9e9e9e', '#7a2e1d'];
  const SHIRTS = ['#1f6bff', '#ef4135', '#f3d36b', '#22c55e', '#8b5cf6', '#ffffff', '#f97316', '#0ea5e9', '#ec4899', '#334155'];
  const PANTS = ['#1e293b', '#334155', '#1d4ed8', '#4b5563', '#3f2a1d', '#111827'];
  const TYPES = { '-2': 'mairie', '-1': 'boulangerie', 0: 'cafe', 1: 'librairie', 2: 'fleuriste', 3: 'tabac', '-3': 'porte' };

  /* ---------- Décor fixe (dessiné une fois par taille d’écran) ---------- */
  function window1(r, wx, wy, h, lit, light){
    r(wx - 1, wy - 1, 9, h + 2, light);
    r(wx, wy, 7, h, lit ? '#ffcf6b' : '#1d2650');
    if (lit) { r(wx, wy, 7, 1, '#f0a94a'); r(wx, wy + 1, 2, h - 1, '#f3b65a'); r(wx + 5, wy + 1, 2, h - 1, '#f3b65a'); }
    else r(wx + 1, wy + 1, 1, 3, '#3a4a8a');
    r(wx + 3, wy, 1, h, light); r(wx, wy + Math.floor(h / 3), 7, 1, light);
  }
  function rail(r, x0, y, w, dark){
    r(x0, y, w, 1, '#1a1a24');
    for (let xx = x0; xx < x0 + w; xx += 2) r(xx, y + 1, 1, 2, '#1a1a24');
    r(x0, y + 3, w, 1, '#1a1a24'); r(x0 - 1, y + 4, w + 2, 1, dark);
  }
  function shopfront(c, r, x, color, sign, signCol, lit){
    r(x + 2, Y.shop, BW - 4, 25, color);
    r(x + 2, Y.shop, BW - 4, 7, '#00000033');
    FX.pixText(c, sign, x + Math.floor((BW - FX.textWidth(sign)) / 2), Y.shop + 1, signCol);
    r(x + 5, 126, 22, 14, lit); r(x + 37, 126, 22, 14, lit);
    r(x + 29, 126, 6, 16, '#2a1c12'); r(x + 29, 126, 6, 1, '#c9a227'); r(x + 33, 134, 1, 1, '#f3d36b');
    r(x + 5, 140, 22, 1, '#00000055'); r(x + 37, 140, 22, 1, '#00000055');
  }
  function drawBuilding(c, x, rel, rand){
    const r = R(c);
    const tones = ['#eadfc4', '#e3d4b4', '#efe4cb', '#ddcca8'];
    const stone = tones[((rel % 4) + 4) % 4], dark = '#c4b08b', light = '#f6eedb';
    const type = TYPES[rel] || (Math.abs(rel) % 2 ? 'porte' : 'tabac');
    const cols = [5, 20, 36, 51];
    /* cheminées et toit mansardé en zinc */
    if (rel % 2 === 0) { r(x + 6, 10, 9, 9, '#a85b42'); r(x + 6, 10, 9, 1, '#c97b5e'); [7, 10, 13].forEach(d => r(x + d, 8, 2, 2, '#c97b5e')); }
    else { r(x + BW - 15, 12, 8, 7, '#a85b42'); r(x + BW - 14, 10, 2, 2, '#c97b5e'); r(x + BW - 11, 10, 2, 2, '#c97b5e'); }
    for (let y = Y.roofTop; y < 38; y++) { const ins = Math.floor((38 - y) / 4); r(x + ins, y, BW - 2 * ins, 1, y % 4 === 0 ? '#56658a' : '#5d6b8a'); }
    for (let xx = x + 3; xx < x + BW - 3; xx += 5) r(xx, 22, 1, 16, '#6e7ca0');
    r(x + 5, Y.roofTop - 1, BW - 10, 1, '#3f4a66');
    cols.forEach(cx => {
      const wx = x + cx;
      r(wx - 1, 25, 9, 13, light); r(wx - 2, 23, 11, 2, '#4b5878');
      const lit = rand() < 0.3;
      r(wx, 27, 7, 9, lit ? '#ffcf6b' : '#1d2650'); r(wx + 3, 27, 1, 9, light);
    });
    /* façade en pierre de taille */
    r(x, 38, BW, Y.walk - 38, stone); r(x, 38, 1, Y.walk - 38, dark);
    r(x - 1, 37, BW + 2, 3, light); r(x - 1, 40, BW + 2, 1, dark);
    [56, 71, 86].forEach(y => r(x, y, BW, 1, dark));
    for (let y = 105; y < Y.shop; y += 3) r(x, y, BW, 1, '#d6c6a2');
    const rows = [{ y: 43, h: 10 }, { y: 59, h: 10, ind: true }, { y: 74, h: 10, ind: true }, { y: 88, h: 13, ped: true }];
    rows.forEach((row, ri) => cols.forEach((cx, ci) => {
      const wx = x + cx, lit = rand() < 0.35;
      if (row.ped) { r(wx - 1, row.y - 4, 9, 2, light); r(wx + 3, row.y - 4, 1, 2, dark); }
      window1(r, wx, row.y, row.h, lit, light);
      if (row.ind && type !== 'mairie') rail(r, wx - 1, row.y + row.h - 2, 9, dark);
      if (ri >= 2 && rand() < 0.3 && type !== 'mairie') { r(wx, row.y + row.h - 3, 7, 1, '#2e8a3a'); r(wx + 1, row.y + row.h - 4, 1, 1, '#e74c3c'); r(wx + 4, row.y + row.h - 4, 1, 1, '#f1c40f'); }
      if (!flickerWin && rel === 1 && ri === 1 && ci === 2) flickerWin = { x: wx, y: row.y, h: row.h, light };
    }));
    if (type !== 'mairie') { rail(r, x, 53, BW, dark); }
    rail(r, x, 101, BW, dark);
    /* entresol */
    if (type === 'mairie') {
      FX.pixText(c, 'MAIRIE', x + Math.floor((BW - FX.textWidth('MAIRIE')) / 2), 108, '#7a5b1f');
      window1(r, x + 5, 107, 7, rand() < 0.5, light); window1(r, x + 51, 107, 7, rand() < 0.5, light);
    } else cols.forEach(cx => window1(r, x + cx, 107, 7, rand() < 0.3, light));
    /* rez-de-chaussée */
    if (type === 'cafe') {
      shopfront(c, r, x, '#6b1a1f', 'LE PROCOPE', '#f3d36b', '#f2b866');
      [8, 14, 20, 40, 46, 52].forEach((dx, i) => { r(x + dx, 132, 2, 2, SKINS[i % 5]); r(x + dx - 1, 134, 4, 4, SHIRTS[(i * 3) % 10]); });
      for (let yy = 0; yy < 9; yy++) {
        const x0 = x - 6 - Math.floor(yy / 2), w = BW + 12 + 2 * Math.floor(yy / 2);
        r(x0, 124 + yy, w, 1, yy % 3 === 2 ? '#8f1820' : '#b3202a');
      }
      for (let xx = x - 10; xx < x + BW + 10; xx += 4) r(xx, 133, 2, 1, '#b3202a');
      FX.pixText(c, 'CAFE', x + Math.floor((BW - FX.textWidth('CAFE')) / 2), 126, '#ffffff');
    } else if (type === 'boulangerie') {
      shopfront(c, r, x, '#1f4f7a', 'BOULANGERIE', '#f3d36b', '#f2c27a');
      for (let i = 0; i < 6; i++) r(x + 7 + i * 3, 128, 1, 10, '#b9762f');
      for (let i = 0; i < 4; i++) { r(x + 39 + i * 5, 136, 3, 2, '#d99a45'); r(x + 40 + i * 5, 130, 3, 2, '#e8b06a'); }
    } else if (type === 'librairie') {
      shopfront(c, r, x, '#1f5c44', 'LIBRAIRIE', '#f6eedb', '#efd9a8');
      for (let i = 0; i < 9; i++) { r(x + 6 + i * 2, 129, 2, 9, SHIRTS[i % 10]); r(x + 38 + i * 2, 131, 2, 7, SHIRTS[(i + 4) % 10]); }
    } else if (type === 'fleuriste') {
      shopfront(c, r, x, '#6b2a4a', 'FLEURS', '#ffffff', '#cfe8c2');
      for (let i = 0; i < 7; i++) {
        const bx = x + 5 + i * 8;
        r(bx, 137, 5, 5, '#4a5568'); r(bx, 134, 5, 3, '#2e8a3a');
        r(bx + 1, 133, 1, 1, pick(rand, ['#e74c3c', '#f1c40f', '#ec4899', '#ffffff', '#8b5cf6'])); r(bx + 3, 134, 1, 1, pick(rand, ['#e74c3c', '#f1c40f', '#ec4899']));
      }
    } else if (type === 'tabac') {
      shopfront(c, r, x, '#7a1d22', 'TABAC PRESSE', '#ffffff', '#e9d6b0');
      for (let i = 0; i < 4; i++) { r(x + 7 + i * 5, 129, 4, 6, '#f8f8f8'); r(x + 7 + i * 5, 130, 4, 1, '#334155'); }
      r(x + BW - 7, 109, 5, 7, '#c0392b'); r(x + BW - 6, 108, 3, 1, '#c0392b'); r(x + BW - 6, 116, 3, 1, '#c0392b');
    } else if (type === 'mairie') {
      for (let y = Y.shop; y < Y.walk; y += 3) r(x, y, BW, 1, '#d1bf98');
      ell(c, x + 32, 124, 9, 7, '#c4b08b'); r(x + 23, 124, 19, 18, '#c4b08b');
      ell(c, x + 32, 125, 7, 6, '#1d2650'); r(x + 25, 125, 15, 17, '#1d2650');
      r(x + 32, 125, 1, 17, '#0f1530'); r(x + 30, 133, 1, 1, '#f3d36b'); r(x + 34, 133, 1, 1, '#f3d36b');
      FX.pixText(c, 'RF', x + 29, 112, '#7a5b1f');
      [[6, 120], [47, 120]].forEach(([dx, wy]) => { ell(c, x + dx + 5, wy, 5, 3, light); window1(r, x + dx + 2, wy, 18, rand() < 0.5, light); });
      r(x + 20, 140, 25, 2, '#bfae8c');
    } else {
      for (let y = Y.shop; y < Y.walk; y += 3) r(x, y, BW, 1, '#d1bf98');
      ell(c, x + 32, 123, 10, 6, '#c4b08b'); r(x + 22, 123, 21, 19, '#c4b08b');
      ell(c, x + 32, 124, 8, 5, '#1f4a3a'); r(x + 24, 124, 17, 18, '#1f4a3a');
      r(x + 32, 124, 1, 18, '#163528'); r(x + 26, 130, 4, 6, '#2a5d4a'); r(x + 35, 130, 4, 6, '#2a5d4a'); r(x + 31, 134, 1, 1, '#f3d36b');
      [6, 48].forEach(dx => window1(r, x + dx, 122, 14, rand() < 0.4, light));
    }
  }
  function drawEiffel(r){
    const hwAt = y => Math.round(0.5 + Math.pow((y - 2) / 38, 1.6) * 15);
    for (let y = 2; y < 40; y++) {
      const hw = hwAt(y);
      for (let xx = -hw; xx <= hw; xx++) {
        const edge = Math.abs(xx) === hw;
        if (edge || (xx + y) % 3 === 0) r(ex + xx, y, 1, 1, edge ? '#f0c36d' : '#b07a35');
      }
    }
    r(ex - hwAt(10) - 1, 10, 2 * hwAt(10) + 3, 1, '#f7d58a');
    r(ex - hwAt(20) - 1, 20, 2 * hwAt(20) + 3, 2, '#f7d58a');
    r(ex, 0, 1, 2, '#f0c36d');
  }
  function drawTree(r, c, bx){
    r(bx - 2, 112, 4, 38, '#7a6a55'); r(bx - 1, 118, 1, 3, '#a39377'); r(bx, 130, 1, 4, '#a39377'); r(bx - 1, 141, 1, 2, '#a39377');
    r(bx - 6, 149, 12, 2, '#2b2b33');
    ell(c, bx, 99, 15, 11, '#24603a'); ell(c, bx - 7, 104, 8, 6, '#2b7040'); ell(c, bx + 8, 103, 8, 6, '#1f5633');
    ell(c, bx - 3, 94, 6, 4, '#357f49'); ell(c, bx + 5, 96, 4, 3, '#3f8f53');
  }
  function drawLamp(r, c, bx){
    c.globalAlpha = 0.16; ell(c, bx + 1, 110, 14, 12, '#ffd27a'); ell(c, bx + 1, 152, 12, 3, '#ffd27a'); c.globalAlpha = 1;
    r(bx, 112, 2, 38, '#1f3a30'); r(bx - 2, 146, 6, 4, '#1f3a30');
    r(bx - 2, 104, 6, 8, '#1f3a30'); r(bx - 1, 105, 4, 6, '#ffe08a'); r(bx - 3, 103, 8, 1, '#1f3a30'); r(bx, 101, 2, 2, '#1f3a30');
  }
  function drawMorris(r, c, bx){
    const x0 = bx - 7;
    ell(c, bx, 119, 8, 4, '#1f4a3a'); r(bx, 112, 1, 4, '#1f4a3a'); ell(c, bx, 116, 1, 1, '#1f4a3a');
    r(x0 - 1, 121, 16, 2, '#2e6b52'); r(x0, 123, 14, 26, '#1f4a3a');
    r(x0 + 1, 125, 12, 7, '#0055a4'); FX.pixText(c, 'RF', x0 + 4, 126, '#ffffff');
    r(x0 + 1, 133, 12, 7, '#f3d36b'); FX.pixText(c, '89', x0 + 4, 134, '#ef4135');
    r(x0 + 1, 141, 12, 6, '#f8f8f8'); r(x0 + 3, 143, 8, 1, '#94a3b8'); r(x0 + 3, 145, 6, 1, '#94a3b8');
    r(x0 - 1, 149, 16, 2, '#1f4a3a');
  }
  function drawStatic(){
    stat.width = W; stat.height = H;
    const c = sctx, r = R(c), rand = rng(1789);
    const sky = ['#0b1240', '#121a52', '#1a2466', '#24307a', '#33358a', '#463b97', '#5b3f9e', '#77449f', '#94509c', '#b0608f', '#c97488', '#de8a7d'];
    for (let y = 0; y < 48; y++) r(0, y, W, 1, sky[Math.min(sky.length - 1, Math.floor(y / 4))]);
    const mx = Math.round(W * 0.13);
    ell(c, mx, 9, 4, 4, '#fff3c4'); ell(c, mx + 2, 8, 3, 3, '#1a2466');
    drawEiffel(r);
    flickerWin = null;
    const k = Math.ceil(cafeX / BW) + 1;
    for (let i = -k; cafeX + i * BW < W; i++) drawBuilding(c, cafeX + i * BW, i, rand);
    /* trottoir et chaussée */
    r(0, Y.walk, W, 18, '#8f8a9c');
    for (let xx = 0; xx < W; xx += 12) r(xx, Y.walk, 1, 18, '#7f7a8c');
    r(0, 151, W, 1, '#7f7a8c');
    r(0, Y.curb, W, 2, '#c9c3cf'); r(0, 162, W, 1, '#1d1f29'); r(0, 163, W, 17, '#2b2d3a');
    for (let y = 164; y < H; y += 3) for (let xx = (y % 2) * 2; xx < W; xx += 4) r(xx, y, 3, 2, '#30323f');
    for (let xx = 0; xx < W; xx += 20) r(xx, 171, 10, 1, '#d9d9e0');
    /* arbres, réverbères et colonne Morris aux limites des immeubles */
    for (let b = -k; cafeX + b * BW < W + BW; b++) {
      const bx = cafeX + b * BW;
      if (b === 0 || b === 1) continue;
      if (b === -1) { morrisX = bx; drawMorris(r, c, bx); }
      else if (b % 2 === 0) drawTree(r, c, bx);
      else drawLamp(r, c, bx);
    }
  }

  /* ---------- Personnages ---------- */
  function person(r, x, y, o, frame){
    const shoe = '#1a1a1a';
    if (frame) { r(x + 1, y - 4, 1, 4, o.pants); r(x + 3, y - 4, 1, 4, o.pants); r(x + 1, y - 1, 1, 1, shoe); r(x + 3, y - 1, 1, 1, shoe); }
    else { r(x + 1, y - 4, 3, 1, o.pants); r(x, y - 3, 1, 3, o.pants); r(x + 4, y - 3, 1, 3, o.pants); r(x, y - 1, 1, 1, shoe); r(x + 4, y - 1, 1, 1, shoe); }
    r(x, y - 10, 5, 6, o.shirt);
    if (o.apron) r(x + 1, y - 7, 3, 6, '#f4f4f4');
    if (o.vest) { r(x, y - 10, 1, 4, '#1a1a1a'); r(x + 4, y - 10, 1, 4, '#1a1a1a'); }
    r(x - 1, y - 9, 1, 4, o.shirt); r(x + 5, y - 9, 1, 4, o.shirt);
    r(x - 1, y - 5, 1, 1, o.skin); r(x + 5, y - 5, 1, 1, o.skin);
    r(x + 1, y - 13, 3, 3, o.skin); r(x + 1, y - 14, 3, 1, o.hair);
    r(o.dir > 0 ? x + 1 : x + 3, y - 13, 1, o.long ? 4 : 2, o.hair);
    if (o.beret) { r(x, y - 15, 5, 1, '#1a1a24'); r(x + 1, y - 16, 3, 1, '#1a1a24'); r(x + 2, y - 17, 1, 1, '#1a1a24'); }
    if (o.carry === 'baguette') r(o.dir > 0 ? x + 5 : x - 1, y - 13, 1, 8, '#d9a35b');
    if (o.carry === 'sac') r(o.dir > 0 ? x - 3 : x + 6, y - 8, 2, 3, o.bag);
    if (o.carry === 'chien') {
      const dx = x + o.dir * 8;
      r(dx, y - 4, 5, 2, '#7a4a26'); r(o.dir > 0 ? dx + 4 : dx - 1, y - 6, 2, 2, '#7a4a26'); r(o.dir > 0 ? dx - 1 : dx + 5, y - 5, 1, 1, '#7a4a26');
      r(dx + (frame ? 0 : 1), y - 2, 1, 2, '#5a3418'); r(dx + (frame ? 4 : 3), y - 2, 1, 2, '#5a3418');
    }
    if (o.tray) { r(x + 4, y - 16, 6, 1, '#c0c0c0'); r(x + 5, y - 18, 1, 2, '#f3c46b'); r(x + 8, y - 18, 1, 2, '#ffffff'); r(x + 5, y - 15, 1, 6, o.shirt); }
  }
  function seatedPerson(r, p){
    const s = p.side, x = p.x;
    const talk = (t + p.phase) % 26 < 5 ? 1 : 0;
    const lift = (t + p.phase * 3) % 90 < 14;
    r(s < 0 ? x - 2 : x + 5, 141, 1, 11, '#a0522d'); r(s < 0 ? x - 2 : x + 5, 143, 1, 1, '#c98a4b'); r(s < 0 ? x - 2 : x + 5, 146, 1, 1, '#c98a4b');
    r(x, 141, 4, 6, p.shirt);
    r(x, 147, 4, 1, p.pants); r(s < 0 ? x + 3 : x, 148, 1, 5, p.pants); r(s < 0 ? x + 3 : x - 1, 153, 2, 1, '#1a1a1a');
    r(x, 137 + talk, 3, 3, p.skin); r(x, 136 + talk, 3, 1, p.hair); r(s < 0 ? x : x + 2, 137 + talk, 1, p.long ? 4 : 2, p.hair);
    if (lift) { r(s < 0 ? x + 3 : x - 1, 139, 1, 3, p.shirt); r(s < 0 ? x + 3 : x - 1, 138, 1, 1, '#ffffff'); }
    else r(s < 0 ? x + 4 : x - 2, 144, 2, 1, p.shirt);
  }

  /* ---------- Mise en page selon la taille de l’écran ---------- */
  function layout(){
    W = Math.max(150, Math.min(420, Math.round(H * innerWidth / Math.max(1, innerHeight))));
    cv.width = W; cv.height = H;
    cafeX = Math.floor(W / 2 - BW / 2);
    ex = Math.round(W * 0.82);
    mairieX = cafeX - 2 * BW; morrisX = null;
    drawStatic();
    const rand = rng(1848);
    const mk = () => ({ skin: pick(rand, SKINS), hair: pick(rand, HAIRS), shirt: pick(rand, SHIRTS), pants: pick(rand, PANTS), long: rand() < 0.4 });
    tables = []; seated = [];
    for (let j = 0; j < 5; j++) {
      const tx = cafeX - 2 + j * 17;
      tables.push(tx);
      if (rand() < 0.85) seated.push({ ...mk(), x: tx - 8, side: -1, phase: Math.floor(rand() * 90) });
      if (rand() < 0.65) seated.push({ ...mk(), x: tx + 5, side: 1, phase: Math.floor(rand() * 90) });
    }
    const carries = ['baguette', 'chien', 'sac', null, null, 'baguette'];
    walkers = [];
    const n = Math.round(W / 45) + 3;
    for (let i = 0; i < n; i++) {
      const dir = rand() < 0.5 ? -1 : 1;
      walkers.push({ ...mk(), x: rand() * W, dir, speed: 0.25 + rand() * 0.35, lane: i % 2 ? 157 : 160, carry: carries[i % carries.length], beret: rand() < 0.2, bag: pick(rand, SHIRTS) });
    }
    walkers.sort((a, b) => a.lane - b.lane);
    pigeons = [0, 1, 2].map(i => ({ x: cafeX + BW + 14 + i * 7, phase: i * 9 }));
    stars = Array.from({ length: Math.round(W / 12) }, () => ({ x: Math.floor(rand() * W), y: Math.floor(rand() * 14), p: Math.floor(rand() * 40) }));
    hotspots = [
      { id: 'procope', x: cafeX - 6, y: 117, w: BW + 12, h: 17 },
      { id: 'eiffel', x: ex - 10, y: 0, w: 21, h: 36 },
      { id: 'mairie', x: mairieX, y: 40, w: BW, h: 102 },
      { id: 'morris', x: (morrisX ?? -99) - 8, y: 110, w: 16, h: 42 }
    ];
    frame();
  }

  /* ---------- Image animée ---------- */
  function frame(){
    const r = R(ctx);
    ctx.drawImage(stat, 0, 0);
    stars.forEach(s => { if ((t + s.p) % 40 < 32) r(s.x, s.y, 1, 1, '#ffffff'); });
    r(ex, 0, 1, 1, t % 8 < 4 ? '#ffffff' : '#ffd27a');
    if (t % 400 < 50 || t < sparkleUntil) {
      for (let i = 0; i < 14; i++) {
        const y = 2 + ((i * 7 + t * 3) % 30), hw = Math.round(0.5 + Math.pow((y - 2) / 38, 1.6) * 15);
        r(ex - hw + ((i * 5 + t) % (2 * hw + 1)), y, 1, 1, '#ffffff');
      }
    }
    if (flickerWin && (t % 220) > 120) r(flickerWin.x, flickerWin.y, 7, flickerWin.h, '#ffcf6b');
    /* drapeaux de la mairie */
    if (mairieX !== null && mairieX > -BW) {
      [[mairieX + 20, -1], [mairieX + 43, 1]].forEach(([fx, s]) => {
        r(fx, 92, 1, 12, '#a67c1f');
        for (let yy = 0; yy < 8; yy++) {
          const o = Math.round(Math.sin(yy / 2 + t / 4) * 0.8);
          ['#0055a4', '#ffffff', '#ef4135'].forEach((col, k2) => r(s < 0 ? fx - 2 - k2 * 2 + o : fx + 1 + k2 * 2 + o, 93 + yy, 2, 1, col));
        }
      });
    }
    /* terrasse du café */
    seated.forEach(p => seatedPerson(r, p));
    tables.forEach(tx => {
      r(tx - 4, 146, 9, 1, '#e2dccb'); r(tx - 4, 147, 9, 1, '#b08d3c');
      r(tx, 148, 1, 6, '#2b2b2b'); r(tx - 2, 154, 5, 1, '#2b2b2b');
      r(tx - 2, 145, 2, 1, '#ffffff'); r(tx + 2, 144, 1, 2, '#f3c46b');
    });
    const span = BW + 10, pos = (t * 0.45) % (2 * span), wdir = pos < span ? 1 : -1;
    const wx = cafeX - 6 + (pos < span ? pos : 2 * span - pos);
    person(r, Math.round(wx), 156, { skin: '#e0ac85', hair: '#1a1a1a', shirt: '#ffffff', pants: '#111827', dir: wdir, vest: true, apron: true, tray: true }, Math.floor(wx / 3) % 2);
    /* pigeons */
    pigeons.forEach(p => {
      const peck = (t + p.phase) % 20 < 6;
      r(p.x, 155, 4, 2, '#7d8597'); r(p.x - 1, 155, 1, 1, '#5d6577');
      r(p.x + 4, peck ? 156 : 154, 2, 2, '#9aa3b5'); r(p.x + 3, 155, 1, 1, '#4f8f6a'); r(p.x + 1, 157, 1, 1, '#e08a6b');
    });
    /* passants */
    walkers.forEach(w => {
      if (!FX.reduce) { w.x += w.dir * w.speed; if (w.x > W + 12) w.x = -12; if (w.x < -12) w.x = W + 12; }
      person(r, Math.round(w.x), w.lane, w, Math.floor(Math.abs(w.x) / 3) % 2);
    });
    /* vélo et 2 CV */
    const bx = Math.round(((t * 1.1) % (W + 260)) - 30);
    if (bx < W + 20) {
      r(bx - 2, 169, 1, 3, '#111'); r(bx + 2, 169, 1, 3, '#111'); r(bx - 1, 168, 3, 1, '#111'); r(bx - 1, 172, 3, 1, '#111');
      r(bx + 7, 169, 1, 3, '#111'); r(bx + 11, 169, 1, 3, '#111'); r(bx + 8, 168, 3, 1, '#111'); r(bx + 8, 172, 3, 1, '#111');
      r(bx, 167, 9, 1, '#1f6bff'); r(bx + 4, 164, 1, 3, '#1f6bff');
      r(bx + 3, 159, 4, 5, '#22c55e'); r(bx + 4, 156, 3, 3, '#e0ac85'); r(bx + 4, 155, 3, 1, '#f3d36b');
      r(bx + 7, 160, 2, 1, '#22c55e'); r(bx + (t % 6 < 3 ? 3 : 5), 164, 1, 4, '#1e293b');
    }
    const cx = Math.round(W + 40 - ((t * 1.35 + 180) % (W + 420)));
    if (cx > -30 && cx < W + 30) {
      r(cx + 5, 165, 12, 1, '#e8c547'); r(cx + 3, 166, 16, 3, '#e8c547'); r(cx + 1, 169, 21, 6, '#e8c547');
      r(cx + 5, 166, 5, 3, '#9fd8ff'); r(cx + 11, 166, 5, 3, '#9fd8ff'); r(cx + 1, 172, 21, 1, '#c9a227');
      r(cx, 170, 2, 2, '#fff3c4'); r(cx + 3, 175, 4, 3, '#111'); r(cx + 15, 175, 4, 3, '#111');
    }
  }

  /* ---------- Éléments cliquables ---------- */
  const SECRETS = {
    procope: ['Le café Procope', 'Ouvert à Paris en 1686, le Procope est l’un des plus anciens cafés de la ville. Les philosophes des Lumières puis des révolutionnaires y débattaient : les cafés ont été des lieux essentiels du débat public.'],
    eiffel: ['La tour Eiffel', 'Elle a été inaugurée en 1889 pour l’Exposition universelle, organisée l’année du centenaire de la Révolution française.'],
    mairie: ['La mairie', 'Le sigle « RF » signifie République française. La devise « Liberté, Égalité, Fraternité » orne le fronton de nombreuses mairies depuis la IIIe République, et figure à l’article 2 de la Constitution de 1958.'],
    morris: ['La colonne Morris', 'Sur les murs de Paris, on lit encore « Défense d’afficher – loi du 29 juillet 1881 ». Cette loi sur la liberté de la presse encadre aussi l’affichage : s’exprimer publiquement est libre, dans le cadre de la loi.']
  };
  function hit(e){
    const b = cv.getBoundingClientRect();
    const s = Math.max(b.width / W, b.height / H);
    const lx = (e.clientX - b.left - (b.width - W * s) / 2) / s, ly = (e.clientY - b.top - (b.height - H * s) / 2) / s;
    return hotspots.find(h => lx >= h.x && lx < h.x + h.w && ly >= h.y && ly < h.y + h.h);
  }
  cv.addEventListener('mousemove', e => { cv.style.cursor = hit(e) ? 'pointer' : 'default'; });
  cv.addEventListener('click', e => {
    const h = hit(e);
    if (!h) return;
    if (h.id === 'eiffel') sparkleUntil = t + 60;
    FX.fact(...SECRETS[h.id]);
    FX.fireworks(1, { x: e.clientX, y: e.clientY });
  });

  addEventListener('resize', () => { clearTimeout(layout.t); layout.t = setTimeout(layout, 150); });
  layout();
  setInterval(() => {
    if (!document.body.classList.contains('home-mode')) return;
    if (!FX.reduce) t++;
    frame();
  }, 90);
  return { layout };
})();
