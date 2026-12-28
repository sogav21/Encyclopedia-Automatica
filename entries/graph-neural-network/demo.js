(() => {
  const canvas = document.getElementById('demo');
  const ctx = canvas.getContext('2d');
  const controls = document.getElementById('controls');

  const step = document.createElement('button');
  step.type = 'button';
  step.textContent = 'Step';
  const reset = document.createElement('button');
  reset.type = 'button';
  reset.textContent = 'Reset';
  const choice = document.createElement('label');
  const largerC = document.createElement('input');
  largerC.type = 'checkbox';
  choice.append(largerC, 'Start C at 8 (unchecked: 4)');
  const readout = document.createElement('output');
  readout.setAttribute('aria-live', 'polite');
  readout.setAttribute('aria-atomic', 'true');
  readout.style.flexBasis = '100%';
  readout.style.fontWeight = '600';
  const rule = document.createElement('div');
  rule.style.flexBasis = '100%';
  rule.textContent = 'Toy rule: add each node’s own value and its neighbors’ values from the previous layer. Weights are 1 and activation is the identity.';
  controls.append(step, reset, choice, readout, rule);

  const names = ['A', 'B', 'C'];
  const centers = [132, 360, 588];
  const colors = ['#1c7a82', '#7b6fa8', '#b4441f'];
  let layer;
  let values;
  let previous;

  function draw() {
    ctx.fillStyle = '#fffdf8';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#1d1b17';
    ctx.font = '700 35px system-ui, sans-serif';
    ctx.fillText('Message passing', 42, 59);
    ctx.font = '24px system-ui, sans-serif';
    ctx.fillStyle = '#6b655a';
    ctx.fillText('Layer ' + layer + ' of 2  ·  Initial C = ' + valuesAtStart(), 42, 99);

    ctx.strokeStyle = '#6b655a';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(centers[0], 208);
    ctx.lineTo(centers[1], 208);
    ctx.moveTo(centers[1], 208);
    ctx.lineTo(centers[2], 208);
    ctx.stroke();

    ctx.textAlign = 'center';
    for (let i = 0; i < names.length; i++) {
      const x = centers[i];
      ctx.beginPath();
      ctx.arc(x, 208, 64, 0, Math.PI * 2);
      ctx.fillStyle = '#fff';
      ctx.fill();
      ctx.strokeStyle = colors[i];
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.fillStyle = '#1d1b17';
      ctx.font = '700 26px system-ui, sans-serif';
      ctx.fillText(names[i], x, 191);
      ctx.font = '700 44px system-ui, sans-serif';
      ctx.fillText(String(values[i]), x, 239);
    }

    ctx.fillStyle = '#f4eee2';
    ctx.fillRect(42, 310, 636, 55);
    ctx.fillStyle = '#1d1b17';
    ctx.font = '600 23px system-ui, sans-serif';
    ctx.fillText(previous ? 'A = ' + previous[0] + ' + ' + previous[1] + ' = ' + values[0] : 'A reads B directly. C is two edges away.', 360, 345);

    const counts = names.map((name, i) => name + ' = ' + values[i]).join(', ');
    const detail = previous ? ' A used ' + previous[0] + ' + ' + previous[1] + ' from layer ' + (layer - 1) + '.' : ' C is two edges from A.';
    readout.textContent = 'Layer ' + layer + ' of 2. ' + counts + '.' + detail;
    step.disabled = layer === 2;
    step.style.opacity = step.disabled ? '0.55' : '';
  }

  function valuesAtStart() {
    return largerC.checked ? 8 : 4;
  }

  function restart() {
    layer = 0;
    previous = null;
    values = [1, 2, valuesAtStart()];
    draw();
  }

  step.addEventListener('click', () => {
    previous = values;
    const [a, b, c] = previous;
    values = [a + b, a + b + c, b + c];
    layer += 1;
    draw();
  });
  reset.addEventListener('click', restart);
  largerC.addEventListener('change', restart);
  restart();
})();
