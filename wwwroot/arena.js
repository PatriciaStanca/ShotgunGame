// wwwroot/js/arena.js
(function () {
  const state = {
    canvas: null, ctx: null, dpr: window.devicePixelRatio || 1,
    w: 900, h: 320, effects: [],
    ammoL: 0, ammoR: 0, _anim: false
  };
  const L = { x: 160, y: 200 }, R = { x: 740, y: 200 };

  function init(canvas) {
    state.canvas = canvas;
    state.ctx = canvas.getContext('2d');
    resize(state.w, state.h);
    drawHud();
  }

  function resize(w, h) {
    state.w = w; state.h = h;
    state.canvas.width = w * state.dpr;
    state.canvas.height = h * state.dpr;
    state.canvas.style.width = w + 'px';
    state.canvas.style.height = h + 'px';
  }

  function soldier(x, y, color) {
    const g = state.ctx, d = state.dpr;
    g.fillStyle = color;
    g.beginPath(); g.arc(x * d, y * d, 20 * d, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(0,0,0,.25)';
    g.fillRect((x - 23) * d, (y + 18) * d, 46 * d, 6 * d);
  }

  function drawHud() {
    const g = state.ctx, d = state.dpr, W = state.canvas.width, H = state.canvas.height;
    g.fillStyle = '#0f1115'; g.fillRect(0, 0, W, H);
    // arena grid
    g.strokeStyle = '#1e2636'; g.lineWidth = 1 * d; g.beginPath();
    for (let x = 0; x < W; x += 40 * d) { g.moveTo(x, 0); g.lineTo(x, H); }
    for (let y = 0; y < H; y += 40 * d) { g.moveTo(0, y); g.lineTo(W, y); }
    g.stroke();

    soldier(L.x, L.y, '#89b4ff'); // left: player
    soldier(R.x, R.y, '#ff9ab4'); // right: CPU

    g.fillStyle = '#cbd5e1'; g.font = `${14 * d}px ui-sans-serif`;
    g.fillText(`Ammo: ${state.ammoL}`, 40 * d, 40 * d);
    g.fillText(`Ammo: ${state.ammoR}`, (state.w - 120) * d, 40 * d);
  }

  function addEffect(stepFn, dur = 400) {
    const t0 = performance.now();
    state.effects.push({ stepFn, t0, dur });
    if (!state._anim) { state._anim = true; requestAnimationFrame(loop); }
  }

  function loop(now) {
    drawHud();
    const arr = state.effects;
    for (let i = arr.length - 1; i >= 0; i--) {
      const e = arr[i];
      const k = (now - e.t0) / e.dur;
      if (k >= 1) arr.splice(i, 1); else e.stepFn(k, state.ctx, state.dpr);
    }
    if (arr.length > 0) requestAnimationFrame(loop); else state._anim = false;
  }

  // Effects
  function bullet(from, to, color) {
    addEffect((k, g, d) => {
      const x1 = from.x * d, y1 = from.y * d, x2 = to.x * d, y2 = to.y * d;
      const x = x1 + (x2 - x1) * k, y = y1 + (y2 - y1) * k;
      g.strokeStyle = color; g.lineWidth = 3 * d; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x, y); g.stroke();
    }, 260);
  }
  function shield(side) {
    const p = side === 'left' ? { x: L.x + 10, y: L.y } : { x: R.x - 10, y: R.y };
    addEffect((k, g, d) => {
      g.strokeStyle = `rgba(180,220,255,${1 - k})`; g.lineWidth = 6 * d;
      g.beginPath(); g.arc(p.x * d, p.y * d, (28 + 6 * Math.sin(k * 6)) * d, 0, Math.PI * 2); g.stroke();
    }, 420);
  }
  function plus(side) {
    const p = side === 'left' ? { x: L.x, y: L.y - 40 } : { x: R.x, y: R.y - 40 };
    addEffect((k, g, d) => {
      g.fillStyle = `rgba(120,255,120,${1 - k})`;
      g.font = `${18 * d}px ui-sans-serif`;
      g.fillText('+1', p.x * d, (p.y - 30 * k) * d);
    }, 520);
  }
  function blast(side) {
    const c = side === 'right' ? R : L;
    addEffect((k, g, d) => {
      g.fillStyle = `rgba(255,220,120,${1 - k})`;
      g.beginPath(); g.arc(c.x * d, c.y * d, (20 + 120 * k) * d, 0, Math.PI * 2); g.fill();
    }, 520);
  }

  function round(p1, p2) {
    // p1/p2: "Load"|"Block"|"Shoot"|"Shotgun"
    if (p1 === 'Load') plus('left');
    if (p2 === 'Load') plus('right');
    if (p1 === 'Block') shield('left');
    if (p2 === 'Block') shield('right');
    if (p1 === 'Shoot') bullet({ x: L.x + 25, y: L.y }, { x: R.x - 25, y: R.y }, '#ffd166');
    if (p2 === 'Shoot') bullet({ x: R.x - 25, y: R.y }, { x: L.x + 25, y: L.y }, '#ffd166');
    if (p1 === 'Shotgun' && p2 !== 'Shotgun') blast('right');
    if (p2 === 'Shotgun' && p1 !== 'Shotgun') blast('left');
    if (p1 === 'Shotgun' && p2 === 'Shotgun') { blast('left'); blast('right'); }
  }

  function updateAmmo(l, r) { state.ammoL = l; state.ammoR = r; drawHud(); }
  function reset() { state.effects.length = 0; drawHud(); }

  window.arena = { init, round, update: updateAmmo, reset };
})();
