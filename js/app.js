/* =========================================================
   Quiz : navigation, thèmes, questions, résultats.
   L’administration des questions est à la fin du fichier.
   ========================================================= */
const STORAGE_KEY = 'quiz-democratie-questions-v2';
// Empreinte SHA-256 du mot de passe administrateur (le mot de passe lui-même n’apparaît pas dans le code).
const ADMIN_PASSWORD_HASH = 'a64dc3391a5b8ca2542a399136f2226c3da494a1da57b1c7863bf538a9f6c2ad';
const TIME_PER_QUESTION = 20;

/* ---------- Utilitaires ---------- */
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const pad2 = n => String(n).padStart(2, '0');
function esc(s){ return String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function shuffle(arr){
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function show(id){
  $$('.screen').forEach(s => s.classList.toggle('active', s.id === id));
  document.body.classList.toggle('home-mode', id === 'home');
  window.scrollTo(0, 0);
}
function isValidQuestion(q){
  return q && typeof q.question === 'string' && q.question.trim() &&
    Array.isArray(q.choix) && q.choix.length === 4 && q.choix.every(c => typeof c === 'string' && c.trim()) &&
    Number.isInteger(q.bonne) && q.bonne >= 0 && q.bonne <= 3;
}

/* ---------- Stockage ---------- */
let questions = loadQuestions();
function loadQuestions(){
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const data = JSON.parse(raw);
      if (Array.isArray(data) && data.length && data.every(isValidQuestion)) return data;
    }
  } catch (e) { /* stockage indisponible : on utilise les questions par défaut */ }
  return DEFAULT_QUESTIONS.map(q => ({ ...q, choix: q.choix.slice() }));
}
function saveQuestions(){
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(questions)); } catch (e) {}
}

/* ---------- Fond animé (hors accueil) ---------- */
const bg = $('#bg'), bgctx = bg.getContext('2d');
let cells = [];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
function resizeBg(){
  bg.width = innerWidth; bg.height = innerHeight;
  const s = 24; cells = [];
  for (let y = 0; y < bg.height; y += s) for (let x = 0; x < bg.width; x += s)
    cells.push({ x, y, a: Math.random(), v: (Math.random() - 0.5) * 0.03 });
}
function drawBg(){
  if (!document.body.classList.contains('home-mode')) {
    bgctx.clearRect(0, 0, bg.width, bg.height);
    for (const c of cells) {
      if (!reduceMotion) {
        c.a += c.v;
        if (c.a < 0 || c.a > 1) { c.v *= -1; c.a = Math.max(0, Math.min(1, c.a)); }
      }
      bgctx.fillStyle = `rgba(63,208,255,${c.a * 0.35})`;
      bgctx.fillRect(c.x, c.y, 18, 18);
    }
  }
  if (!reduceMotion) setTimeout(() => requestAnimationFrame(drawBg), 120);
}
addEventListener('resize', resizeBg);
resizeBg(); drawBg();

/* ---------- Style de chaque thème ---------- */
const THEME_STYLE = {
  'Démocratie': { hue: 222, icons: ['urne', 'hemicycle', 'bonnet'], deco: 'stars', short: 'Démocratie' },
  'Laïcité': { hue: 268, icons: ['ecole', 'balance', 'livre'], deco: 'grid', short: 'Laïcité' },
  'Liberté d’expression': { hue: 338, icons: ['plume', 'journal', 'bulle'], deco: 'lines', short: 'Liberté d’expression' },
  'Désinformation et réseaux sociaux': { hue: 178, icons: ['phone', 'loupe', 'tele'], deco: 'glitch', short: 'Désinformation' }
};
function styleFor(cat){
  if (THEME_STYLE[cat]) return THEME_STYLE[cat];
  let h = 0; for (const ch of String(cat)) h = (h * 31 + ch.charCodeAt(0)) % 360;
  return { hue: h, icons: ['urne', 'plume', 'loupe'], deco: 'stars', short: cat };
}

/* ---------- Navigation ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-go]');
  if (t) show(t.dataset.go);
});
$('#btn-start').onclick = () => { renderCategories(); show('categories'); };
$('#btn-mission').onclick = () => startSimulation();
$('#btn-other-cat').onclick = () => { renderCategories(); show('categories'); };
$('#btn-restart').onclick = () => startQuiz(state.cat);

/* ---------- Catégories (thèmes du quiz) ---------- */
function renderCategories(){
  const cats = [...new Set(questions.map(q => q.categorie))];
  const card = (key, label, n, st, icon) => `
    <button class="cat-card" data-cat="${esc(key)}" style="--h:${st.hue}">
      <canvas class="cat-ico" data-icon="${icon}" width="12" height="12" aria-hidden="true"></canvas>
      <span class="cat-name">${esc(label)}</span>
      <small>${n} question${n > 1 ? 's' : ''}</small>
    </button>`;
  $('#cat-list').innerHTML =
    card('__all__', 'Toutes les questions', questions.length, { hue: 230 }, 'cocarde') +
    cats.map(c => { const st = styleFor(c); return card(c, c, questions.filter(q => q.categorie === c).length, st, st.icons[0]); }).join('');
  $$('#cat-list canvas').forEach(cv => FX.drawIcon(cv, cv.dataset.icon));
}
$('#cat-list').addEventListener('click', e => {
  const b = e.target.closest('[data-cat]');
  if (b) startQuiz(b.dataset.cat);
});

/* ---------- Quiz ---------- */
const state = { cat: '__all__', deck: [], idx: 0, score: 0, log: [], locked: false, timerId: null, timeLeft: 0, selected: -1 };

function startQuiz(cat){
  const pool = cat === '__all__' ? questions : questions.filter(q => q.categorie === cat);
  if (!pool.length) return;
  state.cat = cat;
  state.deck = shuffle(pool).map(q => {
    const order = shuffle([0, 1, 2, 3]);           // mélange des réponses
    return { q, choices: order.map(i => q.choix[i]), correct: order.indexOf(q.bonne) };
  });
  state.idx = 0; state.score = 0; state.log = [];
  show('quiz');
  renderQuestion();
}

function renderQuestion(){
  const cur = state.deck[state.idx];
  const st = styleFor(cur.q.categorie);
  state.locked = false; state.selected = -1;
  // La couleur change légèrement à chaque question, autour de la teinte du thème.
  $('#quiz').style.setProperty('--qh', st.hue + [-14, 0, 14][state.idx % 3]);
  $('#quiz-box').className = 'crt quiz-crt deco-' + st.deco;
  $('#quiz-marquee').textContent = `★ ${st.short.toUpperCase()} ★`;
  FX.drawIcon($('#q-icon'), st.icons[state.idx % st.icons.length]);
  $('#progress-text').textContent = `QUESTION ${pad2(state.idx + 1)}/${pad2(state.deck.length)}`;
  $('#quiz-score').textContent = `SCORE ${state.score}`;
  $('#progress-bar').style.width = (state.idx / state.deck.length * 100) + '%';
  $('#q-cat').textContent = cur.q.categorie;
  $('#q-text').textContent = cur.q.question;
  $('#answers').innerHTML = cur.choices.map((c, i) =>
    `<button class="answer" data-i="${i}"><span class="letter">${'ABCD'[i]}</span>${esc(c)}</button>`).join('');
  $('#btn-validate').disabled = true;
  $('#btn-validate').hidden = false;
  const fb = $('#feedback'); fb.className = ''; fb.innerHTML = '';
  $('#next-wrap').hidden = true;
  startTimer();
}

$('#answers').addEventListener('click', e => {
  const b = e.target.closest('.answer');
  if (!b || state.locked) return;
  state.selected = Number(b.dataset.i);
  $$('#answers .answer').forEach(x => x.classList.toggle('selected', x === b));
  $('#btn-validate').disabled = false;
});
$('#btn-validate').onclick = () => { if (state.selected >= 0) validate(state.selected); };

function startTimer(){
  clearInterval(state.timerId);
  const el = $('#timer');
  if (!$('#timer-toggle').checked) { el.hidden = true; return; }
  el.hidden = false; el.classList.remove('low');
  state.timeLeft = TIME_PER_QUESTION;
  el.textContent = '⏱ ' + state.timeLeft + ' s';
  state.timerId = setInterval(() => {
    state.timeLeft--;
    el.textContent = '⏱ ' + Math.max(0, state.timeLeft) + ' s';
    el.classList.toggle('low', state.timeLeft <= 5);
    if (state.timeLeft <= 0) validate(-1);
  }, 1000);
}

function validate(choice){
  if (state.locked) return;
  state.locked = true;
  clearInterval(state.timerId);
  const cur = state.deck[state.idx];
  const ok = choice === cur.correct;
  if (ok) state.score++;
  $('#quiz-score').textContent = `SCORE ${state.score}`;
  state.log.push({
    categorie: cur.q.categorie,
    question: cur.q.question,
    chosen: choice >= 0 ? cur.choices[choice] : '(temps écoulé)',
    correct: cur.choices[cur.correct],
    ok
  });

  $$('#answers .answer').forEach((b, i) => {
    b.disabled = true;
    if (i === cur.correct) b.classList.add('good');
    else if (i === choice) b.classList.add('bad');
  });
  $('#btn-validate').hidden = true;

  const fb = $('#feedback');
  fb.className = 'show ' + (ok ? 'ok' : 'ko');
  const title = ok ? 'Bonne réponse !' : (choice < 0 ? 'Temps écoulé.' : 'Ce n’est pas la bonne réponse.');
  let html = `<h3>${title}</h3>
    <div><strong>Bonne réponse :</strong> ${esc(cur.choices[cur.correct])}</div>
    <p style="margin:10px 0 0">${esc(cur.q.explication)}</p>
    ${cur.q.source ? `<div class="src">Source : ${esc(cur.q.source)}</div>` : ''}`;
  // Une question sur trois : une anecdote sur l’histoire de la démocratie en France.
  if (state.idx % 3 === 2) {
    const f = FX.themeFact(cur.q.categorie);
    html += `<div class="fact"><span class="fact-t">Le saviez-vous ?${f.y ? ' · ' + f.y : ''}</span>${esc(f.t)}</div>`;
  }
  fb.innerHTML = html;

  const box = $('#quiz-box');
  box.classList.remove('flash-ok', 'flash-ko'); void box.offsetWidth;
  box.classList.add(ok ? 'flash-ok' : 'flash-ko');

  const last = state.idx === state.deck.length - 1;
  $('#btn-next').textContent = last ? 'Voir les résultats' : 'Question suivante';
  $('#next-wrap').hidden = false;
}

$('#btn-next').onclick = () => {
  if (state.idx === state.deck.length - 1) return showResults();
  state.idx++;
  renderQuestion();
};

/* Easter egg : la cocarde du quiz révèle une anecdote */
FX.drawIcon($('#cocarde-ico'), 'cocarde');
$('#cocarde').onclick = () => {
  const f = FX.randomFact();
  FX.fact(f.y ? `Le saviez-vous ? · ${f.y}` : 'Le saviez-vous ?', f.t);
};

/* ---------- Bilan par thème ---------- */
const BILAN = {
  "Démocratie": {
    forte: "Tu maîtrises les fondements : pouvoir du peuple, élections, séparation des pouvoirs. Pour aller plus loin, interroge ce qui distingue une simple élection d’une démocratie complète : libertés, opposition, protection des minorités.",
    moyenne: "Les bases sont là. Revois le rôle des élections, de la séparation des pouvoirs et du pluralisme, et rappelle-toi qu’une démocratie ne se résume pas au vote.",
    faible: "Commence par revoir les notions de base : pouvoir du peuple, élections régulières, séparation des pouvoirs, pluralisme. Relis les explications des questions ratées."
  },
  "Laïcité": {
    forte: "Tu distingues bien la liberté de conscience, la neutralité de l’État et la place des citoyens dans l’espace public. Tu peux expliquer pourquoi la laïcité protège à la fois les croyants et les non-croyants.",
    moyenne: "Repère bien les deux niveaux : l’État est neutre, tandis que les citoyens gardent leur liberté de conscience et d’expression. Revois aussi le cadre de l’école publique.",
    faible: "Reprends les bases : la liberté de conscience, la neutralité de l’État et la loi de 1905. Ces notions reviennent dans la plupart des questions."
  },
  "Liberté d’expression": {
    forte: "Tu sais que la liberté d’expression est forte mais encadrée : elle protège la critique et la satire, tout en ayant des limites (diffamation, menaces, injure, incitation à la haine). Le débat contradictoire en est la condition.",
    moyenne: "Revois la différence entre critiquer une idée, une décision ou une personne, et les propos qui relèvent de la loi (diffamation, menaces, haine).",
    faible: "Reprends les limites de la liberté d’expression et le rôle du débat contradictoire. Demande-toi toujours : cette critique vise-t-elle une idée, ou attaque-t-elle une personne ?"
  },
  "Désinformation et réseaux sociaux": {
    forte: "Tu as le bon réflexe : vérifier la source, la date et le contexte avant de partager. Pense aussi aux bulles informationnelles et aux contenus générés par l’intelligence artificielle.",
    moyenne: "Retiens les réflexes de base : vérifier la source, recouper avec des médias fiables, repérer une image sortie de son contexte. Un grand nombre de vues ou de partages ne prouve rien.",
    faible: "Commence par les réflexes simples : ne pas partager trop vite, vérifier qui parle et sur quelle base, comparer avec d’autres sources. Le nombre de « j’aime » ne garantit pas la vérité."
  }
};
function bilanNiveau(pct){ return pct >= 80 ? 'forte' : pct >= 50 ? 'moyenne' : 'faible'; }

/* ---------- Résultats ---------- */
function showResults(){
  clearInterval(state.timerId);
  const total = state.deck.length;
  const pct = Math.round(state.score / total * 100);
  $('#score-big').textContent = `${state.score} / ${total}`;
  $('#pct').textContent = `${pct} % de bonnes réponses`;
  let msg;
  if (pct >= 90) msg = 'Excellent ! Tu maîtrises le sujet. Maintenant, à toi de le faire vivre en en discutant avec tes camarades.';
  else if (pct >= 70) msg = 'Très bien ! Quelques notions méritent encore d’être revues. Relis les explications qui t’ont surpris.';
  else if (pct >= 50) msg = 'Pas mal. Prends le temps de lire les explications : elles aident à comprendre les enjeux.';
  else msg = 'Continue ! Chaque explication est une occasion de progresser. Recommence et observe ce qui change.';
  $('#message').textContent = msg;
  $('#recap').innerHTML = state.log.map((r, i) => `
    <li>
      <span class="mark ${r.ok ? 'ok' : 'ko'}">${r.ok ? '✔' : '✘'}</span>
      <strong>${i + 1}. ${esc(r.question)}</strong><br>
      <small>Ta réponse : ${esc(r.chosen)}${r.ok ? '' : ' — Bonne réponse : ' + esc(r.correct)}</small>
    </li>`).join('');
  const par = {};
  state.log.forEach(r => {
    par[r.categorie] = par[r.categorie] || { ok: 0, total: 0 };
    par[r.categorie].total++;
    if (r.ok) par[r.categorie].ok++;
  });
  const stats = Object.keys(par).map(c => ({ c, pct: Math.round(par[c].ok / par[c].total * 100) }));
  let html = '<h3 class="arcade-sub" style="margin-top:0">Bilan par thème</h3>';
  stats.forEach(({ c, pct }) => {
    const texte = BILAN[c] ? BILAN[c][bilanNiveau(pct)] : '';
    html += `<div class="theme" style="--h:${styleFor(c).hue}">
      <div class="row" style="justify-content:space-between;margin:0"><strong>${esc(c)}</strong><span>${par[c].ok} / ${par[c].total} (${pct} %)</span></div>
      <div class="tbar"><div style="width:${pct}%"></div></div>
      ${texte ? `<p style="margin:8px 0 0;line-height:1.5">${esc(texte)}</p>` : ''}
    </div>`;
  });
  if (stats.length > 1) {
    const faible = stats.slice().sort((a, b) => a.pct - b.pct)[0];
    html += `<p style="margin:14px 0 0"><strong>Point à revoir en priorité :</strong> ${esc(faible.c)}.</p>`;
  }
  $('#bilan').innerHTML = html;
  show('results');
  // Easter egg : un sans-faute déclenche le feu d’artifice du 14 juillet.
  if (pct === 100) {
    FX.fireworks(9);
    FX.fact('Sans faute !', 'Feu d’artifice d’honneur, comme un 14 juillet. Tu as toutes les clés pour faire vivre la démocratie… et pour l’expliquer autour de toi.');
  }
}

/* ---------- Administration ---------- */
let editingId = null;
let adminOk = false;

$('#btn-to-admin').onclick = () => { show('admin'); };
async function sha256(txt){
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(txt));
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}
$('#btn-login').onclick = async () => {
  let ok = false;
  try { ok = (await sha256($('#admin-pass').value)) === ADMIN_PASSWORD_HASH; } catch (e) {}
  if (ok) {
    adminOk = true;
    $('#admin-login').classList.add('hidden');
    $('#admin-panel').classList.remove('hidden');
    $('#login-msg').textContent = '';
    renderAdmin();
  } else {
    $('#login-msg').textContent = 'Mot de passe incorrect.';
  }
};
$('#admin-pass').addEventListener('keydown', e => { if (e.key === 'Enter') $('#btn-login').click(); });

function renderAdmin(){
  $('#count').textContent = questions.length;
  $('#qlist').innerHTML = questions.map(q => `
    <div class="qitem">
      <div class="qt"><strong>${esc(q.question.slice(0, 120))}${q.question.length > 120 ? '…' : ''}</strong>
        <small>${esc(q.categorie)} · bonne réponse : ${'ABCD'[q.bonne]}</small></div>
      <div class="row" style="margin:0">
        <button class="px-btn ghost" data-edit="${esc(q.id)}">Modifier</button>
        <button class="px-btn danger" data-del="${esc(q.id)}">Supprimer</button>
      </div>
    </div>`).join('') || '<p class="hint">Aucune question.</p>';
  renderExport();
}

/* Confirmation en deux clics (confirm() est bloqué dans cette fenêtre) */
function twoStep(btn, action){
  if (btn.dataset.armed === '1') { btn.dataset.armed = ''; action(); }
  else {
    btn.dataset.armed = '1';
    const old = btn.textContent; btn.textContent = 'Confirmer ?';
    setTimeout(() => { if (btn.dataset.armed === '1') { btn.dataset.armed = ''; btn.textContent = old; } }, 3000);
  }
}

$('#qlist').addEventListener('click', e => {
  const ed = e.target.closest('[data-edit]');
  const del = e.target.closest('[data-del]');
  if (ed) fillForm(questions.find(q => q.id === ed.dataset.edit));
  if (del) {
    const id = del.dataset.del;
    twoStep(del, () => {
      questions = questions.filter(q => q.id !== id);
      saveQuestions(); renderAdmin();
      $('#form-msg').textContent = 'Question supprimée.';
    });
  }
});

function fillForm(q){
  editingId = q ? q.id : null;
  $('#form-title').textContent = q ? 'Modifier la question' : 'Nouvelle question';
  $('#f-id').value = q ? q.id : '';
  $('#f-cat').value = q ? q.categorie : '';
  $('#f-q').value = q ? q.question : '';
  for (let i = 0; i < 4; i++) $('#f-c' + i).value = q ? q.choix[i] : '';
  $$('input[name=f-bonne]').forEach(r => r.checked = q ? Number(r.value) === q.bonne : false);
  $('#f-exp').value = q ? q.explication : '';
  $('#f-src').value = q ? (q.source || '') : '';
  $('#form-msg').textContent = '';
  $('#form-box').scrollIntoView({ behavior: 'smooth', block: 'start' });
}
$('#btn-new').onclick = () => fillForm(null);
$('#btn-cancel').onclick = () => { fillForm(null); $('#form-title').textContent = 'Nouvelle question'; };

$('#btn-save').onclick = () => {
  const bonneRadio = $$('input[name=f-bonne]').find(r => r.checked);
  const q = {
    id: $('#f-id').value || ('q' + Date.now()),
    categorie: $('#f-cat').value.trim(),
    question: $('#f-q').value.trim(),
    choix: [0, 1, 2, 3].map(i => $('#f-c' + i).value.trim()),
    bonne: bonneRadio ? Number(bonneRadio.value) : -1,
    explication: $('#f-exp').value.trim(),
    source: $('#f-src').value.trim()
  };
  if (!q.categorie || !q.question || !q.explication || q.choix.some(c => !c) || q.bonne < 0) {
    $('#form-msg').textContent = 'Merci de remplir la catégorie, la question, les 4 réponses, l’explication et de cocher la bonne réponse.';
    return;
  }
  const idx = questions.findIndex(x => x.id === q.id);
  if (idx >= 0) questions[idx] = q; else questions.push(q);
  saveQuestions();
  renderAdmin();
  fillForm(null);
  $('#form-msg').textContent = 'Question enregistrée.';
};

$('#btn-reset').onclick = () => twoStep($('#btn-reset'), () => {
  questions = DEFAULT_QUESTIONS.map(q => ({ ...q, choix: q.choix.slice() }));
  saveQuestions(); renderAdmin();
  $('#import-msg').textContent = '';
  $('#form-msg').textContent = 'Exemples restaurés.';
});

/* ---------- Export ---------- */
let exportFormat = 'json';
function toCSV(list){
  const cell = v => '"' + String(v ?? '').replace(/"/g, '""') + '"';
  const header = ['id', 'categorie', 'question', 'choix_A', 'choix_B', 'choix_C', 'choix_D', 'bonne_reponse', 'explication', 'source'];
  const rows = list.map(q => [q.id, q.categorie, q.question, ...q.choix, 'ABCD'[q.bonne], q.explication, q.source || ''].map(cell).join(';'));
  return [header.map(cell).join(';'), ...rows].join('\r\n');
}
function renderExport(){
  $('#export-out').value = exportFormat === 'json' ? JSON.stringify(questions, null, 2) : toCSV(questions);
}
$('#btn-show-json').onclick = () => { exportFormat = 'json'; renderExport(); $('#export-msg').textContent = ''; };
$('#btn-show-csv').onclick = () => { exportFormat = 'csv'; renderExport(); $('#export-msg').textContent = ''; };
$('#export-out').addEventListener('focus', e => e.target.select());
$('#btn-copy').onclick = () => {
  const txt = $('#export-out').value;
  $('#export-out').select();
  const done = () => $('#export-msg').textContent = 'Copié. Colle-le dans un fichier .' + exportFormat + '.';
  const fail = () => $('#export-msg').textContent = 'Copie refusée : le texte est sélectionné, copie-le avec Ctrl+C (ou Cmd+C).';
  try {
    navigator.clipboard.writeText(txt).then(done, () => { document.execCommand && document.execCommand('copy') ? done() : fail(); });
  } catch (e) { fail(); }
};

/* ---------- Import JSON ---------- */
$('#import-file').addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (!Array.isArray(data) || !data.every(isValidQuestion)) throw new Error('format');
      questions = data.map((q, i) => ({
        id: q.id || ('q' + Date.now() + i),
        categorie: q.categorie || 'Sans catégorie',
        question: q.question,
        choix: q.choix,
        bonne: q.bonne,
        explication: q.explication || '',
        source: q.source || ''
      }));
      saveQuestions(); renderAdmin();
      $('#import-msg').textContent = questions.length + ' question(s) importée(s).';
    } catch (err) {
      $('#import-msg').textContent = 'Fichier invalide : il doit contenir une liste de questions au format JSON exporté.';
    }
  };
  reader.readAsText(file);
});
