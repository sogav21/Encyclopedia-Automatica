(() => {
  const canvas = document.getElementById('demo');
  const controls = document.getElementById('controls');
  const ctx = canvas.getContext('2d');
  const payoffs = [
    [[3, 3], [0, 5]],
    [[5, 0], [1, 1]]
  ];
  const choices = ['cooperates', 'defects'];
  const left = 226;
  const top = 113;
  const cellWidth = 217;
  const cellHeight = 75;

  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', 'One-round payoff matrix, ordered A then B. Both cooperate: 3, 3. Only B defects: 0, 5. Only A defects: 5, 0. Both defect: 1, 1. Each player gets 5 rather than 3 if the other cooperates, or 1 rather than 0 if the other defects. Both players get more when both cooperate than when both defect.');

  function addChoice(player) {
    const label = document.createElement('label');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.id = 'defects-' + player.toLowerCase();
    label.append(checkbox, player + ' defects');
    controls.append(label);
    return checkbox;
  }

  const aDefects = addChoice('A');
  const bDefects = addChoice('B');
  const output = document.createElement('output');
  output.htmlFor.add(aDefects.id, bDefects.id);
  output.setAttribute('aria-label', 'Selected payoffs, A then B');
  controls.style.display = 'grid';
  controls.style.gridTemplateColumns = 'max-content max-content 1fr';
  controls.style.gap = '12px';
  controls.style.padding = '4px 10px';
  output.style.textAlign = 'right';
  controls.append(output);

  function draw() {
    const selectedRow = Number(aDefects.checked);
    const selectedCol = Number(bDefects.checked);
    const [a, b] = payoffs[selectedRow][selectedCol];
    output.textContent = 'Payoffs A: ' + a + ' · B: ' + b;

    ctx.fillStyle = '#fffdf8';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#1d1b17';
    ctx.font = 'bold 30px system-ui';
    ctx.fillText('Payoffs for one round', 32, 32);
    ctx.font = '22px system-ui';
    ctx.fillStyle = '#6b655a';
    ctx.fillText('Rows: A · Columns: B · Values: (A, B)', 32, 65);

    for (let row = 0; row < choices.length; row++) {
      const y = top + row * cellHeight;
      ctx.textAlign = 'left';
      ctx.font = '24px system-ui';
      ctx.fillStyle = '#1d1b17';
      ctx.fillText('A ' + choices[row], 32, y + cellHeight / 2);
      for (let col = 0; col < choices.length; col++) {
        const x = left + col * cellWidth;
        const center = x + cellWidth / 2;
        ctx.textAlign = 'center';
        if (row === 0) {
          ctx.font = '24px system-ui';
          ctx.fillText('B ' + choices[col], center, top - 18);
        }
        ctx.strokeStyle = '#d9d1bf';
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, cellWidth, cellHeight);
        if (row === selectedRow && col === selectedCol) {
          ctx.fillStyle = '#f5e5d7';
          ctx.fillRect(x + 4, y + 4, cellWidth - 8, cellHeight - 8);
          ctx.strokeStyle = '#b4441f';
          ctx.lineWidth = 4;
          ctx.strokeRect(x + 4, y + 4, cellWidth - 8, cellHeight - 8);
        }
        ctx.fillStyle = '#1d1b17';
        ctx.font = 'bold 32px system-ui';
        ctx.fillText('(' + payoffs[row][col].join(', ') + ')', center, y + cellHeight / 2);
      }
    }

    ctx.textAlign = 'left';
    ctx.font = '24px system-ui';
    ctx.fillText('Each player: 5 > 3 if the other cooperates,', 32, 301);
    ctx.fillText('or 1 > 0 if the other defects.', 32, 331);
    ctx.font = 'bold 24px system-ui';
    ctx.fillText('Both players: (3, 3) beats (1, 1).', 32, 371);
  }

  aDefects.addEventListener('change', draw);
  bDefects.addEventListener('change', draw);
  draw();
})();
