/* Santa's Factory: all sounds are synthesized with Web Audio (no audio files needed).
   To use your own mp3s later, replace the functions inside SFX. */
const SFX = (() => {
  let ctx = null, master, musicG, sfxG, noiseBuf;
  let musicOn = true, sfxOn = true;
  try {
    const m = localStorage.getItem('sf_music'), s = localStorage.getItem('sf_sfx');
    if (m !== null) musicOn = m === '1';
    if (s !== null) sfxOn = s === '1';
  } catch (e) {}

  const N = {C2:65.41,F2:87.31,G2:98,C3:130.81,D3:146.83,F3:174.61,G3:196,
    C4:261.63,D4:293.66,E4:329.63,F4:349.23,G4:392,A4:440,B4:493.88,
    C5:523.25,D5:587.33,E5:659.25,F5:698.46,G5:783.99,A5:880,C6:1046.5,E6:1318.5,G6:1567.98};

  function init() {
    if (ctx) { resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination);
    musicG = ctx.createGain(); musicG.connect(master);
    sfxG = ctx.createGain(); sfxG.connect(master);
    applyGains();
    // white noise buffer (for shaker / bells)
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 0.5, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    startMusic();
    loadHoho();
  }
  /* optional: drop a real recording at assets/hohoho.mp3 and it is used instead of the synthesized voice */
  let hohoSample = null;
  function loadHoho() {
    fetch('assets/hohoho.mp3').then((r) => (r.ok ? r.arrayBuffer() : Promise.reject()))
      .then((b) => new Promise((res, rej) => ctx.decodeAudioData(b, res, rej)))
      .then((buf) => { hohoSample = buf; }).catch(() => {});
  }
  function resume() { if (ctx && ctx.state === 'suspended') ctx.resume(); }
  function suspend() { if (ctx && ctx.state === 'running') ctx.suspend(); }
  function applyGains() {
    if (!ctx) return;
    musicG.gain.setTargetAtTime(musicOn ? 0.55 : 0, ctx.currentTime, 0.05);
    sfxG.gain.setTargetAtTime(sfxOn ? 0.9 : 0, ctx.currentTime, 0.02);
  }
  function setMusic(v) { musicOn = v; try { localStorage.setItem('sf_music', v ? '1' : '0'); } catch (e) {} applyGains(); }
  function setSfx(v) { sfxOn = v; try { localStorage.setItem('sf_sfx', v ? '1' : '0'); } catch (e) {} applyGains(); }

  /* ---------- helpers ---------- */
  function tone(f, t, dur, type, vol, dest, f2) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest || sfxG);
    o.start(t); o.stop(t + dur + 0.05);
  }
  function noise(t, dur, vol, hp, dest) {
    const s = ctx.createBufferSource(); s.buffer = noiseBuf;
    const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = hp;
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(dest || sfxG);
    s.start(t, Math.random() * 0.2); s.stop(t + dur + 0.02);
  }
  const now = () => ctx.currentTime;

  /* ---------- music: "Jingle Bells" (public domain) ---------- */
  const E = N.E4, G = N.G4, C = N.C5, D = N.D5, F = N.F4;
  const bar = (arr) => arr;
  const A = [[E,1],[E,1],[E,2], [E,1],[E,1],[E,2], [E,1],[G,1],[C,1.5],[D,.5], [E,4]];
  const B = [[F,1],[F,1],[F,1.5],[F,.5], [F,1],[E,1],[E,1],[E,.5],[E,.5], [E,1],[D,1],[D,1],[E,1], [D,2],[G,2]];
  const Cc = [[F,1],[F,1],[F,1],[F,1], [F,1],[E,1],[E,1],[E,.5],[E,.5], [G,1],[G,1],[F,1],[D,1], [C,4]];
  // note numbers for the melody are 4th/5th octave; shift to a nicer register
  const mel = [].concat(A, B, A, Cc).map(([f, d]) => [f * 1, d]);
  const basses = [['C',4],['C',4],['C',4],['C',4],['F',4],['F',4],['C',4],['G',4],
                  ['C',4],['C',4],['C',4],['C',4],['F',4],['F',4],['G',4],['C',4]];
  const bassNote = { C:[N.C3,N.G3], F:[N.F3,N.C4], G:[N.G2,N.D3] };
  const BPM = 134, BEAT = 60 / BPM;
  let events = [], totalBeats = 0;
  (function build() {
    let b = 0;
    mel.forEach(([f, d]) => { events.push({ b, type: 'lead', f, d }); b += d; });
    totalBeats = b;
    basses.forEach(([r], i) => {
      const [r1, r2] = bassNote[r];
      events.push({ b: i * 4, type: 'bass', f: r1, d: 1.6 });
      events.push({ b: i * 4 + 2, type: 'bass', f: r2, d: 1.6 });
    });
    for (let x = 0; x < totalBeats; x += 0.5) events.push({ b: x, type: 'shk' });
    events.sort((a, b) => a.b - b.b);
  })();
  let loopStart = 0, evIdx = 0, timer = null;
  function startMusic() {
    loopStart = now() + 0.15; evIdx = 0;
    timer = setInterval(scheduler, 90);
  }
  function scheduler() {
    if (!ctx || ctx.state !== 'running') return;
    const horizon = now() + 0.5;
    for (;;) {
      if (evIdx >= events.length) { evIdx = 0; loopStart += totalBeats * BEAT; }
      const ev = events[evIdx];
      const t = loopStart + ev.b * BEAT;
      if (t > horizon) break;
      evIdx++;
      if (t < now() - 0.05) continue;
      if (ev.type === 'lead') {
        const dur = Math.max(0.12, ev.d * BEAT * 0.92);
        tone(ev.f, t, dur, 'triangle', 0.17, musicG);
        tone(ev.f * 2, t, dur * 0.6, 'sine', 0.05, musicG);
      } else if (ev.type === 'bass') {
        tone(ev.f, t, ev.d * BEAT, 'sine', 0.2, musicG);
      } else {
        const off = (ev.b % 1) !== 0;
        noise(t, 0.05, off ? 0.035 : 0.06, 7000, musicG);
      }
    }
  }

  /* ---------- sound effects ---------- */
  const API = {
    init, resume, suspend,
    get music() { return musicOn; }, get sfx() { return sfxOn; },
    setMusic, setSfx,
    ok() { return ctx && sfxOn; },
    click() { if (!API.ok()) return; const t = now(); tone(520, t, .08, 'square', .08); tone(780, t + .05, .1, 'square', .07); },
    pick() { if (!API.ok()) return; tone(520, now(), .09, 'sine', .22, null, 760); },
    drop() { if (!API.ok()) return; tone(300, now(), .09, 'sine', .18, null, 200); },
    good(combo) {
      if (!API.ok()) return; const t = now();
      const sh = Math.min(combo, 10) * 0.04 + 1;
      [N.C5, N.E5, N.G5, N.C6].forEach((f, i) => tone(f * sh, t + i * 0.055, .22, 'triangle', .2));
      noise(t, .12, .06, 6000);
    },
    bad() {
      if (!API.ok()) return; const t = now();
      tone(190, t, .28, 'sawtooth', .2, null, 90);
      tone(150, t + .1, .3, 'square', .12, null, 70);
    },
    thump() { if (!API.ok()) return; tone(150, now(), .16, 'sine', .35, null, 60); },
    tick() { if (!API.ok()) return; tone(1300, now(), .05, 'square', .08); },
    swap() {
      if (!API.ok()) return; const t = now();
      [N.G5, N.C6, N.G5, N.C6, N.E6].forEach((f, i) => tone(f, t + i * .09, .18, 'triangle', .18));
    },
    start() {
      if (!API.ok()) return; const t = now();
      [N.C5, N.E5, N.G5, N.C6].forEach((f, i) => tone(f, t + i * .1, .3, 'triangle', .22));
      tone(N.C6, t + .45, .6, 'sine', .15);
    },
    timeup() {
      if (!API.ok()) return; const t = now();
      [N.G5, N.E5, N.C5, N.G4].forEach((f, i) => tone(f, t + i * .14, .3, 'triangle', .22));
    },
    ding(i = 0) {
      if (!API.ok()) return; const t = now();
      tone(N.C6 * (1 + i * .12), t, .7, 'sine', .25); tone(N.E6 * (1 + i * .12), t + .05, .6, 'sine', .15);
    },
    bells(n = 14) {
      if (!API.ok()) return; const t = now();
      for (let i = 0; i < n; i++) {
        const f = 2200 + Math.random() * 2600;
        tone(f, t + i * 0.11 + Math.random() * .05, .35, 'triangle', .07 + Math.random() * .05);
        noise(t + i * .11, .04, .03, 8000);
      }
    },
    hoho() {
      /* deep jolly "Ho ho ho!": voiced source + vowel formants ("o") + breathy h + belly tremolo */
      if (!API.ok()) return; const t = now();
      if (hohoSample) { const bs = ctx.createBufferSource(); bs.buffer = hohoSample; bs.connect(sfxG); bs.start(t); return; }
      const sylls = [[0, 148, 112, .42], [.5, 138, 104, .40], [1.0, 128, 88, .62]];
      sylls.forEach(([d, f0, f1, len]) => {
        const st = t + d, en = st + len;
        const mix = ctx.createGain();
        mix.gain.setValueAtTime(.0001, st);
        mix.gain.exponentialRampToValueAtTime(.9, st + .07);
        mix.gain.setValueAtTime(.9, st + len * .55);
        mix.gain.exponentialRampToValueAtTime(.0001, en);
        // belly-laugh tremolo
        const trem = ctx.createGain(); trem.gain.value = .8;
        const lfo = ctx.createOscillator(), lg = ctx.createGain();
        lfo.frequency.value = 11; lg.gain.value = .22; lfo.connect(lg); lg.connect(trem.gain); lfo.start(st); lfo.stop(en + .05);
        mix.connect(trem); trem.connect(sfxG);
        // vowel formants for "oh"
        [[560, 7, 1.0], [880, 9, .55], [2500, 10, .12]].forEach(([fc, q, gn]) => {
          const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = fc; bp.Q.value = q;
          const gg = ctx.createGain(); gg.gain.value = gn * 1.8; bp.connect(gg); gg.connect(mix);
          [0, 7].forEach((det) => {   // two slightly detuned saws = fuller voice
            const o = ctx.createOscillator(); o.type = 'sawtooth';
            o.frequency.setValueAtTime(f0 * 1.06, st); o.frequency.exponentialRampToValueAtTime(f0, st + .06);
            o.frequency.exponentialRampToValueAtTime(f1, en); o.detune.value = det;
            const vib = ctx.createOscillator(), vg = ctx.createGain(); vib.frequency.value = 5.5; vg.gain.value = 2.5;
            vib.connect(vg); vg.connect(o.frequency); vib.start(st); vib.stop(en + .05);
            o.connect(bp); o.start(st); o.stop(en + .05);
          });
        });
        // breathy "h" at the start of each syllable
        const ns = ctx.createBufferSource(); ns.buffer = noiseBuf;
        const nf = ctx.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = 1400; nf.Q.value = .8;
        const ng = ctx.createGain(); ng.gain.setValueAtTime(.0001, st - .03); ng.gain.exponentialRampToValueAtTime(.35, st + .02); ng.gain.exponentialRampToValueAtTime(.0001, st + .13);
        ns.connect(nf); nf.connect(ng); ng.connect(sfxG); ns.start(st - .03); ns.stop(st + .15);
      });
    },
    whoosh() {
      if (!API.ok()) return; const t = now();
      const s = ctx.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
      const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 0.8;
      f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(2400, t + 1.8);
      const g = ctx.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.35, t + .8); g.gain.exponentialRampToValueAtTime(.0001, t + 2.2);
      s.connect(f); f.connect(g); g.connect(sfxG); s.start(t); s.stop(t + 2.3);
    }
  };
  return API;
})();
