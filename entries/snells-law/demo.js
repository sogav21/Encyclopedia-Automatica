(() => {
  const canvas = document.getElementById('demo');
  const controls = document.getElementById('controls');
  const ctx = canvas.getContext('2d');
  const { width, height } = canvas;
  const surface = { x: width / 2, y: height / 2 };
  const nAir = 1.00;
  const nWater = 1.33;
  const degrees = 180 / Math.PI;
  const incidentColor = '#b4441f';
  const refractedColor = '#1c7a82';
  const ink = '#1d1b17';

  const slider = document.createElement('input');
  slider.type = 'range';
  slider.min = '0';
  slider.max = '80';
  slider.step = '1';
  slider.value = '30';

  const label = document.createElement('label');
  label.append('Angle of incidence', slider);

  const readout = document.createElement('output');
  readout.setAttribute('aria-live', 'polite');
  readout.style.flexBasis = '100%';

  const key = document.createElement('p');
  key.id = 'snells-law-key';
  key.textContent = 'Air (n = 1.00) to water (n = 1.33). Both angles are measured from the dashed normal, perpendicular to the surface.';
  key.style.margin = '0';
  key.style.flexBasis = '100%';
  slider.setAttribute('aria-describedby', key.id);
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', 'An incident ray in air and a refracted ray in water, with arrows showing the direction of travel and a dashed normal at the surface.');
  controls.append(label, readout, key);

  function ray(from, to, color) {
    ctx.strokeStyle = ctx.fillStyle = color;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();

    const angle = Math.atan2(to.y - from.y, to.x - from.x);
    const x = from.x + 0.62 * (to.x - from.x);
    const y = from.y + 0.62 * (to.y - from.y);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 20 * Math.cos(angle - 0.45), y - 20 * Math.sin(angle - 0.45));
    ctx.lineTo(x - 20 * Math.cos(angle + 0.45), y - 20 * Math.sin(angle + 0.45));
    ctx.closePath();
    ctx.fill();
  }

  function arc(radius, start, end, color) {
    ctx.lineWidth = 3;
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.arc(surface.x, surface.y, radius, start, end);
    ctx.stroke();
  }

  function draw() {
    const incidence = Number(slider.value);
    const incoming = incidence / degrees;
    const outgoing = Math.asin((nAir / nWater) * Math.sin(incoming));
    const refraction = incidence === 0 ? '0°' : (outgoing * degrees).toFixed(1) + '°';
    slider.setAttribute('aria-valuetext', incidence + ' degrees');
    const direction = incidence === 0 ? 'No bend at normal incidence.' : 'The ray bends toward the normal.';
    readout.value = `Incidence: ${incidence}°. Refraction: ${refraction}. ${direction}`;

    ctx.fillStyle = '#fffdf8';
    ctx.fillRect(0, 0, width, surface.y);
    ctx.fillStyle = '#e8f4f3';
    ctx.fillRect(0, surface.y, width, height - surface.y);

    ctx.strokeStyle = '#6b655a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(20, surface.y);
    ctx.lineTo(width - 20, surface.y);
    ctx.stroke();

    ctx.setLineDash([9, 7]);
    ctx.beginPath();
    ctx.moveTo(surface.x, 16);
    ctx.lineTo(surface.x, height - 16);
    ctx.stroke();
    ctx.setLineDash([]);

    const length = 150;
    ray({ x: surface.x - length * Math.sin(incoming), y: surface.y - length * Math.cos(incoming) }, surface, incidentColor);
    ray(surface, { x: surface.x + length * Math.sin(outgoing), y: surface.y + length * Math.cos(outgoing) }, refractedColor);
    if (incidence > 0) {
      arc(52, -Math.PI / 2 - incoming, -Math.PI / 2, incidentColor);
      arc(66, Math.PI / 2 - outgoing, Math.PI / 2, refractedColor);
    }

    ctx.fillStyle = ink;
    ctx.textAlign = 'left';
    ctx.font = '600 27px system-ui, sans-serif';
    ctx.fillText('Air  n = 1.00', 32, 54);
    ctx.fillText('Water  n = 1.33', 32, surface.y + 54);
    ctx.font = '20px system-ui, sans-serif';
    ctx.fillText('Normal', surface.x + 12, 35);
    ctx.textAlign = 'right';
    ctx.fillText('Surface', width - 25, surface.y - 12);
    ctx.textAlign = 'left';
    ctx.fillStyle = incidentColor;
    ctx.fillText(`θ₁ = ${incidence}°`, surface.x + 12, surface.y - 60);
    ctx.textAlign = 'right';
    ctx.fillStyle = refractedColor;
    ctx.fillText(`θ₂ = ${refraction}`, surface.x - 12, surface.y + 70);
  }

  slider.addEventListener('input', draw);
  draw();
})();
