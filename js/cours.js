/* =========================================================
   Cours interactif : machine à remonter le temps, étapes datées,
   objets cliquables (anecdotes animées), défis vrai/faux, frise.
   Le contenu est dans cours-contenu.js.
   ========================================================= */
const CR = { ch: 0, secrets: new Set(), defis: {}, timer: null };
const TOTAL_SECRETS = COURS.reduce((a, c) => a + c.objets.length, 0);
const defisReussis = () => Object.values(CR.defis).filter(Boolean).length;

function startCours(){ show('cours'); renderChap(); }
$('#btn-cours').onclick = startCours;

function updateCoursHud(){
  $('#cours-hud').textContent = `CHAPITRE ${CR.ch + 1}/${COURS.length}`;
  $('#cours-score').textContent = `SECRETS ${CR.secrets.size}/${TOTAL_SECRETS} · DÉFIS ${defisReussis()}/${COURS.length}`;
}

/* Écran « voyage dans le temps » : les années défilent jusqu’à l’époque du chapitre */
function animateScreen(c){
  clearInterval(CR.timer);
  const big = $('#time-big'), small = $('#time-small');
  if (c.ecran.haut) { big.textContent = c.ecran.haut; small.textContent = c.ecran.bas; return; }
  const fmt = y => y < 0 ? `${-y} av. J.-C.` : String(y);
  small.textContent = `De ${fmt(c.ecran.de)} à ${fmt(c.ecran.a)}`;
  if (FX.reduce) { big.textContent = c.ecran.a; return; }
  let n = 0;
  const steps = 36, inc = (c.ecran.a - c.ecran.de) / steps;
  big.textContent = c.ecran.de;
  CR.timer = setInterval(() => {
    n++;
    big.textContent = n >= steps ? c.ecran.a : Math.round(c.ecran.de + inc * n);
    if (n >= steps) clearInterval(CR.timer);
  }, 28);
}

function blocHtml(b){
  switch (b.type) {
    case 'etape': return `
      <div class="step reveal"><span class="step-date">${esc(b.date)}</span>
        <div class="step-body"><h4>${esc(b.titre)}</h4><p>${esc(b.texte)}</p>
        ${b.attention ? `<p class="attn"><b>Attention :</b> ${esc(b.attention)}</p>` : ''}</div></div>`;
    case 'note': return `<div class="note reveal"><h4>${esc(b.titre)}</h4><p>${esc(b.texte)}</p></div>`;
    case 'retenir': return `<div class="retenir reveal"><span class="retenir-t">À retenir</span>${esc(b.texte)}</div>`;
    case 'principes': return `<h3 class="arcade-sub">${esc(b.titre)}</h3><div class="flips">` +
      b.items.map(([t, d], k) => `<button class="flip" aria-pressed="false"><span class="flip-in">
        <span class="flip-front"><b>${k + 1}</b>${esc(t)}</span><span class="flip-back">${esc(d)}</span></span></button>`).join('') + '</div>';
    case 'frise': return `<h3 class="arcade-sub">${esc(b.titre)}</h3><div class="frise">
      <div class="frise-row">${FRISE.map(([d, , z], k) => `<button class="fr-dot ${z}" data-k="${k}">${esc(d)}</button>`).join('')}</div>
      <p class="frise-info" id="frise-info">Clique sur une date pour revoir l’événement.</p>
      <p class="frise-leg"><span class="lg fr"></span>France <span class="lg monde"></span>Monde</p></div>`;
    case 'fin': return `<div class="fin reveal"><div class="badge-fin" id="badge-fin"></div>
      <div class="row"><button class="px-btn" data-fin="quiz">Teste-toi : le quiz</button><button class="px-btn alt" data-fin="mission">Mission président</button></div>
      <details class="sources"><summary>Sources pour approfondir</summary><ul>${SOURCES_COURS.map(s => `<li>${esc(s)}</li>`).join('')}</ul></details></div>`;
  }
  return '';
}

function renderBadge(){
  const el = $('#badge-fin');
  if (!el) return;
  const s = CR.secrets.size, d = defisReussis();
  const titre = s === TOTAL_SECRETS && d === COURS.length ? 'Diplôme de citoyen éclairé : mention excellence !'
    : s + d >= (TOTAL_SECRETS + COURS.length) / 2 ? 'Diplôme de citoyen éclairé' : 'Apprenti citoyen';
  el.innerHTML = `<b>${titre}</b>${s} secret${s > 1 ? 's' : ''} découvert${s > 1 ? 's' : ''} sur ${TOTAL_SECRETS} · ${d} défi${d > 1 ? 's' : ''} réussi${d > 1 ? 's' : ''} sur ${COURS.length}` +
    (s < TOTAL_SECRETS ? '<br><small>Il reste des objets à découvrir dans les chapitres précédents !</small>' : '');
}

function renderObjets(c){
  const aside = $('#cours-objets');
  $('#cours-grid').classList.toggle('solo', !c.objets.length);
  aside.hidden = !c.objets.length;
  aside.innerHTML = c.objets.length ? '<p class="obj-title">Objets à découvrir</p>' + c.objets.map((o, k) => {
    const found = CR.secrets.has(`${CR.ch}-${k}`);
    return `<button class="objet ${found ? 'found' : ''}" data-o="${k}" aria-label="${found ? esc(o.titre) : 'Objet mystère ' + esc(o.date)}">
      <canvas data-icon="${o.icon}" width="12" height="12" aria-hidden="true"></canvas>
      <span class="obj-date">${esc(o.date)}</span><span class="obj-q">${found ? esc(o.titre) : '???'}</span></button>`;
  }).join('') : '';
  $$('#cours-objets canvas').forEach(cv => FX.drawIcon(cv, cv.dataset.icon));
}

function renderDefi(c){
  const done = CR.defis[CR.ch];
  $('#cours-defi').innerHTML = `<div class="defi-box"><span class="defi-t">Défi éclair : vrai ou faux ?</span>
    <p>${esc(c.defi.q)}</p>
    <div class="row"><button class="px-btn" data-v="1" ${done !== undefined ? 'disabled' : ''}>Vrai</button><button class="px-btn alt" data-v="0" ${done !== undefined ? 'disabled' : ''}>Faux</button></div>
    <div class="defi-res" id="defi-res">${done !== undefined ? defiTexte(done, c) : ''}</div></div>`;
}
const defiTexte = (ok, c) => `<span class="${ok ? 'ok' : 'ko'}">${ok ? 'Bravo !' : 'Raté !'}</span> C’est ${c.defi.vrai ? 'vrai' : 'faux'}. ${esc(c.defi.exp)}`;

function renderChap(){
  const c = COURS[CR.ch];
  $('#chap-tabs').innerHTML = COURS.map((x, i) =>
    `<button class="chap-tab ${i === CR.ch ? 'on' : ''}" data-ch="${i}" ${i === CR.ch ? 'aria-current="step"' : ''}><span>${i + 1}</span>${esc(x.court)}</button>`).join('');
  $('#cours-title').textContent = c.titre;
  $('#cours-accroche').textContent = c.accroche;
  $('#cours-main').innerHTML = c.blocs.filter(b => b.type !== 'fin').map(blocHtml).join('');
  $('#cours-fin').innerHTML = c.blocs.filter(b => b.type === 'fin').map(blocHtml).join('');
  renderObjets(c);
  renderDefi(c);
  renderBadge();
  updateCoursHud();
  animateScreen(c);
  $('#tl-marker').style.left = (CR.ch / (COURS.length - 1) * 100) + '%';
  $('#chap-prev').disabled = CR.ch === 0;
  $('#chap-next').textContent = CR.ch === COURS.length - 1 ? 'Revenir au début ↺' : 'Chapitre suivant ▶';
  revealAll();
}
function goChap(i){
  CR.ch = (i + COURS.length) % COURS.length;
  renderChap();
  $('#cours').scrollIntoView({ behavior: FX.reduce ? 'auto' : 'smooth', block: 'start' });
}

/* Apparition progressive des étapes au défilement */
const revealObs = 'IntersectionObserver' in window
  ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); revealObs.unobserve(e.target); } }), { threshold: 0.12 })
  : null;
function revealAll(){
  $$('#cours-main .reveal, #cours-fin .reveal').forEach(el => { if (revealObs && !FX.reduce) revealObs.observe(el); else el.classList.add('in'); });
}

/* Anecdote animée */
let anecReturn = null;
function openAnec(o, btn){
  FX.drawIcon($('#anec-ico'), o.icon);
  $('#anec-date').textContent = o.date;
  $('#anec-title').textContent = o.titre;
  $('#anec-text').textContent = o.texte;
  const a = $('#anec');
  a.hidden = false;
  const card = a.querySelector('.anec-card');
  card.style.animation = 'none'; void card.offsetWidth; card.style.animation = '';
  const ico = $('#anec-ico');
  ico.style.animation = 'none'; void ico.offsetWidth; ico.style.animation = '';
  const r = btn.getBoundingClientRect();
  FX.fireworks(1, { x: r.left + r.width / 2, y: r.top + r.height / 2 });
  anecReturn = btn;
  $('#anec-ok').focus();
}
function closeAnec(){
  $('#anec').hidden = true;
  renderObjets(COURS[CR.ch]);
  renderBadge();
  const again = anecReturn && $(`#cours-objets [data-o="${anecReturn.dataset.o}"]`);
  if (again) again.focus();
}
$('#anec-ok').onclick = closeAnec;
$('#anec').addEventListener('click', e => { if (e.target.id === 'anec') closeAnec(); });

/* Clics dans le cours */
$('#cours').addEventListener('click', e => {
  const tab = e.target.closest('[data-ch]');
  if (tab) return goChap(Number(tab.dataset.ch));
  const obj = e.target.closest('[data-o]');
  if (obj) {
    const k = Number(obj.dataset.o);
    CR.secrets.add(`${CR.ch}-${k}`);
    updateCoursHud();
    return openAnec(COURS[CR.ch].objets[k], obj);
  }
  const flip = e.target.closest('.flip');
  if (flip) { flip.classList.toggle('on'); flip.setAttribute('aria-pressed', flip.classList.contains('on')); return; }
  const dot = e.target.closest('.fr-dot');
  if (dot) {
    const [d, t] = FRISE[Number(dot.dataset.k)];
    $$('.fr-dot').forEach(x => x.classList.toggle('on', x === dot));
    $('#frise-info').innerHTML = `<b>${esc(d)}</b> · ${esc(t)}`;
    return;
  }
  const v = e.target.closest('[data-v]');
  if (v && CR.defis[CR.ch] === undefined) {
    const c = COURS[CR.ch], ok = (v.dataset.v === '1') === c.defi.vrai;
    CR.defis[CR.ch] = ok;
    $$('#cours-defi [data-v]').forEach(b => b.disabled = true);
    $('#defi-res').innerHTML = defiTexte(ok, c);
    if (ok) { const r = v.getBoundingClientRect(); FX.fireworks(1, { x: r.left + r.width / 2, y: r.top }); }
    else { const box = $('#cours-defi .defi-box'); box.classList.remove('shake'); void box.offsetWidth; box.classList.add('shake'); }
    updateCoursHud(); renderBadge();
    return;
  }
  const fin = e.target.closest('[data-fin]');
  if (fin) {
    if (fin.dataset.fin === 'quiz') { renderCategories(); show('categories'); }
    else startSimulation();
  }
});
$('#chap-prev').onclick = () => goChap(CR.ch - 1);
$('#chap-next').onclick = () => goChap(CR.ch + 1);
document.addEventListener('keydown', e => {
  if (!$('#cours').classList.contains('active')) return;
  if (e.key === 'Escape' && !$('#anec').hidden) return closeAnec();
  if (!$('#anec').hidden || (e.target.closest && e.target.closest('input,textarea'))) return;
  if (e.key === 'ArrowRight') goChap(CR.ch + 1);
  if (e.key === 'ArrowLeft' && CR.ch > 0) goChap(CR.ch - 1);
});
