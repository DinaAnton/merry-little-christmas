/* Santa's Factory: Sorting Chaos */
(() => {
'use strict';
const W = 1920, H = 1080;
const $ = (id) => document.getElementById(id);
const canvas = $('game'), ctx = canvas.getContext('2d');
const stage = $('stage');
const SHAPES = ['box', 'ball', 'star'];
const COLORS = ['red', 'green', 'blue'];
const COLHEX = { red: '#ff4d4d', green: '#4ee06b', blue: '#4aa3ff' };

/* ---------------- levels ---------------- */
const LEVELS = [
  { time: 45, rule: 'color', speed: [140, 205], spawn: [1.9, 1.3],
    title: 'Sort by COLOR', text: 'Drag each gift into the sack of the same color.' },
  { time: 45, rule: 'shape', speed: [150, 215], spawn: [1.8, 1.2],
    title: 'Sort by SHAPE', text: 'The sacks are plain now! Match the shape on the golden sign: box, ball or star.' },
  { time: 60, rule: 'mixed', speed: [190, 275], spawn: [1.4, 0.95], switchEvery: [8, 11],
    title: 'Mixed Up!', text: 'The rule SWITCHES between COLOR and SHAPE. Keep an eye on the sign at the top!' },
];

/* ---------------- layout ---------------- */
const BELT = { x: 260, y: 872, w: 1640, gy: 846, xEnd: 1880 };
const BAGS = [0, 1, 2].map((i) => ({ i, x: 700 + i * 410, cy: 650, w: 240, pulse: 0, hover: 0, flash: 0 }));
const ELF = { x: 130, bottom: 1056, sc: 0.50 };

/* ---------------- state ---------------- */
const IMG = {};
let GRAY = [], SIL = {};
let state = 'loading';          // loading | menu | intro | play | levelEnd | finale
let paused = false;
let time = 0, lvl = 0, L = LEVELS[0];
let timeLeft = 0, lvlElapsed = 0, rule = 'color', modeBlend = 0, nextSwitch = 0;
let score = 0, combo = 0, bestCombo = 0, delivered = 0, mistakes = 0, shownScore = 0;
let gifts = [], parts = [], floats = [];
let spawnT = 0, beltOff = 0, beltSpeed = 120;
let elf = { mood: 'happy', moodT: 0, jump: 0 };
let drag = null, introT = 0, endT = 0, lastTick = -1, fin = null, snow = [];
const view = { s: 1, ox: 0, oy: 0 };
let k = 1;

/* ---------------- loading ---------------- */
const FILES = ['window_mask.png', 'bg_workshop.jpg', 'bg_night.jpg', 'elf_happy.png', 'elf_sad.png', 'bag_red.png', 'bag_green.png',
  'bag_blue.png', 'conveyor.png', 'sleigh.png'];
SHAPES.forEach((s) => COLORS.forEach((c) => FILES.push(`gift_${s}_${c}.png`)));

function loadImg(f) {
  return new Promise((res) => {
    const im = new Image();
    im.onload = () => { IMG[f.replace(/\.\w+$/, '')] = im; res(); };
    im.onerror = () => { console.warn('missing', f); res(); };
    im.src = 'assets/' + f;
  });
}
function mk(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function burlap(img) {
  const c = mk(img.width, img.height), g = c.getContext('2d');
  g.drawImage(img, 0, 0);
  g.globalCompositeOperation = 'color'; g.fillStyle = '#d9b784'; g.fillRect(0, 0, c.width, c.height);
  g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(255,238,205,.34)'; g.fillRect(0, 0, c.width, c.height);
  g.globalCompositeOperation = 'destination-in'; g.drawImage(img, 0, 0);
  return c;
}
function silhouette(img) {
  const c = mk(img.width, img.height), g = c.getContext('2d');
  g.drawImage(img, 0, 0);
  g.globalCompositeOperation = 'source-in'; g.fillStyle = '#ffd86b'; g.fillRect(0, 0, c.width, c.height);
  return c;
}
function prepare() {
  GRAY = COLORS.map((c) => burlap(IMG['bag_' + c]));
  SHAPES.forEach((s) => { SIL[s] = silhouette(IMG['gift_' + s + '_red']); });
}

/* ---------------- resize ---------------- */
function resize() {
  const s = Math.min(innerWidth / W, innerHeight / H);
  view.s = s; view.ox = (innerWidth - W * s) / 2; view.oy = (innerHeight - H * s) / 2;
  stage.style.transform = `translate(${view.ox}px,${view.oy}px) scale(${s})`;
  k = Math.min(2, Math.max(1, s * (window.devicePixelRatio || 1)));
  canvas.width = Math.round(W * k); canvas.height = Math.round(H * k);
  const portrait = innerHeight > innerWidth * 1.05;
  $('rotate').style.display = portrait ? 'flex' : 'none';
  if (portrait && state === 'play' && !paused) pauseGame(true);
}
window.addEventListener('resize', resize);

/* ---------------- helpers ---------------- */
const rnd = (a, b) => a + Math.random() * (b - a);
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const ease = (t) => t * t * (3 - 2 * t);
const show = (id) => $(id).classList.remove('hidden');
const hide = (id) => $(id).classList.add('hidden');

function newGift(x) {
  return { shape: SHAPES[(Math.random() * 3) | 0], color: COLORS[(Math.random() * 3) | 0],
    x: x, y: BELT.gy, sc: 0, rot: 0, st: 'belt', vx: 0, vy: 0, t: 0, wob: Math.random() * 6 };
}
function giftImg(g) { return IMG[`gift_${g.shape}_${g.color}`]; }

function burst(x, y, cols, n = 26) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, sp = rnd(160, 520);
    parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 260, g: 900, r: rnd(5, 11),
      col: cols[(Math.random() * cols.length) | 0], life: rnd(.6, 1.1), max: 1.1, rot: Math.random() * 6, vr: rnd(-8, 8), kind: Math.random() < .5 ? 'conf' : 'spark' });
  }
}
function floatText(x, y, txt, col = '#ffe27a', size = 64) { floats.push({ x, y, txt, col, size, life: 1.2 }); }

/* ---------------- banner / hint ---------------- */
function banner(txt) {
  const b = $('banner'); b.textContent = txt; b.classList.remove('go'); void b.offsetWidth; b.classList.add('go');
}

/* ---------------- game flow ---------------- */
function startRun() {
  score = 0; combo = 0; bestCombo = 0; delivered = 0; mistakes = 0; shownScore = 0;
  gifts = []; parts = []; floats = [];
  hide('menu'); hide('results'); hide('bubble'); hide('pause');
  $('btnPause').classList.remove('hidden');
  show('hud');
  startIntro(0);
}
function startIntro(n) {
  lvl = n; L = LEVELS[n]; state = 'intro'; paused = false; gifts = []; drag = null;
  $('inLevel').textContent = 'LEVEL ' + (n + 1);
  $('inTitle').textContent = L.title;
  $('inText').textContent = L.text;
  $('inBar').style.width = '0%';
  show('intro');
  rule = L.rule === 'mixed' ? 'color' : L.rule;
  introT = 0;
  updateHud(true);
}
function beginLevel() {
  hide('intro');
  state = 'play';
  timeLeft = L.time; lvlElapsed = 0; spawnT = 0.3; lastTick = -1;
  rule = L.rule === 'mixed' ? 'color' : L.rule;
  if (L.switchEvery) nextSwitch = rnd(...L.switchEvery) - 2;
  SFX.start();
  banner('GO!');
  const h = $('hint');
  if (lvl === 0) { h.classList.add('on'); setTimeout(() => h.classList.remove('on'), 7000); }
}
function endLevel() {
  state = 'levelEnd'; endT = 0; drag = null;
  SFX.timeup();
  banner("Time's up!");
  combo = 0;
  gifts.forEach((g) => { if (g.st !== 'sink') { g.st = 'fall'; g.vx = rnd(-120, 220); g.vy = rnd(-500, -200); } });
}
function sacksFor(n) { return n <= 0 ? 0 : clamp(Math.round(n / 6), 1, 10); }
function starsFor(n) { return n >= 60 ? 3 : n >= 40 ? 2 : n >= 20 ? 1 : 0; }

function startFinale() {
  state = 'finale';
  hide('hud'); $('btnPause').classList.add('hidden'); $('hint').classList.remove('on');
  const n = sacksFor(delivered), stars = starsFor(delivered);
  const tAll = 1.0 + Math.max(0, n - 1) * 0.42 + 0.75;
  fin = { t: 0, n, stars, tAll, tBubble: tAll + 0.4, flags: {}, landed: [], resultsShown: false };
  fin.tTake = n > 0 ? fin.tBubble + 3.1 : Infinity;
  fin.tResults = n > 0 ? fin.tTake + 1.5 : fin.tBubble + 2.6;
  initSnow();
  parts = []; floats = [];
  elf.mood = stars > 0 ? 'happy' : 'sad';
}
function showResults() {
  if (fin.resultsShown) return;
  fin.resultsShown = true;
  hide('bubble');
  const titles = ['Oh no, try again!', 'Good effort!', 'Great job!', 'Perfect Christmas!'];
  $('resTitle').textContent = titles[fin.stars];
  $('rScore').textContent = score; $('rGifts').textContent = delivered;
  $('rMiss').textContent = mistakes; $('rCombo').textContent = bestCombo;
  let best = 0;
  try { best = +localStorage.getItem('sf_best') || 0; } catch (e) {}
  const isNew = score > best;
  if (isNew) { best = score; try { localStorage.setItem('sf_best', String(score)); } catch (e) {} }
  $('resBest').textContent = isNew && score > 0 ? '★ New high score! ★' : 'High score: ' + best;
  $('resMsg').textContent = `${fin.n} ${fin.n === 1 ? 'sack' : 'sacks'} loaded on the sleigh`;
  const st = $('stars').children;
  for (let i = 0; i < 3; i++) {
    st[i].classList.remove('got');
    if (i < fin.stars) setTimeout(() => { st[i].classList.add('got'); SFX.ding(i); }, 500 + i * 550);
  }
  show('results');
}

/* ---------------- pause ---------------- */
function pauseGame(v) {
  if (state !== 'play') return;
  paused = v;
  if (v) { show('pause'); if (drag) { releaseDrag(true); } } else hide('pause');
  SFX.click();
}

/* ---------------- HUD ---------------- */
function updateHud(force) {
  if (Math.abs(shownScore - score) > 0.5) shownScore += (score - shownScore) * 0.25 + Math.sign(score - shownScore) * 0.5;
  else shownScore = score;
  $('vScore').textContent = Math.round(shownScore);
  $('vLevel').textContent = (lvl + 1) + '/3';
  const t = Math.max(0, Math.ceil(timeLeft));
  $('vTime').textContent = state === 'intro' ? L.time : t;
  $('pTime').classList.toggle('low', state === 'play' && timeLeft <= 10);
  const vr = $('vRule');
  vr.innerHTML = rule === 'color' ? '<span class="c">COLOR</span>' : '<span class="s">SHAPE</span>';
  const m = 1 + Math.min(2, Math.floor(combo / 5));
  const cb = $('combo');
  if (combo >= 3) { cb.textContent = 'COMBO x' + m; cb.classList.add('on'); } else cb.classList.remove('on');
}

/* ---------------- input ---------------- */
function toStage(e) { return { x: (e.clientX - view.ox) / view.s, y: (e.clientY - view.oy) / view.s }; }
canvas.addEventListener('pointerdown', (e) => {
  SFX.init();
  if (state === 'finale') { if (fin.t < fin.tResults) { fin.t = fin.tResults; } return; }
  if (state !== 'play' || paused || drag) return;
  const p = toStage(e), touch = e.pointerType === 'touch';
  const rx = touch ? 110 : 90, ry = touch ? 105 : 85;
  for (let i = gifts.length - 1; i >= 0; i--) {
    const g = gifts[i];
    if ((g.st === 'belt' || g.st === 'back') && Math.abs(p.x - g.x) < rx && Math.abs(p.y - g.y) < ry) {
      g.st = 'drag'; g.t = 0;
      drag = { g, id: e.pointerId, dx: g.x - p.x, dy: g.y - p.y, lift: touch ? -70 : 0 };
      gifts.splice(i, 1); gifts.push(g);
      canvas.setPointerCapture(e.pointerId);
      SFX.pick();
      return;
    }
  }
});
canvas.addEventListener('pointermove', (e) => {
  if (!drag || e.pointerId !== drag.id) return;
  const p = toStage(e);
  drag.g.x = clamp(p.x + drag.dx, 40, W - 40);
  drag.g.y = clamp(p.y + drag.dy + drag.lift, 60, H - 40);
});
function onUp(e) { if (drag && e.pointerId === drag.id) releaseDrag(false); }
canvas.addEventListener('pointerup', onUp);
canvas.addEventListener('pointercancel', onUp);

function bagAt(x, y) {
  for (const b of BAGS) if (Math.abs(x - b.x) < 150 && y > 430 && y < 800) return b;
  return null;
}
function releaseDrag(cancel) {
  const g = drag.g; drag = null;
  BAGS.forEach((b) => (b.hover = 0));
  const b = cancel ? null : bagAt(g.x, g.y);
  if (!b) { g.st = 'back'; g.t = 0; SFX.drop(); return; }
  const ok = rule === 'color' ? g.color === COLORS[b.i] : g.shape === SHAPES[b.i];
  if (ok) {
    combo++; bestCombo = Math.max(bestCombo, combo); delivered++;
    const mult = 1 + Math.min(2, Math.floor(combo / 5));
    const pts = 10 * mult; score += pts;
    g.st = 'sink'; g.t = 0; g.tx = b.x; g.ty = b.cy - 70; g.sx = g.x; g.sy = g.y; g.bag = b;
    b.pulse = 1; b.flash = 1;
    burst(b.x, b.cy - 40, [COLHEX[COLORS[b.i]], '#ffd86b', '#fff3cf']);
    floatText(b.x, b.cy - 120, '+' + pts, '#ffe27a', 70);
    if (combo > 0 && combo % 5 === 0) { floatText(b.x, b.cy - 190, 'COMBO x' + mult + '!', '#9dffb0', 56); }
    elf.jump = 1; elf.mood = 'happy'; elf.moodT = 0;
    SFX.good(combo);
  } else {
    mistakes++; combo = 0; score = Math.max(0, score - 5);
    g.st = 'back'; g.t = 0;
    b.flash = -1;
    floatText(b.x, b.cy - 110, 'Oops! -5', '#ff8a8a', 60);
    elf.mood = 'sad'; elf.moodT = 1.3;
    SFX.bad();
  }
}

/* ---------------- update ---------------- */
function curSpeed() {
  if (state === 'play') { const p = 1 - timeLeft / L.time; return lerp(L.speed[0], L.speed[1], p); }
  if (state === 'levelEnd' || state === 'intro') return 0;
  return 120;
}
function update(dt) {
  time += dt;
  beltSpeed += (curSpeed() - beltSpeed) * Math.min(1, dt * 4);
  beltOff = (beltOff + beltSpeed * dt) % 56;
  modeBlend += ((rule === 'shape' ? 1 : 0) - modeBlend) * Math.min(1, dt * 6);
  elf.jump = Math.max(0, elf.jump - dt * 2.2);
  if (elf.mood === 'sad' && state !== 'finale') { elf.moodT -= dt; if (elf.moodT <= 0) elf.mood = 'happy'; }

  if (state === 'play' && !paused) {
    timeLeft -= dt; lvlElapsed += dt;
    const sec = Math.ceil(timeLeft);
    if (timeLeft <= 10 && sec !== lastTick && sec > 0) { lastTick = sec; SFX.tick(); }
    if (timeLeft <= 0) { timeLeft = 0; endLevel(); }
    if (L.switchEvery && lvlElapsed > nextSwitch && timeLeft > 4) {
      rule = rule === 'color' ? 'shape' : 'color';
      nextSwitch = lvlElapsed + rnd(...L.switchEvery);
      banner('Now sort by ' + rule.toUpperCase() + '!');
      SFX.swap();
    }
  }
  if (state === 'intro') {
    introT += dt; $('inBar').style.width = Math.min(100, introT / 3.8 * 100) + '%';
    if (introT > 3.8) beginLevel();
  }
  if (state === 'levelEnd') {
    endT += dt;
    if (endT > 2) { if (lvl < 2) startIntro(lvl + 1); else startFinale(); }
  }

  // spawning
  if ((state === 'play' && !paused) || state === 'menu') {
    spawnT -= dt;
    if (spawnT <= 0) {
      const p = state === 'play' ? 1 - timeLeft / L.time : 0.3;
      const iv = state === 'play' ? lerp(L.spawn[0], L.spawn[1], p) : 1.5;
      spawnT = iv * rnd(0.85, 1.15);
      gifts.push(newGift(BELT.x + 50));
    }
  }

  const frozen = paused;
  for (let i = gifts.length - 1; i >= 0; i--) {
    const g = gifts[i];
    if (frozen) break;
    g.t += dt;
    g.sc += (1 - g.sc) * Math.min(1, dt * 10);
    if (g.st === 'belt') {
      g.x += beltSpeed * dt; g.y = BELT.gy; g.rot = Math.sin(time * 3 + g.wob) * 0.03;
      if (g.x > BELT.xEnd) { g.st = 'fall'; g.vx = beltSpeed * 0.8; g.vy = 0; }
    } else if (g.st === 'drag') {
      g.rot = lerp(g.rot, clamp((drag ? (g.x - (drag.g.px || g.x)) : 0) * 0.004, -0.25, 0.25), 0.2);
      g.px = g.x;
    } else if (g.st === 'back') {
      g.x += beltSpeed * dt * 0.6;
      g.y += (BELT.gy - g.y) * Math.min(1, dt * 9);
      g.rot *= 0.85;
      if (Math.abs(g.y - BELT.gy) < 6) { g.st = 'belt'; g.y = BELT.gy; }
    } else if (g.st === 'fall') {
      g.x += g.vx * dt; g.y += g.vy * dt; g.vy += 1900 * dt; g.rot += dt * 4;
      if (g.y > H + 200) gifts.splice(i, 1);
    } else if (g.st === 'sink') {
      const u = Math.min(1, g.t / 0.32), e = ease(u);
      g.x = lerp(g.sx, g.tx, e); g.y = lerp(g.sy, g.ty, e) - Math.sin(u * Math.PI) * 60;
      g.sc = 1 - e * 0.72; g.rot += dt * 6;
      if (u >= 1) gifts.splice(i, 1);
    }
  }
  // hover highlight
  BAGS.forEach((b) => {
    const target = drag && bagAt(drag.g.x, drag.g.y) === b ? 1 : 0;
    b.hover += (target - b.hover) * Math.min(1, dt * 14);
    b.pulse = Math.max(0, b.pulse - dt * 2.6);
    b.flash += (0 - b.flash) * Math.min(1, dt * 5);
  });
  // particles
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i]; p.life -= dt;
    if (p.life <= 0) { parts.splice(i, 1); continue; }
    p.vy += (p.g || 0) * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += (p.vr || 0) * dt;
  }
  for (let i = floats.length - 1; i >= 0; i--) { const f = floats[i]; f.life -= dt; f.y -= 70 * dt; if (f.life <= 0) floats.splice(i, 1); }
  if (state === 'play' || state === 'intro' || state === 'levelEnd') updateHud();
  if (state === 'finale') updateFinale(dt);
  updateSnow(dt);
}

/* ---------------- drawing ---------------- */
function drawElf(x, bottom, sc, mood, extraJump = 0) {
  const img = IMG[mood === 'sad' ? 'elf_sad' : 'elf_happy']; if (!img) return;
  const w = img.width * sc, h = img.height * sc;
  const bob = Math.abs(Math.sin(time * 3)) * 5;
  const jump = Math.sin(clamp(elf.jump, 0, 1) * Math.PI) * 55 + extraJump;
  const shake = mood === 'sad' ? Math.sin(time * 40) * 3 : 0;
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(x, bottom - 4, w * 0.45, 12, 0, 0, 7); ctx.fill();
  ctx.translate(x + shake, bottom - bob - jump);
  ctx.drawImage(img, -w / 2, -h, w, h);
  ctx.restore();
}
function drawBelt() {
  const im = IMG.conveyor; if (!im) return;
  const h = BELT.w * im.height / im.width;
  ctx.drawImage(im, BELT.x, BELT.y, BELT.w, h);
  // moving slat highlights on the belt top
  ctx.save();
  ctx.beginPath(); ctx.rect(BELT.x + 24, BELT.y + 10, BELT.w - 48, h * 0.30); ctx.clip();
  ctx.strokeStyle = 'rgba(255,255,255,.10)'; ctx.lineWidth = 6;
  for (let x = BELT.x - 60 + beltOff; x < BELT.x + BELT.w + 60; x += 56) {
    ctx.beginPath(); ctx.moveTo(x, BELT.y + 10 + h * 0.30); ctx.lineTo(x + 26, BELT.y + 10); ctx.stroke();
  }
  ctx.restore();
}
function drawGift(g) {
  const im = giftImg(g); if (!im) return;
  const lift = g.st === 'drag' ? 1.15 : 1;
  const s = 0.85 * g.sc * lift;
  const w = im.width * s, h = im.height * s;
  if (g.st === 'belt' || g.st === 'back' || g.st === 'drag') {
    ctx.fillStyle = 'rgba(0,0,0,.30)';
    ctx.beginPath(); ctx.ellipse(g.st === 'drag' ? g.x + 14 : g.x, g.st === 'drag' ? g.y + h * .55 : BELT.gy + h * .44, w * .42, 12, 0, 0, 7); ctx.fill();
  }
  ctx.save(); ctx.translate(g.x, g.y); ctx.rotate(g.rot);
  if (g.st === 'drag') { ctx.shadowColor = 'rgba(255,230,140,.9)'; ctx.shadowBlur = 28; }
  ctx.globalAlpha = g.st === 'sink' ? clamp(1.4 - g.t / 0.32 * 0.9, 0, 1) : 1;
  ctx.drawImage(im, -w / 2, -h / 2, w, h);
  ctx.restore();
}
function drawBag(b) {
  const im = IMG['bag_' + COLORS[b.i]]; if (!im) return;
  const w = b.w, h = w * im.height / im.width;
  const pul = Math.sin((1 - b.pulse) * Math.PI * 3) * 0.10 * b.pulse;
  const sx = 1 + pul + b.hover * 0.05, sy = 1 - pul + b.hover * 0.05;
  const bottom = b.cy + h / 2;
  if (b.hover > 0.02 || Math.abs(b.flash) > 0.02) {
    const gr = ctx.createRadialGradient(b.x, b.cy, 20, b.x, b.cy, 190);
    const col = b.flash < 0 ? '255,70,70' : '255,225,120';
    gr.addColorStop(0, `rgba(${col},${0.55 * Math.max(b.hover, Math.abs(b.flash))})`); gr.addColorStop(1, `rgba(${col},0)`);
    ctx.fillStyle = gr; ctx.fillRect(b.x - 200, b.cy - 200, 400, 400);
  }
  ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(b.x, bottom - 2, w * 0.5, 16, 0, 0, 7); ctx.fill();
  ctx.save(); ctx.translate(b.x, bottom); ctx.scale(sx, sy);
  ctx.drawImage(im, -w / 2, -h, w, h);
  if (modeBlend > 0.01) {
    ctx.globalAlpha = modeBlend; ctx.drawImage(GRAY[b.i], -w / 2, -h, w, h);
    // golden sign with shape silhouette
    ctx.globalAlpha = modeBlend;
    const px = 0, py = -h * 0.36, r = 58;
    const gr = ctx.createRadialGradient(px - 14, py - 14, 6, px, py, r);
    gr.addColorStop(0, '#6b3a1c'); gr.addColorStop(1, '#2b1208');
    ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(px, py, r, 0, 7); ctx.fill();
    ctx.lineWidth = 7; ctx.strokeStyle = '#ffd86b'; ctx.stroke();
    const sil = SIL[SHAPES[b.i]], sw = 74, sh = sw * sil.height / sil.width;
    ctx.drawImage(sil, px - sw / 2, py - sh / 2, sw, sh);
  }
  ctx.restore();
}
function drawParts() {
  ctx.save();
  parts.forEach((p) => {
    const a = clamp(p.life / 0.5, 0, 1);
    ctx.globalAlpha = a; ctx.fillStyle = p.col;
    if (p.kind === 'conf') { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillRect(-p.r, -p.r * 0.5, p.r * 2, p.r); ctx.restore(); }
    else if (p.kind === 'snow') { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill(); }
    else { ctx.globalCompositeOperation = 'lighter'; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * a + 1, 0, 7); ctx.fill(); ctx.globalCompositeOperation = 'source-over'; }
  });
  ctx.restore();
  ctx.save(); ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  floats.forEach((f) => {
    ctx.globalAlpha = clamp(f.life * 2, 0, 1);
    ctx.font = `700 ${f.size}px "Mountains of Christmas", cursive`;
    ctx.lineWidth = 10; ctx.strokeStyle = '#5a070c'; ctx.strokeText(f.txt, f.x, f.y);
    ctx.fillStyle = f.col; ctx.fillText(f.txt, f.x, f.y);
  });
  ctx.restore();
}

/* snow falling OUTSIDE the window only (clipped to the glass panes by a mask) */
const WIN = { x: 690, y: 90, w: 550, h: 390 };
let wSnow = [], wCanvas = null;
function initWinSnow() {
  wSnow = [];
  for (let i = 0; i < 110; i++) wSnow.push({ x: Math.random() * WIN.w, y: Math.random() * WIN.h, r: 1.2 + Math.random() * 2.6, v: 25 + Math.random() * 45, ph: Math.random() * 6 });
  wCanvas = mk(WIN.w, WIN.h);
}
function drawWinSnow(dt) {
  if (!wCanvas || !IMG.window_mask) return;
  const g = wCanvas.getContext('2d');
  g.clearRect(0, 0, WIN.w, WIN.h);
  g.fillStyle = '#fff';
  wSnow.forEach((f) => {
    if (!paused) { f.y += f.v * dt; f.x += Math.sin(time * 0.8 + f.ph) * 10 * dt - 6 * dt; if (f.y > WIN.h + 5 || f.x < -5) { f.y = -5; f.x = Math.random() * (WIN.w + 20); } }
    g.globalAlpha = 0.55 + f.r / 8; g.beginPath(); g.arc(f.x, f.y, f.r, 0, 7); g.fill();
  });
  g.globalAlpha = 1; g.globalCompositeOperation = 'destination-in'; g.drawImage(IMG.window_mask, 0, 0); g.globalCompositeOperation = 'source-over';
  ctx.drawImage(wCanvas, WIN.x, WIN.y);
}

function drawGame(dt) {
  ctx.drawImage(IMG.bg_workshop, 0, 0, W, H);
  drawWinSnow(dt);
  drawBelt();
  if (state !== 'menu') BAGS.forEach(drawBag);
  gifts.forEach((g) => { if (g.st !== 'drag') drawGift(g); });
  if (state !== 'menu') drawElf(ELF.x, ELF.bottom, ELF.sc, elf.mood);
  gifts.forEach((g) => { if (g.st === 'drag') drawGift(g); });
  drawParts();
}

/* ---------------- snow & finale ---------------- */
function initSnow() {
  snow = [];
  for (let i = 0; i < 280; i++) snow.push(mkFlake(true));
}
function mkFlake(rand) {
  const layer = Math.random();
  return { x: Math.random() * (W + 200) - 100, y: rand ? Math.random() * H : -20, r: 1.5 + layer * 5.5,
    v: 40 + layer * 130, ph: Math.random() * 6.28, a: 0.45 + layer * 0.5 };
}
function updateSnow(dt) {
  if (state !== 'finale') return;
  snow.forEach((f, i) => {
    f.y += f.v * dt; f.x += Math.sin(time * 0.9 + f.ph) * 26 * dt - 18 * dt * (f.r / 7);
    if (f.y > H + 10 || f.x < -120) snow[i] = mkFlake(false);
  });
}
function drawSnow() {
  ctx.save(); ctx.fillStyle = '#fff';
  snow.forEach((f) => { ctx.globalAlpha = f.a; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 7); ctx.fill(); });
  ctx.restore();
}

const SLEIGH = { x: 610, y: 600, w: 1000 };
const SLOTS = [[.115,.56],[.155,.56],[.195,.56],[.235,.56],[.135,.47],[.175,.47],[.215,.47],[.155,.38],[.195,.38],[.175,.29]];
function slotPos(i) { const sh = SLEIGH.w * IMG.sleigh.height / IMG.sleigh.width; return [SLOTS[i][0] * SLEIGH.w, SLOTS[i][1] * sh]; }

function updateFinale(dt) {
  fin.t += dt;
  const t = fin.t;
  // sacks leaving the elf
  for (let i = 0; i < fin.n; i++) {
    const t0 = 1.0 + i * 0.42;
    if (t >= t0 + 0.7 && !fin.flags['l' + i]) {
      fin.flags['l' + i] = 1; fin.landed.push(i);
      SFX.thump();
      const [lx, ly] = slotPos(i);
      burst(SLEIGH.x + lx, SLEIGH.y + ly, ['#fff3cf', '#ffd86b', '#ffffff'], 10);
      elf.jump = 1;
    }
    if (t >= t0 && !fin.flags['s' + i]) { fin.flags['s' + i] = 1; SFX.pick(); }
  }
  if (t >= fin.tBubble && !fin.flags.bubble) {
    fin.flags.bubble = 1;
    const msgs = ['Hmm... the sleigh is empty. Let\'s try again!', 'Ho ho ho! Thank you!\nSee you next year!', 'Ho ho ho! Thank you!', 'Ho ho ho! Thank you, Head Elf! You are the best!'];
    $('bubble').innerHTML = msgs[fin.n === 0 ? 0 : fin.stars + 0].replace('\n', '<br>');
    if (fin.n > 0 && fin.stars === 0) $('bubble').innerHTML = 'Ho ho ho! Thank you!<br>Next year, more sacks please!';
    show('bubble'); if (fin.n > 0) SFX.hoho();
  }
  if (t >= fin.tTake && !fin.flags.take) { fin.flags.take = 1; hide('bubble'); SFX.bells(22); SFX.whoosh(); }
  if (fin.flags.take) {
    const u = clamp((t - fin.tTake) / 2.6, 0, 1);
    const sh = SLEIGH.w * IMG.sleigh.height / IMG.sleigh.width;
    if (u < 1 && Math.random() < 0.9) {
      const sx = SLEIGH.x + sleighOffset(u)[0] + 20, sy = SLEIGH.y + sleighOffset(u)[1] + sh * 0.6;
      parts.push({ x: sx + rnd(0, 120), y: sy + rnd(-40, 60), vx: rnd(-160, -40), vy: rnd(-40, 60), g: 0, r: rnd(3, 8),
        col: Math.random() < .5 ? '#ffd86b' : '#ffffff', life: rnd(.5, 1), max: 1, kind: 'spark', rot: 0 });
    }
  }
  if (t >= fin.tResults) showResults();
}
function sleighOffset(u) {
  const e = Math.pow(u, 2.2);
  return [e * 1900, -(u * u * 560) + Math.sin(u * 10) * 14 * u];
}
function drawFinale() {
  const t = fin.t;
  ctx.drawImage(IMG.bg_night, 0, 0, W, H);
  const sl = IMG.sleigh, sh = SLEIGH.w * sl.height / sl.width;
  let ox = 0, oy = Math.sin(t * 2) * 4, rot = 0;
  if (fin.flags.take) { const u = clamp((t - fin.tTake) / 2.6, 0, 1); [ox, oy] = sleighOffset(u); rot = -0.14 * u; }
  // elf
  drawElf(340, 1050, 0.58, elf.mood);
  // sleigh + landed sacks
  ctx.save();
  ctx.translate(SLEIGH.x + SLEIGH.w / 2 + ox, SLEIGH.y + sh / 2 + oy); ctx.rotate(rot); ctx.translate(-SLEIGH.w / 2, -sh / 2);
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(SLEIGH.w * 0.36, sh * 0.99, SLEIGH.w * 0.32, 16, 0, 0, 7); ctx.fill();
  ctx.drawImage(sl, 0, 0, SLEIGH.w, sh);
  ctx.save(); ctx.beginPath(); ctx.rect(SLEIGH.w * 0.07, -200, SLEIGH.w * 0.5, 200 + sh * 0.605); ctx.clip();
  fin.landed.forEach((i) => {
    const im = IMG['bag_' + COLORS[i % 3]], [lx, ly] = slotPos(i);
    const w = 92, h = w * im.height / im.width;
    const pop = clamp((t - (1.0 + i * 0.42 + 0.7)) / 0.25, 0, 1);
    const sc = 1 + Math.sin(pop * Math.PI) * 0.18;
    ctx.save(); ctx.translate(lx, ly); ctx.scale(sc, sc); ctx.drawImage(im, -w / 2, -h * 0.7, w, h); ctx.restore();
  });
  ctx.restore();
  ctx.restore();
  // sacks in flight
  for (let i = 0; i < fin.n; i++) {
    const t0 = 1.0 + i * 0.42, u = (t - t0) / 0.7;
    if (u <= 0 || u >= 1) continue;
    const im = IMG['bag_' + COLORS[i % 3]], [lx, ly] = slotPos(i);
    const sx = 420, sy = 800, ex = SLEIGH.x + lx, ey = SLEIGH.y + ly;
    const x = lerp(sx, ex, u), y = lerp(sy, ey, u) - Math.sin(u * Math.PI) * 300;
    const w = lerp(150, 92, u), h = w * im.height / im.width;
    ctx.save(); ctx.translate(x, y); ctx.rotate(u * 6.28 * 0.8); ctx.drawImage(im, -w / 2, -h * 0.7, w, h); ctx.restore();
  }
  drawParts();
  drawSnow();
  // vignette for mood
  const vg = ctx.createRadialGradient(W / 2, H / 2, 500, W / 2, H / 2, 1200);
  vg.addColorStop(0, 'rgba(0,0,20,0)'); vg.addColorStop(1, 'rgba(0,0,30,.35)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
}

/* ---------------- main loop ---------------- */
let last = performance.now();
function frame(nowT) {
  const dt = Math.min(0.05, (nowT - last) / 1000); last = nowT;
  ctx.setTransform(k, 0, 0, k, 0, 0);
  if (state !== 'loading') {
    if (!paused) update(dt);
    else updateHud();
    if (state === 'finale') drawFinale(); else drawGame(dt);
    // drag-time hover
    if (state === 'finale' && fin && fin.t < fin.tResults) { /* click to skip */ }
  }
  requestAnimationFrame(frame);
}

/* ---------------- UI wiring ---------------- */
function refreshToggles() {
  $('btnMusic').classList.toggle('off', !SFX.music); $('stMusic').textContent = SFX.music ? 'ON' : 'OFF';
  $('stMusic').className = 'st ' + (SFX.music ? 'on' : 'off');
  $('btnSfx').classList.toggle('off', !SFX.sfx); $('stSfx').textContent = SFX.sfx ? 'ON' : 'OFF';
  $('stSfx').className = 'st ' + (SFX.sfx ? 'on' : 'off');
}
function toggleMusic() { SFX.init(); SFX.setMusic(!SFX.music); refreshToggles(); SFX.click(); }
function toggleSfx() { SFX.init(); const was = SFX.sfx; SFX.setSfx(!was); refreshToggles(); if (!was) setTimeout(() => SFX.click(), 80); }
$('btnMusic').onclick = toggleMusic;
$('btnSfx').onclick = toggleSfx;
$('btnPause').onclick = () => pauseGame(true);
$('btnResume').onclick = () => pauseGame(false);
$('btnMenu').onclick = () => { SFX.init(); SFX.click(); toMenu(); };
$('btnQuit').onclick = () => { paused = false; toMenu(); };
$('btnPlay').onclick = () => { SFX.init(); SFX.click(); startRun(); };
$('btnAgain').onclick = () => { SFX.init(); SFX.click(); fin = null; startRun(); };
$('intro').addEventListener('pointerdown', () => { if (state === 'intro' && introT > 0.3) { introT = 99; } });
const fsEl = document.documentElement;
if (!(fsEl.requestFullscreen || fsEl.webkitRequestFullscreen)) $('btnFull').classList.add('hidden');
$('btnFull').onclick = () => {
  SFX.click();
  if (document.fullscreenElement || document.webkitFullscreenElement) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
  else (fsEl.requestFullscreen || fsEl.webkitRequestFullscreen).call(fsEl);
};
function toMenu() {
  state = 'menu'; hide('hud'); hide('intro'); hide('pause'); hide('results'); hide('bubble'); $('btnPause').classList.add('hidden');
  $('hint').classList.remove('on'); show('menu'); gifts = []; parts = []; floats = []; rule = 'color'; timeLeft = 0; fin = null; combo = 0;
}
window.addEventListener('keydown', (e) => {
  if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') { if (state === 'play') pauseGame(!paused); }
  if (e.key === 'm' || e.key === 'M') toggleMusic();
  if (e.key === 's' || e.key === 'S') toggleSfx();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { if (state === 'play' && !paused) pauseGame(true); SFX.suspend(); }
  else SFX.resume();
});
window.addEventListener('pointerdown', () => SFX.init(), { once: true });
window.addEventListener('contextmenu', (e) => e.preventDefault());

/* ---------------- boot ---------------- */
(async function boot() {
  resize(); refreshToggles();
  const fontP = (document.fonts && document.fonts.load)
    ? Promise.race([Promise.all([document.fonts.load('700 60px "Mountains of Christmas"'), document.fonts.load('500 30px "Fredoka"')]), new Promise((r) => setTimeout(r, 3500))])
    : Promise.resolve();
  await Promise.all([...FILES.map(loadImg), fontP]);
  prepare(); initWinSnow();
  state = 'menu';
  spawnT = 0.2;
  hide('loading');
  requestAnimationFrame(frame);
  window.__sf = { startIntro, get state() { return state; }, startRun, gifts: () => gifts, startFinale, setDelivered: (n) => { delivered = n; score = n * 12; } };
})();
})();
