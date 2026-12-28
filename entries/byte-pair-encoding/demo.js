(() => {
  const canvas = document.getElementById('demo');
  const ctx = canvas.getContext('2d');
  const controls = document.getElementById('controls');
  const corpus = [['tan', 4], ['ten', 3], ['ant', 3], ['tent', 2], ['tanned', 2]];
  const mergeLimit = 3;
  const initialWords = corpus.map(([word, weight]) => ({ word, weight, tokens: [...word, '_'] }));
  const initialSize = new Set(initialWords.flatMap(({ tokens }) => tokens)).size;
  const merges = [];
  let words = initialWords;

  const key = document.createElement('p');
  key.style.cssText = 'flex-basis:100%;margin:0';
  key.textContent = 'A word’s weight is how often it occurs. The underscore marks the end of a word.';
  const splits = document.createElement('ul');
  splits.setAttribute('aria-label', 'Weighted word splits');
  splits.style.cssText = 'flex-basis:100%;display:flex;flex-wrap:wrap;gap:4px 16px;list-style:none;padding:0;margin:0;font:14px ui-monospace,monospace';
  const readout = document.createElement('output');
  readout.style.cssText = 'flex-basis:100%;font-size:14px;color:#1d1b17';
  const advance = document.createElement('button');
  advance.type = 'button';
  controls.append(key, splits, readout, advance);
  canvas.setAttribute('aria-hidden', 'true');

  function mostFrequentPair(current) {
    const counts = new Map();
    for (const { tokens, weight } of current) {
      for (let index = 1; index < tokens.length; index++) {
        const pair = tokens[index - 1] + ' ' + tokens[index];
        counts.set(pair, (counts.get(pair) ?? 0) + weight);
      }
    }
    const count = Math.max(...counts.values());
    const tied = [...counts.keys()].filter(pair => counts.get(pair) === count).sort();
    return { pair: tied[0].split(' '), count, tied };
  }

  function applyMerge(tokens, [left, right]) {
    const result = [];
    for (let index = 0; index < tokens.length; index++) {
      if (tokens[index] === left && tokens[index + 1] === right) {
        result.push(left + right);
        index++;
      } else {
        result.push(tokens[index]);
      }
    }
    return result;
  }

  function draw() {
    ctx.fillStyle = '#fffdf8';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#1d1b17';
    ctx.font = 'bold 31px system-ui';
    ctx.fillText('Weighted word splits', 24, 45);

    const latest = merges.at(-1);
    const merged = latest?.pair.join('');
    splits.replaceChildren();
    words.forEach(({ word, weight, tokens }, index) => {
      const row = document.createElement('li');
      row.textContent = word + ' × ' + weight + ': ' + tokens.join(' ');
      splits.append(row);

      const y = 93 + 54 * index;
      ctx.fillStyle = '#f2eee4';
      ctx.fillRect(24, y - 22, 672, 44);
      ctx.fillStyle = '#1d1b17';
      ctx.font = 'bold 25px system-ui';
      ctx.fillText(word + ' × ' + weight, 36, y + 8);
      let x = 225;
      ctx.font = 'bold 26px ui-monospace, monospace';
      for (const token of tokens) {
        const width = ctx.measureText(token).width + 24;
        ctx.fillStyle = token === merged ? '#1c7a82' : '#fffdf8';
        ctx.fillRect(x, y - 17, width, 34);
        ctx.fillStyle = token === merged ? '#fffdf8' : '#1d1b17';
        ctx.fillText(token, x + 12, y + 8);
        x += width + 8;
      }
    });

    const size = initialSize + merges.length;
    const complete = merges.length === mergeLimit;
    let message = 'Start with individual characters.';
    if (latest) {
      message = 'Merge ' + merges.length + ' of ' + mergeLimit + ': ' + latest.pair.join(' + ')
        + ' → ' + merged + ' (' + latest.count + ' weighted occurrences).';
      if (latest.tied.length > 1) {
        message += ' Tied at ' + latest.count + ': ' + latest.tied.map(pair => pair.replace(' ', ' + ')).join(', ')
          + '. Choose the first in character order.';
      }
    }
    message += ' Vocabulary: ' + size + ' symbols.';
    if (complete) {
      const pieces = merges.reduce((tokens, { pair }) => applyMerge(tokens, pair), [...'tenant', '_']);
      message += ' Unseen word tenant: ' + pieces.join(' ') + '.';
    }
    readout.textContent = message;
    advance.textContent = complete ? 'Reset' : 'Next merge';
    ctx.fillStyle = '#1d1b17';
    ctx.font = '24px system-ui';
    ctx.fillText('Vocabulary: ' + size + ' symbols', 24, 374);
  }

  advance.addEventListener('click', () => {
    if (merges.length === mergeLimit) {
      words = initialWords;
      merges.length = 0;
    } else {
      const next = mostFrequentPair(words);
      merges.push(next);
      words = words.map(word => ({ ...word, tokens: applyMerge(word.tokens, next.pair) }));
    }
    draw();
  });
  draw();
})();
