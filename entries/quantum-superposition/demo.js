(() => {
  const canvas = document.getElementById('demo');
  const ctx = canvas.getContext('2d');
  const controls = document.getElementById('controls');
  const label = document.createElement('label');
  const phase = document.createElement('input');
  const result = document.createElement('output');
  const explanation = document.createElement('p');

  canvas.setAttribute('aria-hidden', 'true');
  phase.type = 'range';
  phase.id = 'relative-phase';
  phase.min = '0';
  phase.max = '360';
  phase.step = '15';
  phase.value = '60';
  label.append('Relative phase (degrees)', phase);
  label.style.flexWrap = 'wrap';
  result.htmlFor = phase.id;
  result.setAttribute('aria-label', 'Outcome probabilities');
  Object.assign(result.style, { flexBasis: '100%', color: '#1d1b17' });
  explanation.textContent = 'The two bases are alternative measurements on separately prepared copies of the same state.';
  explanation.style.margin = '0';
  controls.append(label, result, explanation);

  const percent = probability => `${Number((probability * 100).toFixed(1))}%`;

  function drawBasis(x, title, labels, probabilities, color) {
    ctx.fillStyle = '#fff';
    ctx.fillRect(x, 100, 328, 248);
    ctx.strokeStyle = '#d9d1bf';
    ctx.strokeRect(x, 100, 328, 248);

    ctx.fillStyle = '#1d1b17';
    ctx.font = '600 27px system-ui';
    ctx.fillText(title, x + 24, 144);
    ctx.font = '22px system-ui';

    labels.forEach((name, index) => {
      const row = 182 + index * 75;
      const probability = probabilities[index];
      ctx.fillStyle = '#1d1b17';
      ctx.fillText(name + '   ' + percent(probability), x + 24, row);
      ctx.fillStyle = '#f1ede4';
      ctx.fillRect(x + 24, row + 12, 280, 20);
      ctx.fillStyle = color;
      ctx.fillRect(x + 24, row + 12, 280 * probability, 20);
    });
  }

  function render() {
    const degrees = phase.valueAsNumber;
    const cosine = Math.cos(degrees * Math.PI / 180);
    const plus = (1 + cosine) / 2;
    const minus = (1 - cosine) / 2;

    ctx.fillStyle = '#fffdf8';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#1d1b17';
    ctx.font = '600 30px system-ui';
    ctx.fillText('Measurement probabilities', 24, 45);
    ctx.font = '22px system-ui';
    ctx.fillText(`Relative phase: ${degrees}°`, 24, 78);

    drawBasis(20, '|0⟩ / |1⟩ basis', ['|0⟩', '|1⟩'], [0.5, 0.5], '#1c7a82');
    drawBasis(372, '|+⟩ / |−⟩ basis', ['|+⟩', '|−⟩'], [plus, minus], '#b4441f');

    ctx.fillStyle = '#6b655a';
    ctx.font = '20px system-ui';
    ctx.fillText('Each bar runs from 0% to 100%.', 24, 380);

    phase.setAttribute('aria-valuetext', degrees + ' degrees');
    result.value = `${degrees}° · |0⟩: 50%, |1⟩: 50% · |+⟩: ${percent(plus)}, |−⟩: ${percent(minus)}`;
  }

  phase.addEventListener('input', render);
  render();
})();
