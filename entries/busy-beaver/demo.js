// Busy beaver champions on a real Turing machine simulator.

const canvas = document.getElementById('demo');
const ctx = canvas.getContext('2d');
const controls = document.getElementById('controls');
const W = canvas.width, H = canvas.height;
const HISTORY_ROWS = 110, ROW_TOP = 24, ROW_HEIGHT = 3;
const densityImage = ctx.createImageData(W, HISTORY_ROWS * ROW_HEIGHT);
const SPEEDS = [1, 10, 100, 1000, 10000, 100000, 250000, 1000000];

const MACHINES = {
  2: { rules: '1RB1LB_1LA1RZ', steps: 6, ones: 4 },
  3: { rules: '1RB1RZ_1LB0RC_1LC1LA', steps: 21, ones: 5 },
  4: { rules: '1RB1LB_1LA0LC_1RZ1LD_1RD0RA', steps: 107, ones: 13 },
  5: { rules: '1RB1LC_1RC1RB_1RD0LE_1LA1LD_1RZ0LA', steps: 47176870, ones: 4098 },
};
const STATE_COLOURS = ['#b4441f', '#1c7a82', '#d4a72c', '#7b6fa8', '#2e8b57'];
const SIZE = 40000, OFF = SIZE / 2;

const s = { n: 4, tape: new Uint8Array(SIZE), pos: OFF, state: 0, steps: 0, ones: 0, lo: OFF, hi: OFF, halted: false, running: false, speed: 1, rows: [], table: [] };

function load(n) {
  s.n = n;
  s.table = MACHINES[n].rules.split('_').map((st) =>
    [st.slice(0, 3), st.slice(3, 6)].map((t) => ({ w: +t[0], d: t[1] === 'R' ? 1 : -1, next: t[2] === 'Z' ? -1 : t.charCodeAt(2) - 65 })),
  );
  s.tape.fill(0);
  s.pos = OFF; s.state = 0; s.steps = 0; s.ones = 0; s.lo = OFF; s.hi = OFF; s.halted = false; s.running = false;
  s.rows = [];
  snapshot();
  speed.value = String(SPEEDS.indexOf(n === 5 ? 250000 : 1));
  updateSpeed();
}

function stepMany(k) {
  const { tape, table } = s;
  let pos = s.pos, st = s.state, steps = s.steps, ones = s.ones, lo = s.lo, hi = s.hi;
  for (let i = 0; i < k && st >= 0; i++) {
    const t = table[st][tape[pos]];
    if (t.w !== tape[pos]) ones += t.w ? 1 : -1;
    tape[pos] = t.w;
    pos += t.d;
    if (pos < lo) lo = pos;
    if (pos > hi) hi = pos;
    st = t.next;
    steps++;
  }
  Object.assign(s, { pos, state: st, steps, ones, lo, hi, halted: st < 0 });
  if (s.halted) s.running = false;
}

function snapshot() {
  const cells = s.tape.slice(s.lo, s.hi + 1);
  const totals = new Uint16Array(cells.length + 1);
  for (let i = 0; i < cells.length; i++) totals[i + 1] = totals[i] + cells[i];
  s.rows.push({ lo: s.lo, cells, totals, pos: s.pos, state: s.state });
  if (s.rows.length > HISTORY_ROWS) s.rows.shift();
}

function drawDensity(x, cell) {
  const first = Math.floor(x(s.lo + 0.5));
  const width = Math.floor(x(s.hi + 0.5)) - first + 1;
  const edges = new Int32Array(width + 1);
  const origin = x(s.lo);
  for (let column = 0; column <= width; column++) {
    const pixel = first + column;
    let edge = s.lo + Math.ceil((pixel - origin) / cell - 0.5);
    while (x(edge + 0.5) < pixel) edge++;
    while (x(edge - 0.5) >= pixel) edge--;
    edges[column] = edge;
  }
  const { data } = densityImage;
  const stride = W * 4;
  for (let i = 0; i < s.rows.length; i++) {
    const { lo, cells, totals } = s.rows[i];
    const start = i * ROW_HEIGHT * stride + first * 4;
    let offset = start;
    for (let column = 0; column < width; column++) {
      const left = Math.max(0, Math.min(cells.length, edges[column] - lo));
      const right = Math.max(0, Math.min(cells.length, edges[column + 1] - lo));
      const ones = totals[right] - totals[left];
      const gray = 255 - Math.round(226 * ones / (edges[column + 1] - edges[column]));
      data[offset++] = gray;
      data[offset++] = ones ? gray : 253;
      data[offset++] = ones ? gray : 248;
      data[offset++] = 255;
    }
    for (let row = 1; row < ROW_HEIGHT; row++) data.copyWithin(start + row * stride, start, offset);
  }
  ctx.putImageData(densityImage, 0, ROW_TOP, first, 0, width, s.rows.length * ROW_HEIGHT);
}

function draw() {
  ctx.fillStyle = '#fffdf8';
  ctx.fillRect(0, 0, W, H);
  const span = Math.max(30, s.hi - s.lo + 9);
  const cell = Math.min(14, (W - 40) / span);
  const left = W / 2 - ((s.lo + s.hi) / 2 - s.lo + 0.5) * cell - 4 * cell;
  const x = (p) => left + (p - s.lo + 4) * cell;

  // Space-time diagram: each row is the tape after a step (or a batch of steps).
  const dense = cell < 1;
  if (dense) drawDensity(x, cell);
  s.rows.forEach((r, i) => {
    const y = ROW_TOP + i * ROW_HEIGHT;
    if (!dense) {
      ctx.fillStyle = '#1d1b17';
      for (let j = 0; j < r.cells.length; j++) {
        if (r.cells[j]) ctx.fillRect(x(r.lo + j), y, cell, ROW_HEIGHT);
      }
    }
    if (r.state >= 0) {
      ctx.fillStyle = STATE_COLOURS[r.state];
      const head = dense ? Math.floor(x(r.pos + 0.5)) : x(r.pos);
      ctx.fillRect(head, y, Math.max(2, cell), ROW_HEIGHT);
    }
  });

  // Current tape, zoomed around the head
  const ty = 360, cw = 18, view = 36;
  ctx.font = '11px ui-monospace, monospace';
  for (let k = -view / 2; k < view / 2; k++) {
    const p = s.pos + k, cx = W / 2 + k * cw - cw / 2;
    ctx.fillStyle = s.tape[p] ? '#1d1b17' : '#fff';
    ctx.fillRect(cx, ty, cw - 2, cw - 2);
    ctx.strokeStyle = '#d9d1bf';
    ctx.strokeRect(cx, ty, cw - 2, cw - 2);
  }
  ctx.fillStyle = s.halted ? '#2e8b57' : STATE_COLOURS[s.state];
  ctx.beginPath();
  ctx.moveTo(W / 2 - 1, ty - 4); ctx.lineTo(W / 2 - 8, ty - 14); ctx.lineTo(W / 2 + 6, ty - 14);
  ctx.fill();

  ctx.font = '600 13px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#1d1b17';
  ctx.fillText(`${s.n}-state champion   ${MACHINES[s.n].rules}`, 10, 16);
  ctx.textAlign = 'right';
  ctx.fillText(s.halted ? `HALTED after ${s.steps.toLocaleString('en')} steps with ${s.ones.toLocaleString('en')} ones` : `state ${String.fromCharCode(65 + s.state)} · step ${s.steps.toLocaleString('en')} · ${s.ones.toLocaleString('en')} ones`, W - 10, 16);
  runBtn.textContent = s.running ? 'Pause' : s.halted ? 'Done' : 'Run';
}

function el(tag, props = {}, ...kids) {
  const n = document.createElement(tag);
  Object.assign(n, props);
  kids.forEach((x) => n.append(x));
  return n;
}
const button = (label, fn) => {
  const b = el('button', { type: 'button', textContent: label });
  b.addEventListener('click', fn);
  return b;
};
const runBtn = button('Run', () => {
  if (s.halted) return;
  setRunning(!s.running);
  draw();
});
const speed = el('input', { type: 'range', min: '0', max: String(SPEEDS.length - 1), step: '1', value: '0' });
const speedOut = el('output');
function updateSpeed() {
  s.speed = SPEEDS[Number(speed.value)];
  speedOut.value = `${s.speed.toLocaleString('en')}/frame`;
  speed.setAttribute('aria-valuetext', speedOut.value);
}
speed.addEventListener('input', updateSpeed);
controls.append(
  ...[2, 3, 4, 5].map((n) => button(`${n} states`, () => {
    setRunning(false);
    load(n);
    draw();
  })),
  runBtn,
  button('Step', () => {
    setRunning(false);
    stepMany(1);
    snapshot();
    draw();
  }),
  el('label', {}, 'Speed ', speed, speedOut),
);

let last = 0;
let frameId;
function setRunning(running) {
  s.running = running;
  if (running) frameId = requestAnimationFrame(frame);
  else cancelAnimationFrame(frameId);
}

function frame(t) {
  const slow = s.speed === 1;
  if (!slow || t - last > 70) {
    stepMany(s.speed);
    snapshot();
    last = t;
    draw();
  }
  if (s.running) frameId = requestAnimationFrame(frame);
}

load(4);
setRunning(true);
draw();
