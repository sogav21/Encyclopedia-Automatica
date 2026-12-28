(() => {
  const canvas = document.getElementById('demo');
  const ctx = canvas.getContext('2d');
  const controls = document.getElementById('controls');
  const correct = [16, 17, 15, 18, 16];
  const foldSize = 20;
  const total = correct.length * foldSize;
  let fold = 0;

  const explanation = document.createElement('p');
  explanation.textContent = '100 examples in five folds. The toy scores are precomputed.';
  explanation.style.cssText = 'flex-basis:100%;margin:0';
  const readout = document.createElement('output');
  readout.style.cssText = 'flex-basis:100%;font-size:14px;color:#1d1b17';
  const advance = document.createElement('button');
  advance.type = 'button';
  controls.append(explanation, readout, advance);
  canvas.setAttribute('aria-hidden', 'true');

  function draw() {
    ctx.fillStyle = '#fffdf8';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#1d1b17';
    ctx.font = 'bold 32px system-ui';
    ctx.fillText('Each fold takes a turn', 24, 45);

    correct.forEach((_, index) => {
      const validation = index === fold;
      const y = 93 + 56 * index;
      ctx.fillStyle = validation ? '#f5e1d8' : '#f0f3ee';
      ctx.fillRect(24, y - 22, 672, 44);
      ctx.fillStyle = '#1d1b17';
      ctx.font = 'bold 25px system-ui';
      ctx.fillText('Fold ' + (index + 1), 37, y + 8);

      ctx.strokeStyle = '#b4441f';
      ctx.lineWidth = 3;
      ctx.fillStyle = '#1c7a82';
      for (let example = 0; example < foldSize; example++) {
        const x = 170 + 18 * example;
        if (validation) {
          ctx.strokeRect(x - 5, y - 5, 10, 10);
        } else {
          ctx.beginPath();
          ctx.arc(x, y, 5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.fillStyle = validation ? '#963615' : '#254e4a';
      ctx.font = 'bold 25px system-ui';
      ctx.fillText(validation ? 'Validation' : 'Training', 548, y + 8);
    });

    ctx.fillStyle = '#6b655a';
    ctx.font = '24px system-ui';
    ctx.fillText('Each mark is one example.', 24, 367);

    const finished = fold === correct.length - 1;
    const score = (correct[fold] / foldSize).toFixed(2);
    readout.textContent = 'Fold ' + (fold + 1) + ' of ' + correct.length + ': '
      + foldSize + ' held out for validation, ' + (total - foldSize) + ' used for training. '
      + 'Toy score: ' + correct[fold] + ' of ' + foldSize + ' correct (' + score + ').';
    if (finished) {
      const mean = correct.reduce((sum, count) => sum + count, 0) / total;
      readout.textContent += ' Mean score: ' + mean.toFixed(2) + '. Every example was validated once.';
    }
    advance.textContent = finished ? 'Restart' : 'Next fold';
  }

  advance.addEventListener('click', () => {
    fold = (fold + 1) % correct.length;
    draw();
  });
  draw();
})();
