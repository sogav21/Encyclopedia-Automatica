(() => {
  const canvas = document.getElementById('demo');
  const ctx = canvas.getContext('2d');
  const controls = document.getElementById('controls');

  canvas.setAttribute('aria-hidden', 'true');
  const label = document.createElement('label');
  label.style.flexWrap = 'wrap';
  const reward = document.createElement('input');
  reward.id = 'equal-reward';
  reward.type = 'range';
  reward.min = '0';
  reward.max = '2';
  reward.step = '1';
  reward.value = '1';
  label.append('Equal generalist reward per task', reward);

  const result = document.createElement('output');
  result.setAttribute('for', reward.id);
  result.setAttribute('aria-label', 'Reward, weighted scores and comparison');
  Object.assign(result.style, { flexBasis: '100%', color: '#1d1b17' });

  const note = document.createElement('p');
  note.textContent = 'Invented example. The task weights 1/2, 1/4, and 1/8 add to 7/8. The specialist earns 1, 0, 0. The generalist earns the chosen reward on each task.';
  note.style.margin = '0';
  controls.append(label, result, note);

  const rewards = [[1, 2], [4, 7], [3, 5]];
  const weightUnits = [4, 2, 1];
  const specialistUnits = weightUnits[0];
  const generalistUnits = weightUnits.reduce((total, weight) => total + weight, 0);

  function fraction(numerator, denominator) {
    let a = numerator;
    let b = denominator;
    while (b !== 0) {
      [a, b] = [b, a % b];
    }
    return numerator / a + '/' + denominator / a;
  }

  function bar(y, name, score, exact, color) {
    const x = 183;
    const width = 400;
    ctx.fillStyle = '#1d1b17';
    ctx.font = '23px system-ui';
    ctx.fillText(name, 25, y + 25);
    ctx.fillStyle = '#f1ede4';
    ctx.fillRect(x, y, width, 34);
    ctx.fillStyle = color;
    ctx.fillRect(x, y, width * score, 34);
    ctx.fillStyle = '#1d1b17';
    ctx.fillText(exact, 605, y + 25);
  }

  function render() {
    const [numerator, denominator] = rewards[reward.valueAsNumber];
    const label = numerator + '/' + denominator;
    const generalistNumerator = generalistUnits * numerator;
    const generalistDenominator = 8 * denominator;
    const specialist = specialistUnits / 8;
    const generalist = generalistNumerator / generalistDenominator;
    const comparison = generalistNumerator - specialistUnits * denominator;
    const outcome = comparison === 0 ? 'Exact tie' : comparison > 0 ? 'Generalist higher' : 'Specialist higher';
    const exact = fraction(generalistNumerator, generalistDenominator);
    reward.setAttribute('aria-valuetext', label);
    result.value = 'Reward ' + label + ' · Specialist 1/2 (0.5) · Generalist ' + exact + ' (' + generalist + ') · ' + outcome;

    ctx.fillStyle = '#fffdf8';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#1d1b17';
    ctx.font = '600 30px system-ui';
    ctx.fillText('Weighted scores for three tasks', 25, 50);
    ctx.font = '22px system-ui';
    ctx.fillText('Generalist reward on each task: ' + label, 25, 89);

    ctx.fillStyle = '#6b655a';
    ctx.font = '20px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('0', 183, 142);
    ctx.fillText('0.5', 383, 142);
    ctx.fillText('1', 583, 142);
    ctx.textAlign = 'left';

    bar(159, 'Specialist', specialist, '1/2', '#1c7a82');
    bar(229, 'Generalist', generalist, exact, '#b4441f');
    ctx.fillStyle = '#1d1b17';
    ctx.font = '600 24px system-ui';
    ctx.fillText(outcome, 25, 315);
    ctx.fillStyle = '#6b655a';
    ctx.font = '20px system-ui';
    ctx.fillText('Toy scores on the same 0–1 scale.', 25, 371);
  }

  reward.addEventListener('input', render);
  render();
})();
