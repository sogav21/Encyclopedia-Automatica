(() => {
  const canvas = document.getElementById('demo');
  const ctx = canvas.getContext('2d');
  const controls = document.getElementById('controls');
  const choices = [
    { name: 'Book', prefix: 'They put the book on the', probabilities: [10, 60, 30] },
    { name: 'Pot', prefix: 'They put the pot on the', probabilities: [60, 10, 30] }
  ];
  const tokens = ['bench', 'shelf', 'table'];

  canvas.setAttribute('aria-hidden', 'true');
  const chooser = document.createElement('div');
  chooser.setAttribute('role', 'group');
  chooser.setAttribute('aria-label', 'Example prefix');
  Object.assign(chooser.style, { display: 'flex', flexWrap: 'wrap', gap: '.5rem', alignItems: 'center' });

  const chooserLabel = document.createElement('span');
  chooserLabel.textContent = 'Choose an example';
  chooser.append(chooserLabel);

  const buttons = choices.map(choice => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = choice.name;
    button.addEventListener('click', () => show(choice));
    chooser.append(button);
    return button;
  });

  const output = document.createElement('output');
  output.setAttribute('aria-label', 'Prefix and next-token probabilities');
  Object.assign(output.style, { flexBasis: '100%', color: '#1d1b17' });

  const note = document.createElement('p');
  note.textContent = 'These fixed example values illustrate one prediction step. No language model runs here.';
  note.style.margin = '0';
  controls.append(chooser, output, note);

  function show(choice) {
    const probabilities = choice.probabilities;
    const top = probabilities.indexOf(Math.max(...probabilities));
    buttons.forEach((button, index) => {
      const selected = choices[index] === choice;
      button.setAttribute('aria-pressed', String(selected));
      button.style.background = selected ? '#f5e1d7' : '';
      button.style.color = selected ? '#742d17' : '';
      button.style.fontWeight = selected ? '700' : '';
    });

    const readings = tokens.map((token, index) => token + ' ' + probabilities[index] + '%');
    output.value = 'Prefix: “' + choice.prefix + '” · ' + readings.join(', ') + ' · Top: ' + tokens[top];

    ctx.fillStyle = '#fffdf8';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#1d1b17';
    ctx.font = '600 30px system-ui';
    ctx.fillText('Next-token probabilities', 30, 48);
    ctx.font = '24px system-ui';
    ctx.fillText('“' + choice.prefix + '”', 30, 89);

    const scaleStart = 155;
    const scaleWidth = 480;
    ctx.font = '20px system-ui';
    ctx.fillStyle = '#6b655a';
    ctx.textAlign = 'center';
    [0, 50, 100].forEach(tick => {
      ctx.fillText(tick + '%', scaleStart + scaleWidth * tick / 100, 145);
    });
    ctx.textAlign = 'left';

    tokens.forEach((token, index) => {
      const y = 172 + index * 64;
      ctx.fillStyle = '#f1ede4';
      ctx.fillRect(scaleStart, y, scaleWidth, 32);
      ctx.fillStyle = '#1c7a82';
      ctx.fillRect(scaleStart, y, scaleWidth * probabilities[index] / 100, 32);
      ctx.fillStyle = '#1d1b17';
      ctx.font = index === top ? '700 23px system-ui' : '23px system-ui';
      ctx.fillText(token, 30, y + 24);
      ctx.fillText(probabilities[index] + '%', 653, y + 24);
    });
    ctx.font = '20px system-ui';
    ctx.fillText('Top candidate: ' + tokens[top], 30, 374);
  }

  show(choices[1]);
})();
