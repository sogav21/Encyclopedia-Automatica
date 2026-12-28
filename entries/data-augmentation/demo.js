(() => {
  const canvas = document.getElementById('demo');
  const ctx = canvas.getContext('2d');
  const controls = document.getElementById('controls');
  const path = [[22,52],[22,0],[20,-10],[12,-22],[0,-30],[-12,-33],[-31,-33],
    [-31,-51],[-69,-23],[-31,5],[-31,-13],[-12,-13],[-7,-11],[-1,-5],[2,4],[2,52]];
  const variants = {
    original: { title: 'Variant', offsetX: 0, offsetY: 0, mirror: false },
    shift: { title: 'Shifted', offsetX: 26, offsetY: -10, mirror: false },
    mirror: { title: 'Mirrored', offsetX: 0, offsetY: 0, mirror: true }
  };

  const explanation = document.createElement('p');
  explanation.textContent = 'Each change starts from the original.';
  explanation.style.cssText = 'flex-basis:100%;margin:0';
  const readout = document.createElement('output');
  readout.style.cssText = 'flex-basis:100%;font-size:14px;color:#1d1b17';
  controls.append(explanation, readout);
  for (const [label, mode] of [['Shift', 'shift'], ['Mirror', 'mirror'], ['Reset', 'original']]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.addEventListener('click', () => draw(mode));
    controls.append(button);
  }
  canvas.setAttribute('aria-hidden', 'true');

  function label(image) {
    return image.mirror ? 'Right turn' : 'Left turn';
  }

  function drawPanel(x, title, image) {
    ctx.fillStyle = '#f2eee4';
    ctx.fillRect(x - 151, 34, 302, 328);
    ctx.fillStyle = '#1d1b17';
    ctx.font = 'bold 31px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText(title, x, 82);

    ctx.fillStyle = '#fffdf8';
    ctx.fillRect(x - 117, 107, 234, 178);
    ctx.save();
    ctx.translate(x + image.offsetX, 196 + image.offsetY);
    ctx.scale(image.mirror ? -1 : 1, 1);
    ctx.beginPath();
    path.forEach(([px, py], index) => {
      if (index === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.closePath();
    ctx.fillStyle = '#1c7a82';
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = '#1d1b17';
    ctx.font = 'bold 30px system-ui';
    ctx.fillText(label(image), x, 334);
  }

  function draw(mode) {
    const image = variants[mode];
    ctx.fillStyle = '#fffdf8';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    drawPanel(185, 'Original', variants.original);
    drawPanel(535, image.title, image);

    const reason = image.mirror ? ' Reusing the Left turn label would mislabel this sample.'
      : mode === 'shift' ? ' The direction and label stay the same.' : '';
    readout.textContent = 'Original: Left turn. ' + image.title + ': ' + label(image) + '.' + reason;
  }

  draw('original');
})();
