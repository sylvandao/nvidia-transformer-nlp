/* Theme-aware SVG thumbnails for the three labs (p1 … p3).
 * These are diagrams of what each lab does, not charts: the labs' own
 * outputs are not in the repository. Registers into window.THUMBS for app.js.
 */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const T = (window.THUMBS = window.THUMBS || {});

  const svg = () => {
    const s = document.createElementNS(NS, 'svg');
    s.setAttribute('viewBox', '0 0 320 200');
    s.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    return s;
  };
  const el = (parent, tag, attrs, style, text) => {
    const n = document.createElementNS(NS, tag);
    Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v));
    if (style) n.setAttribute('style', style); // CSS vars follow the page theme
    if (text != null) n.textContent = text;
    parent.appendChild(n);
    return n;
  };
  const label = (p, x, y, t, size, style) =>
    el(p, 'text', { x, y, 'text-anchor': 'middle', 'dominant-baseline': 'middle', 'font-size': size || 13 },
      'fill:var(--text-primary);font-family:inherit;' + (style || ''), t);
  const chip = (p, x, y, w, h, fill, stroke) =>
    el(p, 'rect', { x, y, width: w, height: h, rx: 7 }, `fill:${fill};stroke:${stroke};stroke-width:1.5`);

  /* Part 1: cross-attention in English -> German translation */
  T.p1 = {
    draw() {
      const s = svg();
      const src = ['The', 'cat', 'sleeps'], tgt = ['Die', 'Katze', 'schläft'];
      const X = (i) => 62 + i * 98, W = 84;
      tgt.forEach((_, j) => src.forEach((__, i) => {
        const strong = i === j;
        el(s, 'line', { x1: X(j), y1: 132, x2: X(i), y2: 68 },
          `stroke:${strong ? 'var(--series-1)' : 'var(--line)'};stroke-width:${strong ? 3.5 : 1.5};stroke-linecap:round`);
      }));
      src.forEach((t, i) => { chip(s, X(i) - W / 2, 36, W, 32, 'var(--surface-1)', 'var(--line)'); label(s, X(i), 52, t, 14); });
      tgt.forEach((t, j) => { chip(s, X(j) - W / 2, 132, W, 32, 'var(--accent-soft)', 'var(--series-1)'); label(s, X(j), 148, t, 14, 'font-weight:600'); });
      label(s, 160, 18, 'EN', 11, 'fill:var(--text-secondary);font-weight:700;letter-spacing:.1em');
      label(s, 160, 184, 'DE', 11, 'fill:var(--text-secondary);font-weight:700;letter-spacing:.1em');
      return s;
    },
  };

  /* Part 2: one encoder, two heads - a class per abstract, an IOB tag per token */
  T.p2 = {
    draw() {
      const s = svg();
      const toks = [['Hereditary', 'O', 78], ['breast', 'B', 62], ['cancer', 'I', 62], ['risk', 'O', 48]];
      let x = 22;
      toks.forEach(([t, tag, w]) => {
        const dis = tag !== 'O';
        chip(s, x, 34, w, 30, dis ? 'var(--accent-soft)' : 'var(--surface-1)', dis ? 'var(--series-1)' : 'var(--line)');
        label(s, x + w / 2, 49, t, 12.5, dis ? 'font-weight:600' : '');
        label(s, x + w / 2, 80, tag, 12.5, `font-weight:700;fill:${dis ? 'var(--series-1)' : 'var(--text-secondary)'}`);
        x += w + 8;
      });
      el(s, 'line', { x1: 22, x2: 298, y1: 106, y2: 106 }, 'stroke:var(--line)');
      const cls = [['cancer', true], ['neurological', false], ['other', false]];
      x = 22;
      cls.forEach(([t, on]) => {
        const w = t.length * 7.4 + 22;
        chip(s, x, 128, w, 30, on ? 'var(--series-1)' : 'var(--surface-1)', on ? 'var(--series-1)' : 'var(--line)');
        label(s, x + w / 2, 143, t, 12.5, on ? 'fill:#fff;font-weight:600' : 'fill:var(--text-secondary)');
        x += w + 8;
      });
      return s;
    },
  };

  /* Part 3: requests batched by Triton, run on a TensorRT engine */
  T.p3 = {
    draw() {
      const s = svg();
      [[30, 50], [44, 82], [26, 112], [40, 142]].forEach(([x, y]) => {
        el(s, 'rect', { x, y, width: 18, height: 14, rx: 3 }, 'fill:var(--series-2)');
        el(s, 'line', { x1: x + 20, y1: y + 7, x2: 92, y2: 104 }, 'stroke:var(--line);stroke-width:1.5');
      });
      chip(s, 92, 26, 206, 154, 'var(--surface-1)', 'var(--line)');
      label(s, 195, 42, 'Triton', 12, 'font-weight:700;fill:var(--text-secondary)');
      [0, 1, 2, 3].forEach((k) => el(s, 'rect', { x: 106, y: 76 + k * 13, width: 40, height: 10, rx: 2 }, 'fill:var(--series-2)'));
      label(s, 126, 140, 'batch', 11, 'fill:var(--text-secondary)');
      el(s, 'line', { x1: 152, y1: 101, x2: 176, y2: 101 }, 'stroke:var(--text-secondary);stroke-width:1.5');
      chip(s, 178, 70, 104, 62, 'var(--accent-soft)', 'var(--series-1)');
      label(s, 230, 93, 'TensorRT', 13.5, 'font-weight:700');
      label(s, 230, 111, 'FP16', 11.5, 'fill:var(--text-secondary);font-family:var(--mono)');
      label(s, 230, 160, 'BERT-Large QA', 11, 'fill:var(--text-secondary)');
      return s;
    },
  };
})();
