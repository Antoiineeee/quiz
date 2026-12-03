/* ---------- Situations réelles : mission président ---------- */

/* Palette de la scène */
const SP = {
  wall: '#efe4c6', wallDot: '#e6d8b4', wainscot: '#e4d4ad', ceiling: '#f8f1dc',
  gold: '#d4a838', goldDark: '#a67c1f', goldLight: '#f3d36b',
  frame: '#f7f2e2', frameShade: '#d9cfb4',
  woodDark: '#3b200d', wood: '#6b3d1c', woodLight: '#8a5428', shelfBack: '#2a170a',
  curtain: '#1f3f8f', curtainDark: '#142c66', curtainLight: '#3a62c4',
  grass: '#46a84f', grassLight: '#55b95d', tree: '#2e8a3a', treeDark: '#1d5a27', treeLight: '#5cc163', trunk: '#5b3a1e', path: '#dccca3',
  blue: '#0055a4', blueD: '#003f7d', white: '#ffffff', whiteD: '#d9dde6', red: '#ef4135', redD: '#bf2e26',
  skin: '#e8b48e', skinShade: '#cf9672', hair: '#4a2c17', hairLight: '#6e4426', brow: '#3a2210', eye: '#24160c', mouth: '#7a2e2e',
  suit: '#1d2647', suitDark: '#121834', suitLight: '#2f3c70', shirt: '#f4f4f4', tie: '#1f5fbf', tieLight: '#4a86e0',
  chair: '#8c1c24', chairDark: '#5e1118', chairLight: '#b3313a',
  leather: '#245c3c', paper: '#f7f3e8', brass: '#c99a2e', carpet: '#7a1c22', carpetGold: '#c9962b'
};
const BOOKS = ['#7b1e2b', '#1f3f8f', '#2e6b3f', '#b8860b', '#5b2a86', '#a0522d', '#1d6f74', '#8c1c24', '#e9e2cf'];

function painter(ctx){
  return {
    r(x, y, w, h, c){ ctx.fillStyle = c; ctx.fillRect(x, y, w, h); },
    ell(cx, cy, rx, ry, c){
      ctx.fillStyle = c;
      for (let y = -ry; y <= ry; y++) {
        const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / (ry * ry))));
        ctx.fillRect(cx - w, cy + y, 2 * w + 1, 1);
      }
    }
  };
}
function goldFrame(r, x, y, w, h){
  r(x, y, w, 1, SP.gold); r(x, y, 1, h, SP.gold);
  r(x, y + h - 1, w, 1, SP.goldDark); r(x + w - 1, y, 1, h, SP.goldDark);
  r(x + 3, y + 3, w - 6, 1, SP.goldLight); r(x + 3, y + 3, 1, h - 6, SP.goldLight);
  r(x + 3, y + h - 4, w - 6, 1, SP.goldDark); r(x + w - 4, y + 3, 1, h - 6, SP.goldDark);
  [[x + 1, y + 1], [x + w - 3, y + 1], [x + 1, y + h - 3], [x + w - 3, y + h - 3]].forEach(([a, b]) => r(a, b, 2, 2, SP.goldLight));
}

function drawWindow(ctx, p, x, y, t, k){
  const { r, ell } = p, w = 40, h = 84;
  r(x - 4, y - 4, w + 8, h + 8, SP.frame);
  r(x - 4, y - 4, w + 8, 1, SP.gold); r(x - 4, y + h + 3, w + 8, 1, SP.goldDark);
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  for (let yy = 0; yy < 46; yy++) r(x, y + yy, w, 1, yy < 12 ? '#6fb9ee' : yy < 26 ? '#8ccbf5' : '#b5e0fb');
  const cl = ((Math.floor(t / 5) + k * 23) % (w + 24)) - 12;
  r(x + cl, y + 9, 11, 3, '#ffffff'); r(x + cl + 2, y + 7, 6, 2, '#ffffff'); r(x + cl + 1, y + 12, 9, 1, '#dbeffd');
  for (let i = 0; i < 6; i++) ell(x + 3 + i * 8, y + 41, 6, 5, i % 2 ? SP.treeDark : '#24692f');
  for (let yy = 44; yy < h; yy++) r(x, y + yy, w, 1, Math.floor((yy - 44) / 4) % 2 ? SP.grass : SP.grassLight);
  for (let yy = 0; yy < h - 44; yy++) { const hw = 2 + Math.floor(yy * 0.28); r(x + 20 - hw, y + 44 + yy, hw * 2, 1, SP.path); }
  const tx = x + (k ? 31 : 9), sway = Math.round(Math.sin(t / 7 + k * 2));
  r(tx - 1, y + 38, 3, 10, SP.trunk);
  ell(tx + sway, y + 30, 8, 10, SP.tree); ell(tx - 2 + sway, y + 26, 4, 4, SP.treeLight);
  ell(tx + 3 + sway, y + 34, 3, 2, SP.treeDark);
  [[4, '#e74c3c'], [10, '#f1c40f'], [27, '#e74c3c'], [33, '#ffffff']].forEach(([dx, c]) => r(x + dx, y + h - 7, 3, 2, c));
  ctx.restore();
  r(x + 19, y, 2, h, SP.frame); r(x, y + 28, w, 2, SP.frame); r(x, y + 56, w, 2, SP.frame);
  r(x + 19, y, 1, h, SP.frameShade);
  ctx.globalAlpha = 0.35;
  for (let i = 0; i < 8; i++) { r(x + 4 + i, y + 18 - i, 1, 1, '#ffffff'); r(x + 25 + i, y + 50 - i, 1, 1, '#ffffff'); }
  ctx.globalAlpha = 1;
  r(x - 6, y + h + 3, w + 12, 3, SP.frameShade);
}

function drawCurtain(r, cx){
  for (let yy = 14; yy < 104; yy++) {
    const d = Math.abs(yy - 66), pinch = d < 12 ? Math.round((12 - d) / 4) : 0;
    for (let xx = pinch; xx < 9 - pinch; xx++) {
      r(cx + xx, yy, 1, 1, [SP.curtainDark, SP.curtain, SP.curtainLight, SP.curtain][(xx + (yy > 66 ? 1 : 0)) % 4]);
    }
  }
  r(cx, 65, 9, 2, SP.gold); r(cx + 3, 67, 2, 3, SP.goldDark);
}
function drawValance(r, x){
  r(x - 15, 11, 70, 5, SP.curtainDark); r(x - 15, 11, 70, 1, SP.curtainLight);
  for (let xx = x - 15; xx < x + 55; xx += 2) r(xx, 16, 1, 2, SP.gold);
}

function drawShelf(p, x, seed){
  const { r, ell } = p;
  r(x - 1, 12, 42, 3, SP.gold); r(x, 15, 40, 90, SP.woodDark); r(x + 2, 17, 36, 86, SP.shelfBack);
  [17, 38, 59, 80].forEach((ly, li) => {
    const floor = ly + 20;
    r(x + 2, floor, 36, 2, SP.wood); r(x + 2, floor, 36, 1, SP.woodLight);
    let bx = x + 3, n = 0;
    const stop = (seed === 1 && li === 1) || (seed === 0 && li === 2) ? x + 25 : x + 37;
    while (bx < stop) {
      const hgt = 12 + ((seed * 7 + li * 13 + n * 5) % 6), wid = 2 + ((seed + n + li) % 2);
      if (bx + wid > stop) break;
      const col = BOOKS[(seed * 3 + li * 5 + n * 7) % BOOKS.length];
      r(bx, floor - hgt, wid, hgt, col);
      r(bx, floor - hgt + 2, wid, 1, SP.goldLight);
      r(bx, floor - 4, wid, 1, SP.goldDark);
      bx += wid + (n % 6 === 5 ? 2 : 0); n++;
    }
    if (seed === 1 && li === 1) {
      ell(x + 31, floor - 9, 5, 5, '#2e86de');
      r(x + 29, floor - 12, 3, 2, '#3fa34d'); r(x + 32, floor - 8, 3, 3, '#3fa34d'); r(x + 28, floor - 7, 2, 2, '#3fa34d');
      r(x + 30, floor - 3, 3, 3, SP.gold); r(x + 27, floor - 1, 9, 1, SP.goldDark);
    }
    if (seed === 0 && li === 2) {
      ell(x + 31, floor - 13, 2, 3, '#f2efe6');
      r(x + 28, floor - 10, 7, 4, '#eae6dc'); r(x + 29, floor - 6, 5, 6, '#cfc8b6');
    }
  });
}

function drawFlag(r, poleX, side, t){
  r(poleX, 24, 2, 92, SP.goldDark); r(poleX, 24, 1, 92, SP.gold);
  r(poleX - 1, 22, 4, 2, SP.gold); r(poleX, 18, 2, 4, SP.goldLight); r(poleX, 17, 1, 1, SP.goldLight);
  const cols = [[SP.blue, SP.blueD], [SP.white, SP.whiteD], [SP.red, SP.redD]];
  for (let yy = 0; yy < 48; yy++) {
    const ox = Math.round(Math.sin(yy / 5 + t / 6) * (yy / 30));
    const width = yy < 44 ? 15 : 15 - (yy - 43) * 4;
    for (let d = 0; d < width; d++) {
      const [c, cd] = cols[Math.min(2, Math.floor(d / 5))];
      const fold = (d + Math.floor(yy / 6)) % 5 === 4;
      const x = side < 0 ? poleX - 1 - d - ox : poleX + 2 + d + ox;
      r(x, 26 + yy, 1, 1, fold ? cd : c);
    }
  }
}

function drawPresident(p, expr, t){
  const { r, ell } = p;
  const blink = (t % 46) >= 44;
  /* corps */
  for (let y = 86; y < 115; y++) {
    const hw = y < 93 ? 16 + (y - 86) * 1.6 : 27;
    r(Math.round(160 - hw), y, Math.round(hw * 2), 1, SP.suit);
  }
  r(134, 96, 1, 19, SP.suitDark); r(185, 96, 1, 19, SP.suitDark);
  for (let y = 86; y < 106; y++) {
    const hw = Math.max(0, 6 - Math.floor((y - 86) / 3));
    if (hw) r(160 - hw, y, hw * 2, 1, SP.shirt);
    r(160 - hw - 2, y, 2, 1, SP.suitLight); r(160 + hw, y, 2, 1, SP.suitLight);
  }
  r(158, 86, 4, 3, '#174a96');
  r(159, 89, 2, 7, SP.tie); r(158, 96, 4, 8, SP.tie); r(159, 104, 2, 1, SP.tie);
  for (let y = 90; y < 104; y += 3) r(y < 96 ? 159 : 158 + ((y / 3) % 2), y, 1, 1, SP.tieLight);
  r(147, 92, 1, 2, SP.blue); r(148, 92, 1, 2, SP.white); r(149, 92, 1, 2, SP.red);
  r(171, 96, 5, 2, SP.shirt);
  r(160, 108, 1, 1, '#0d1226'); r(160, 112, 1, 1, '#0d1226');
  /* bras */
  for (let y = 94; y < 114; y++) r(131 + Math.floor((y - 94) / 3), y, 9, 1, SP.suit);
  if (expr === 'bien') {
    for (let y = 80; y < 98; y++) r(181 + Math.floor((98 - y) / 3), y, 8, 1, SP.suit);
    r(187, 78, 8, 2, SP.shirt);
    r(187, 71, 8, 7, SP.skin); r(188, 73, 1, 1, SP.skinShade); r(188, 75, 1, 1, SP.skinShade);
    r(190, 64, 3, 7, SP.skin); r(192, 64, 1, 6, SP.skinShade);
  } else {
    for (let y = 94; y < 114; y++) r(180 - Math.floor((y - 94) / 3), y, 9, 1, SP.suit);
  }
  /* cou et col */
  r(155, 80, 10, 7, SP.skinShade); r(156, 80, 8, 5, SP.skin);
  r(152, 85, 6, 3, SP.shirt); r(162, 85, 6, 3, SP.shirt);
  /* tête */
  ell(149, 73, 2, 3, SP.skin); ell(171, 73, 2, 3, SP.skin);
  r(149, 73, 1, 2, SP.skinShade); r(171, 73, 1, 2, SP.skinShade);
  ell(160, 67, 12, 10, SP.hair);
  ell(160, 74, 10, 11, SP.skin);
  r(152, 83, 16, 1, SP.skinShade);
  ell(160, 61, 11, 4, SP.hair);
  r(149, 60, 23, 5, SP.hair);
  r(150, 65, 9, 1, SP.hair); r(150, 66, 4, 1, SP.hair);
  r(149, 66, 2, 6, SP.hair); r(170, 66, 2, 6, SP.hair);
  r(156, 58, 1, 5, SP.hairLight); r(159, 59, 8, 1, SP.hairLight); r(151, 62, 4, 1, SP.hairLight);
  /* visage */
  r(160, 73, 1, 4, SP.skinShade); r(159, 77, 3, 1, SP.skinShade);
  const look = expr === 'think' ? -1 : 0, lookX = expr === 'think' ? 1 : 0;
  if (blink) { r(154, 73, 3, 1, SP.eye); r(164, 73, 3, 1, SP.eye); }
  else {
    r(154 + lookX, 72 + look, 2, 2, SP.eye); r(165 + lookX, 72 + look, 2, 2, SP.eye);
    r(154 + lookX, 72 + look, 1, 1, '#6b4a32'); r(165 + lookX, 72 + look, 1, 1, '#6b4a32');
  }
  if (expr === 'bien') {
    r(153, 68, 4, 1, SP.brow); r(164, 68, 4, 1, SP.brow);
    r(157, 80, 7, 2, SP.mouth); r(158, 80, 5, 1, '#ffffff'); r(156, 79, 1, 1, SP.mouth); r(164, 79, 1, 1, SP.mouth);
    r(152, 77, 2, 1, '#e8917a'); r(167, 77, 2, 1, '#e8917a');
  } else if (expr === 'moyen') {
    r(153, 69, 4, 1, SP.brow); r(164, 68, 4, 1, SP.brow);
    r(157, 80, 5, 1, SP.mouth); r(162, 79, 1, 1, SP.mouth);
  } else if (expr === 'mal') {
    r(153, 70, 2, 1, SP.brow); r(155, 69, 2, 1, SP.brow); r(164, 69, 2, 1, SP.brow); r(166, 70, 2, 1, SP.brow);
    r(156, 81, 1, 1, SP.mouth); r(157, 80, 6, 1, SP.mouth); r(163, 81, 1, 1, SP.mouth);
    const dy = (t % 14) >> 1;
    r(172, 62 + dy, 2, 3, '#7cc4ff'); r(172, 62 + dy, 1, 1, '#ffffff');
  } else if (expr === 'think') {
    r(153, 69, 4, 1, SP.brow); r(164, 68, 4, 1, SP.brow);
    r(159, 80, 2, 1, SP.mouth);
    const by = Math.round(Math.sin(t / 4) * 1.5);
    ell(184, 46 + by, 8, 7, '#ffffff'); r(176, 55 + by, 3, 2, '#ffffff'); r(174, 58 + by, 2, 2, '#ffffff');
    const q = ['.###.', '#...#', '....#', '...#.', '..#..', '.....', '..#..'];
    q.forEach((row, yy) => [...row].forEach((ch, xx) => { if (ch === '#') r(182 + xx, 43 + yy + by, 1, 1, '#1f2a5c'); }));
  } else {
    r(153, 69, 4, 1, SP.brow); r(164, 69, 4, 1, SP.brow);
    r(157, 80, 6, 1, SP.mouth);
  }
}

function drawDesk(p, expr, t, ctx){
  const { r, ell } = p;
  /* plateau */
  r(16, 112, 288, 3, SP.woodLight);
  r(16, 115, 288, 6, SP.wood);
  r(24, 115, 272, 5, SP.leather); r(24, 115, 272, 1, SP.goldDark); r(24, 119, 272, 1, SP.goldDark);
  r(12, 121, 296, 3, SP.gold); r(12, 121, 296, 1, SP.goldLight); r(12, 124, 296, 1, SP.goldDark);
  /* façade */
  r(16, 125, 288, 40, SP.wood);
  [[28, 129, 80, 22], [120, 129, 80, 22], [212, 129, 80, 22]].forEach(([x, y, w, h]) => {
    r(x, y, w, h, SP.woodDark); r(x + 1, y + 1, w - 2, h - 2, SP.wood); r(x + 1, y + 1, w - 2, 1, SP.woodLight);
    r(x + w / 2 - 4, y + h / 2 - 2, 8, 4, SP.gold); r(x + w / 2 - 1, y + h / 2 - 1, 2, 2, SP.woodDark);
    r(x + 2, y + 2, 3, 3, SP.goldDark); r(x + w - 5, y + 2, 3, 3, SP.goldDark);
  });
  ell(160, 157, 9, 4, SP.gold); ell(160, 157, 6, 2, SP.goldLight); r(158, 156, 4, 2, SP.goldDark);
  r(16, 163, 288, 2, SP.gold);
  /* tapis et pieds */
  r(0, 165, 320, 15, SP.carpet);
  for (let x = 0; x < 320; x += 14) { r(x + 5, 171, 5, 1, SP.carpetGold); r(x + 7, 169, 1, 5, SP.carpetGold); }
  r(0, 165, 320, 1, '#5e141a');
  [16, 296].forEach(x => { r(x, 165, 8, 9, SP.wood); r(x + 1, 174, 6, 3, SP.wood); r(x + 1, 177, 7, 3, SP.gold); r(x + 1, 165, 1, 9, SP.woodLight); });
  /* lampe bouillotte */
  ctx.globalAlpha = 0.16; ell(58, 112, 22, 9, '#ffe9a0'); ctx.globalAlpha = 1;
  ell(58, 116, 7, 2, SP.brass); r(57, 100, 3, 16, SP.brass); r(58, 100, 1, 16, SP.goldLight);
  for (let y = 88; y < 100; y++) { const hw = 7 + Math.floor((y - 88) / 2); r(58 - hw, y, hw * 2 + 3, 1, '#1f5f3a'); }
  r(51, 88, 17, 1, SP.goldLight); r(45, 99, 29, 1, SP.gold);
  /* pile de livres */
  r(74, 111, 24, 4, '#7b1e2b'); r(74, 112, 24, 1, '#efe6d0');
  r(76, 107, 21, 4, '#1f3f8f'); r(76, 108, 21, 1, '#efe6d0');
  r(77, 103, 18, 4, '#2e6b3f'); r(77, 104, 18, 1, '#efe6d0'); r(84, 103, 4, 1, SP.goldLight);
  /* pot à crayons */
  r(105, 97, 1, 9, '#f1c40f'); r(105, 96, 1, 1, '#f8e7a1');
  r(107, 99, 1, 7, '#e74c3c'); r(109, 95, 1, 11, '#2e86de'); r(110, 100, 1, 6, '#111111');
  r(104, 105, 8, 11, '#2b2b2b'); r(104, 105, 8, 1, '#4a4a4a'); r(105, 108, 6, 1, SP.gold);
  /* document */
  r(145, 115, 30, 5, SP.paper); r(148, 116, 22, 1, '#c9c2b0'); r(148, 118, 16, 1, '#c9c2b0');
  /* mains */
  r(136, 111, 10, 2, SP.shirt); r(136, 113, 10, 5, SP.skin);
  r(138, 117, 1, 1, SP.skinShade); r(141, 117, 1, 1, SP.skinShade); r(144, 117, 1, 1, SP.skinShade);
  if (expr !== 'bien') {
    r(174, 111, 10, 2, SP.shirt); r(174, 113, 10, 5, SP.skin);
    r(176, 117, 1, 1, SP.skinShade); r(179, 117, 1, 1, SP.skinShade); r(182, 117, 1, 1, SP.skinShade);
  }
  /* stylo plume */
  r(190, 117, 12, 1, '#111111'); r(202, 117, 2, 1, SP.gold); r(193, 117, 2, 1, SP.gold);
  /* dossiers */
  r(212, 110, 28, 6, '#efe1b8'); r(212, 113, 28, 1, '#d8c79a');
  r(213, 108, 26, 2, '#c0392b'); r(214, 106, 24, 2, '#2e6bd6'); r(232, 105, 5, 1, '#2e6bd6');
  /* tasse et vapeur */
  r(244, 116, 15, 2, '#e9e9ef');
  r(246, 107, 10, 9, '#ffffff'); r(246, 107, 10, 1, SP.gold); r(247, 108, 8, 1, '#5b3a1e'); r(254, 108, 2, 8, '#e1e1ea');
  r(256, 109, 2, 1, '#ffffff'); r(257, 110, 1, 3, '#ffffff'); r(256, 113, 2, 1, '#ffffff');
  ctx.globalAlpha = 0.55;
  for (let i = 0; i < 3; i++) {
    const age = (t + i * 6) % 18;
    r(249 + i * 2 + Math.round(Math.sin((t + i * 7) / 3)), 104 - age, 1, 2, '#ffffff');
  }
  ctx.globalAlpha = 1;
  /* téléphone */
  r(266, 110, 20, 6, '#262626'); r(266, 110, 20, 1, '#3a3a3a');
  r(268, 106, 16, 3, '#151515'); r(266, 105, 4, 4, '#151515'); r(282, 105, 4, 4, '#151515');
  for (let i = 0; i < 4; i++) r(270 + i * 3, 112, 2, 1, '#8a8a8a');
}

function drawElysee(ctx, expr, t){
  const p = painter(ctx), { r, ell } = p;
  ctx.imageSmoothingEnabled = false; ctx.globalAlpha = 1;
  r(0, 0, 320, 130, SP.wall);
  for (let y = 12; y < 104; y += 6) for (let x = (y / 6) % 2 ? 3 : 0; x < 320; x += 6) r(x, y, 1, 1, SP.wallDot);
  r(0, 0, 320, 6, SP.ceiling); r(0, 6, 320, 2, SP.gold); r(0, 8, 320, 1, SP.goldDark);
  for (let x = 2; x < 320; x += 8) r(x, 3, 4, 2, SP.goldLight);
  goldFrame(r, 112, 14, 96, 90);
  r(0, 104, 320, 2, SP.gold); r(0, 106, 320, 24, SP.wainscot);
  for (let x = 6; x < 320; x += 44) goldFrame(r, x, 109, 36, 14);
  /* lustre */
  r(159, 9, 2, 4, SP.goldDark);
  r(147, 13, 26, 2, SP.gold); r(151, 15, 18, 2, SP.goldDark); r(156, 17, 8, 3, SP.gold); r(158, 20, 4, 2, SP.goldDark);
  [148, 154, 165, 171].forEach((cx, i) => {
    r(cx, 10, 2, 3, '#fffaf0');
    r(cx, 8, 2, 2, (Math.floor(t / 3) + i) % 2 ? '#ffd34d' : '#ffb020');
  });
  for (let cx = 150; cx <= 170; cx += 4) r(cx, 17, 1, 2, '#dff3ff');
  ctx.globalAlpha = 0.12; ell(160, 14, 26, 10, '#fff4c2'); ctx.globalAlpha = 1;
  /* bibliothèques */
  drawShelf(p, 4, 0); drawShelf(p, 276, 1);
  /* fenêtres et rideaux */
  [[60, 0], [220, 1]].forEach(([wx, k]) => {
    drawWindow(ctx, p, wx, 20, t, k);
    drawCurtain(r, wx - 14); drawCurtain(r, wx + 45);
    drawValance(r, wx);
  });
  /* drapeaux */
  drawFlag(r, 131, -1, t); drawFlag(r, 188, 1, t);
  /* fauteuil */
  ell(160, 60, 22, 10, SP.gold); r(138, 60, 44, 56, SP.gold);
  ell(160, 61, 20, 9, SP.chair); r(140, 61, 40, 55, SP.chair);
  for (let yy = 56; yy < 112; yy += 8) for (let xx = 144 + ((yy / 8) % 2 ? 4 : 0); xx < 178; xx += 8) r(xx, yy, 1, 1, SP.chairDark);
  r(142, 60, 2, 44, SP.chairLight); r(157, 49, 6, 2, SP.goldLight);
  /* président */
  drawPresident(p, expr, t);
  /* bureau */
  drawDesk(p, expr, t, ctx);
}

/* ---------- Données et état ---------- */
const reduceMotionSim = matchMedia('(prefers-reduced-motion: reduce)').matches;
const sim = { idx: 0, score: 0, log: [], selected: -1, locked: false, phase: 'intro', expr: 'neutre', endExpr: 'neutre', typing: null, typingDone: null };
const maxPts = s => Math.max(...s.choix.map(c => c.points));
const TOTAL_POSSIBLE = SITUATIONS.reduce((a, s) => a + maxPts(s), 0);
const ptsLabel = n => `${n > 0 ? '+' : ''}${n} point${Math.abs(n) > 1 ? 's' : ''}`;

const TRANCHES = [
  { min: 85, label: '85 à 100 points', titre: 'Président protecteur de la démocratie',
    texte: 'Vous avez gouverné en respectant les institutions, les libertés et le pluralisme. Continuez à privilégier le dialogue, la transparence et le respect du droit.' },
  { min: 65, label: '65 à 84 points', titre: 'Président attentif aux libertés, mais perfectible',
    texte: 'Vos décisions protègent globalement les libertés, mais certaines restent incomplètes. Cherchez la solution qui respecte à la fois la loi, le débat et les droits de chacun.' },
  { min: 40, label: '40 à 64 points', titre: 'Président confronté à des choix difficiles',
    texte: 'Plusieurs décisions ont fragilisé la confiance ou les libertés. Avant de trancher, demandez-vous qui votre décision protège, et quels droits elle limite.' },
  { min: -Infinity, label: 'Moins de 40 points', titre: 'Votre manière de gouverner fragilise les principes démocratiques',
    texte: 'Vos choix ont souvent restreint les libertés ou contourné les institutions. Un président démocrate accepte la critique, respecte la presse et l’opposition, et applique la loi sans arbitraire.' }
];
const CONSEILS_PRESIDENT = {
  "Démocratie et fonctionnement des institutions": "Respectez le résultat des élections et les procédures de recours. Acceptez le débat parlementaire et l’opposition : ne contournez jamais les institutions pour imposer une décision, et écoutez les citoyens avant de trancher.",
  "Laïcité et liberté de conscience": "Distinguez la neutralité de l’État, qui s’impose aux institutions, de la liberté de conscience des citoyens. Refusez toute discrimination et tout favoritisme lié à la religion, appliquez la loi avec précision et privilégiez la pédagogie à l’interdiction.",
  "Liberté d’expression et liberté de la presse": "Protégez les journalistes et la satire, même lorsqu’elles vous visent. Répondez par le débat et la transparence, et ne recourez à la justice que pour les propos réellement illégaux, avec des garanties pour chacun.",
  "Désinformation et réseaux sociaux": "Informez vite, avec des faits vérifiables et des sources indépendantes. Expliquez les méthodes de manipulation plutôt que de censurer largement, et ne répondez jamais à la désinformation par une autre désinformation."
};

/* ---------- Animation des scènes ---------- */
const simCanvases = { 'sim-intro': $('#scene-intro'), 'sim-play': $('#scene'), 'sim-end': $('#scene-end') };
let simFrame = 0;
function simTick(){
  const active = document.querySelector('.screen.active');
  const c = active && simCanvases[active.id];
  if (c && !c.hidden) {
    const expr = active.id === 'sim-play' ? sim.expr : active.id === 'sim-end' ? sim.endExpr : 'neutre';
    drawElysee(c.getContext('2d'), expr, reduceMotionSim ? 0 : simFrame);
  }
  simFrame++;
}
setInterval(simTick, reduceMotionSim ? 500 : 110);

/* ---------- Déroulement ---------- */
function updateHud(){
  $('#hud-n').textContent = `SITUATION ${pad2(sim.idx + 1)}/${SITUATIONS.length}`;
  $('#hud-score').textContent = `SCORE ${sim.score}`;
  $('#sim-bar').style.width = (sim.idx / SITUATIONS.length * 100) + '%';
}
function typeText(el, text, done){
  clearInterval(sim.typing);
  const finish = () => { clearInterval(sim.typing); sim.typing = null; sim.typingDone = null; el.textContent = text; el.classList.remove('caret'); if (done) done(); };
  if (reduceMotionSim) return finish();
  let i = 0;
  el.textContent = ''; el.classList.add('caret');
  sim.typingDone = finish;
  sim.typing = setInterval(() => {
    i += 3;
    el.textContent = text.slice(0, i);
    if (i >= text.length) finish();
  }, 18);
}
function finishTyping(){ if (sim.typingDone) sim.typingDone(); }

function startSimulation(){ sim.phase = 'intro'; show('sim-intro'); }
function resetSimulation(){ sim.idx = 0; sim.score = 0; sim.log = []; showBrief(); }

function showBrief(){
  const s = SITUATIONS[sim.idx];
  const theme = THEMES_SITUATIONS[s.theme] || s.theme;
  sim.phase = 'brief'; sim.expr = 'neutre';
  updateHud();
  $('#scene').hidden = true; $('#brief').hidden = false;
  $('#brief-actions').hidden = false; $('#decision').hidden = true;
  $('#brief-theme').textContent = theme.toUpperCase();
  $('#brief-title').textContent = `Situation ${s.id} — ${s.titre}`;
  $('#brief-question').textContent = '';
  $('#ticker-text').textContent = `ÉLYSÉE INFO • SITUATION ${pad2(sim.idx + 1)}/${SITUATIONS.length} • ${theme.toUpperCase()} • ${s.titre.toUpperCase()} • VOTRE DÉCISION EST ATTENDUE •`;
  show('sim-play');
  typeText($('#brief-text'), s.contexte, () => { $('#brief-question').textContent = s.question; });
}
$('#brief').addEventListener('click', finishTyping);

function showDecision(){
  finishTyping();
  const s = SITUATIONS[sim.idx];
  sim.phase = 'decision'; sim.selected = -1; sim.locked = false; sim.expr = 'think';
  $('#brief').hidden = true; $('#scene').hidden = false;
  $('#brief-actions').hidden = true; $('#decision').hidden = false;
  $('#play-question').textContent = s.question;
  $('#recall-text').textContent = s.contexte;
  $('#recall').open = false;
  $('#sim-answers').innerHTML = s.choix.map((c, i) =>
    `<button class="answer" data-i="${i}"><span class="letter">${'ABCD'[i]}</span>${esc(c.texte)}</button>`).join('');
  $('#btn-sim-validate').disabled = true; $('#btn-sim-validate').hidden = false;
  const fb = $('#sim-feedback'); fb.className = ''; fb.innerHTML = '';
  $('#sim-next-wrap').hidden = true;
  simTick();
}

function selectSim(i){
  if (sim.locked) return;
  sim.selected = i;
  $$('#sim-answers .answer').forEach((x, k) => x.classList.toggle('selected', k === i));
  $('#btn-sim-validate').disabled = false;
}

function validateSim(i){
  if (sim.locked) return;
  sim.locked = true;
  const s = SITUATIONS[sim.idx], ch = s.choix[i], best = maxPts(s);
  sim.score += ch.points;
  sim.log.push({ idx: sim.idx, choix: i, points: ch.points, max: best });
  updateHud();
  const cls = ch.points >= best ? 'pos' : ch.points > 0 ? 'mid' : 'neg';
  sim.expr = cls === 'pos' ? 'bien' : cls === 'mid' ? 'moyen' : 'mal';
  simTick();

  $$('#sim-answers .answer').forEach((b, k) => {
    b.disabled = true;
    const p = s.choix[k].points;
    b.insertAdjacentHTML('beforeend', `<span class="tag">${p > 0 ? '+' : ''}${p}</span>`);
    if (p === best) b.classList.add('good');
    else if (k === i) b.classList.add(p < 0 ? 'bad' : 'mid');
    else b.classList.add('dim');
  });
  $('#btn-sim-validate').hidden = true;

  const pop = $('#pop');
  pop.textContent = `${ch.points > 0 ? '+' : ''}${ch.points}`;
  pop.style.color = cls === 'pos' ? '#4ade80' : cls === 'mid' ? '#fbbf24' : '#f87171';
  pop.classList.remove('go'); void pop.offsetWidth; pop.classList.add('go');
  const fl = $('#flash'); fl.className = 'flash'; void fl.offsetWidth; fl.className = 'flash ' + cls;
  const crt = $('#crt');
  crt.classList.remove('shake');
  if (cls === 'neg') { void crt.offsetWidth; crt.classList.add('shake'); }
  if (crt.getBoundingClientRect().bottom < 60) crt.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const autres = s.choix.map((c, k) => ({ c, k })).filter(o => o.c.points === best && o.k !== i);
  let html = `<p class="pts ${cls}">${ptsLabel(ch.points)}</p>
    <div><strong>Votre décision (${'ABCD'[i]}) :</strong> ${esc(ch.correction)}</div>`;
  if (ch.points < best) {
    html += autres.map(o => `<div style="margin-top:10px"><strong>Décision la plus adaptée (${'ABCD'[o.k]}) :</strong> ${esc(o.c.correction)}</div>`).join('');
  } else if (autres.length) {
    html += `<div style="margin-top:10px"><strong>Autre décision aussi adaptée (${autres.map(o => 'ABCD'[o.k]).join(', ')}) :</strong> ${esc(autres[0].c.correction)}</div>`;
  }
  const fb = $('#sim-feedback');
  fb.className = 'show ' + cls; fb.innerHTML = html;
  $('#btn-sim-next').textContent = sim.idx === SITUATIONS.length - 1 ? 'Voir le bilan' : 'Situation suivante';
  $('#sim-next-wrap').hidden = false;
}

$('#btn-sim-start').onclick = resetSimulation;
$('#btn-sim-again').onclick = resetSimulation;
$('#btn-brief').onclick = showDecision;
$('#sim-answers').addEventListener('click', e => {
  const b = e.target.closest('.answer');
  if (b) selectSim(Number(b.dataset.i));
});
$('#btn-sim-validate').onclick = () => { if (sim.selected >= 0) validateSim(sim.selected); };
$('#btn-sim-next').onclick = () => {
  if (sim.idx === SITUATIONS.length - 1) return showSimEnd();
  sim.idx++;
  showBrief();
};
document.addEventListener('keydown', e => {
  if (!$('#sim-play').classList.contains('active')) return;
  if (e.target.closest('input,textarea,summary')) return;
  if (e.key === 'Enter' && e.target.tagName === 'BUTTON') return;
  if (sim.phase === 'brief' && e.key === 'Enter') {
    e.preventDefault();
    if (sim.typingDone) finishTyping(); else showDecision();
    return;
  }
  if (sim.phase !== 'decision') return;
  const k = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 }[e.key.toLowerCase()];
  if (k !== undefined) selectSim(k);
  else if (e.key === 'Enter') {
    e.preventDefault();
    if (!sim.locked && sim.selected >= 0) validateSim(sim.selected);
    else if (sim.locked) $('#btn-sim-next').click();
  }
});

/* ---------- Bilan de fin de mandat ---------- */
function showSimEnd(){
  sim.phase = 'end';
  const score = sim.score;
  const tr = TRANCHES.find(t => score >= t.min);
  sim.endExpr = score >= 85 ? 'bien' : score >= 65 ? 'moyen' : score >= 40 ? 'neutre' : 'mal';
  $('#end-hud').textContent = `SCORE ${score}`;
  $('#end-score').textContent = `${score} / ${TOTAL_POSSIBLE}`;
  $('#end-titre').textContent = tr.titre;
  $('#end-resume').textContent = `${tr.texte} Vous avez obtenu ${score} points sur ${TOTAL_POSSIBLE} possibles.`;
  $('#end-tranches').innerHTML = TRANCHES.map(t =>
    `<div class="tranche ${t === tr ? 'on' : ''}"><span>${esc(t.label)}</span><span>${esc(t.titre)}</span></div>`).join('');

  const stats = Object.keys(THEMES_SITUATIONS).map(theme => {
    const rows = sim.log.filter(r => SITUATIONS[r.idx].theme === theme);
    const got = rows.reduce((a, r) => a + r.points, 0);
    const possible = rows.reduce((a, r) => a + r.max, 0);
    return { theme, rows, got, possible, ratio: possible ? got / possible : 1 };
  });
  $('#end-themes').innerHTML = stats.map(s => `
    <div class="theme">
      <div class="row" style="justify-content:space-between;margin:0"><strong>${esc(THEMES_SITUATIONS[s.theme])}</strong><span>${s.got} / ${s.possible} points</span></div>
      <div class="tbar"><div style="width:${Math.max(0, Math.round(s.ratio * 100))}%"></div></div>
    </div>`).join('');

  const aAmeliorer = stats.filter(s => s.got < s.possible).sort((a, b) => a.ratio - b.ratio);
  $('#end-conseils').innerHTML = aAmeliorer.length
    ? aAmeliorer.map(s => {
        const pertes = s.rows.filter(r => r.points < r.max).map(r => {
          const sit = SITUATIONS[r.idx], ch = sit.choix[r.choix];
          return `<li><strong>Situation ${sit.id} — ${esc(sit.titre)}</strong> (${ptsLabel(r.points)}) : ${esc(ch.correction)}</li>`;
        }).join('');
        return `<div class="theme"><strong>${esc(THEMES_SITUATIONS[s.theme])}</strong>
          <p style="margin:8px 0 0;line-height:1.55">${esc(CONSEILS_PRESIDENT[s.theme])}</p>
          <ul class="lost">${pertes}</ul></div>`;
      }).join('')
    : `<p style="line-height:1.6">Toutes vos décisions étaient les plus adaptées. Vous avez protégé les institutions, les libertés et le pluralisme à chaque crise.</p>`;
  $('#end-message').textContent = MESSAGE_FINAL;
  show('sim-end');
}

