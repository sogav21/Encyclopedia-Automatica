(() => {
  const canvas = document.getElementById('demo');
  const ctx = canvas.getContext('2d');
  const controls = document.getElementById('controls');

  canvas.setAttribute('aria-hidden', 'true');
  const label = document.createElement('label');
  label.style.flexWrap = 'wrap';
  const phase = document.createElement('input');
  phase.id = 'relative-phase';
  phase.type = 'range';
  phase.min = '0';
  phase.max = '180';
  phase.step = '90';
  phase.value = '90';
  label.append('Relative phase (degrees)', phase);

  const result = document.createElement('output');
  result.setAttribute('for', phase.id);
  result.setAttribute('aria-label', 'Phase and squared magnitude');
  Object.assign(result.style, { flexBasis: '100%', color: '#1d1b17' });

  const note = document.createElement('p');
  note.textContent = 'For two indistinguishable alternatives leading to one outcome, add amplitudes before squaring. Squaring separately and adding would always give 5/16.';
  note.style.margin = '0';
  controls.append(label, result, note);

  const directions = [[1, 0], [0, 1], [-1, 0]];
  const quarter = 80;
  const teal = '#1c7a82';
  const rust = '#b4441f';
  const ink = '#1d1b17';

  function arrow(x, y, tipX, tipY, color, width) {
    const angle = Math.atan2(tipY - y, tipX - x);
    const head = 14;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(tipX, tipY);
    ctx.moveTo(tipX - head * Math.cos(angle - 0.6), tipY - head * Math.sin(angle - 0.6));
    ctx.lineTo(tipX, tipY);
    ctx.lineTo(tipX - head * Math.cos(angle + 0.6), tipY - head * Math.sin(angle + 0.6));
    ctx.stroke();
  }

  function panel(x, name) {
    ctx.fillStyle = '#fff';
    ctx.fillRect(x, 100, 328, 248);
    ctx.strokeStyle = '#d9d1bf';
    ctx.lineWidth = 1;
    ctx.strokeRect(x, 100, 328, 248);
    ctx.fillStyle = ink;
    ctx.font = '600 25px system-ui';
    ctx.fillText(name, x + 20, 140);
    ctx.fillStyle = '#d9d1bf';
    ctx.fillRect(x + 54, 271, 250, 1);
    ctx.fillRect(x + 54, 163, 1, 108);
  }

  function render() {
    const angle = phase.valueAsNumber;
    const [dx, dy] = directions[angle / 90];
    const squared = (2 + dx) ** 2 + dy ** 2;
    const probability = squared + '/16';
    phase.setAttribute('aria-valuetext', angle + ' degrees');
    result.value = angle + '° · Length A: 1/2 · Length B: 1/4 · |A + B|² = ' + probability;

    ctx.fillStyle = '#fffdf8';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = ink;
    ctx.font = '600 30px system-ui';
    ctx.fillText('Adding probability amplitudes', 24, 45);
    ctx.font = '22px system-ui';
    ctx.fillText('Relative phase: ' + angle + '°', 24, 79);

    panel(20, 'A then B');
    panel(372, 'Sum A + B');

    const y = 271;
    const start = 74;
    const middle = start + 2 * quarter;
    const sumStart = 426;
    const tipY = y - dy * quarter;
    arrow(start, y, middle, y, teal, 8);
    arrow(middle, y, middle + dx * quarter, tipY, rust, 4);
    arrow(sumStart, y, sumStart + (2 + dx) * quarter, tipY, ink, 5);

    ctx.font = '600 21px system-ui';
    ctx.fillStyle = teal;
    ctx.fillText('A: 1/2', 54, 319);
    ctx.fillStyle = rust;
    ctx.fillText('B: 1/4', 169, 319);
    ctx.fillStyle = ink;
    ctx.fillText('|A + B|² = ' + probability, 407, 319);
    ctx.fillStyle = '#6b655a';
    ctx.font = '20px system-ui';
    ctx.fillText('Both panels use the same scale.', 24, 378);
  }

  phase.addEventListener('input', render);
  render();
})();
