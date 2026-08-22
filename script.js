/* ==========================================================================
   Target-Local Verifier Choice in Best-of-K Reasoning Selection
   --------------------------------------------------------------------------
   All figures are generated as inline SVG from the DATA block below, so the
   page has no external dependencies. To correct a number, edit DATA and
   reload — nothing else needs to change.

   Every value here is also printed in a table or in prose on the page, so the
   article degrades cleanly if scripts are disabled.
   ========================================================================== */
(function () {
  'use strict';

  /* ======================================================================
     DATA — edit here, not in the drawing code.
     ====================================================================== */

  /* Three reference points on the 22-generator panel (Table 26). */
  var HEADROOM = [
    { label: 'fixed PRM-7B',            sub: 'one verifier, every target', value: 43.02, delta: null,  cls: 'bar-dim' },
    { label: 'per-target oracle',       sub: 'best verifier per generator', value: 44.86, delta: 1.85, cls: 'bar-prm' },
    { label: 'per-problem oracle',      sub: 'in-pool upper bound, hindsight', value: 52.47, delta: 9.45, cls: 'bar-v4' }
  ];

  /* Local winners on the 22-target first-pass panel (Figure 3).
     Gain of the best local verifier over fixed PRM-7B, in pp. */
  var WINNERS = [
    { label: '13 PRM-local targets',   value: 0.00, cls: 'bar-dim', note: 'fixed PRM remains local winner' },
    { label: 'Qwen3.5-9B-Base',        value: 8.33, cls: 'bar-v4'  },
    { label: 'Qwen3-4B-Math',          value: 7.00, cls: 'bar-v4'  },
    { label: 'Qwen3-1.7B',             value: 7.00, cls: 'bar-v4'  },
    { label: 'Qwen3.5-4B-Base',        value: 6.00, cls: 'bar-v4'  },
    { label: 'Qwen3-4B',               value: 4.66, cls: 'bar-v4'  },
    { label: 'Phi-4-mini-reasoning',   value: 4.00, cls: 'bar-v4'  },
    { label: 'DSR1-Distill-Qwen-7B',   value: 2.33, cls: 'bar-v4'  },
    { label: 'Qwen3-0.6B',             value: 0.67, cls: 'bar-v4'  },
    { label: 'Qwen3.5-2B-Base',        value: 0.66, cls: 'bar-orm' }
  ];

  /* Candidate-text features along the two scale sweeps.
     len is the geometric-mean candidate length in characters. */
  var FEATURES = [
    { family: 'Qwen3.5-Base', label: 'Q3.5-0.8B', entropy: 1.54, len: 4000, regime: 'prm', dy: -13 },
    { family: 'Qwen3.5-Base', label: 'Q3.5-2B',   entropy: 0.84, len: 4300, regime: 'orm', dy: -13 },
    { family: 'Qwen3.5-Base', label: 'Q3.5-4B',   entropy: 0.20, len: 5700, regime: 'v4',  dy:  20 },
    { family: 'Qwen3.5-Base', label: 'Q3.5-9B',   entropy: 0.27, len: 6000, regime: 'v4',  dy: -13 },
    { family: 'Qwen3',        label: 'Q3-0.6B',   entropy: 0.67, len: 8200, regime: 'v4',  dy: -13 },
    { family: 'Qwen3',        label: 'Q3-4B',     entropy: 0.10, len: 7700, regime: 'v4',  dy: -13 },
    { family: 'Qwen3',        label: 'Q3-8B',     entropy: 0.98, len: 2200, regime: 'prm', dy: -13 },
    { family: 'Qwen3',        label: 'Q3-32B',    entropy: 1.22, len: 1100, regime: 'prm', dy:  20 }
  ];

  /* Budgeted policies (Table 1): mean delta pick@1 vs fixed PRM with CI95. */
  var POLICIES = [
    { label: 'SC vote',             mean: -1.98, lo: -4.36, hi: 0.27, group: 'no labels' },
    { label: 'cluster + PRM top-3', mean:  0.89, lo:  0.27, hi: 1.56, group: 'no labels' },
    { label: 'gated router',        mean:  1.41, lo:  0.21, hi: 2.76, group: 'no labels' },
    { label: 'PRM + V4-2B fusion',  mean:  2.35, lo:  1.09, hi: 3.53, group: '1.3x scoring', lead: true },
    { label: 'PVA-Calibrate',       mean:  1.12, lo:  0.14, hi: 2.31, group: '75 labels' },
    { label: 'PVA-Adapt PRM-only',  mean:  2.26, lo:  1.11, hi: 3.42, group: '75 labels', lead: true },
    { label: 'PVA-Adapt full-7',    mean:  2.02, lo:  0.95, hi: 3.05, group: '75 labels' }
  ];
  var ORACLE_REF = 1.85; /* per-target single-verifier oracle, same panel */

  /* Label-budget curve (Table 2). */
  var MCURVE = {
    m: [20, 30, 50, 75, 100],
    adapt: { name: 'PVA-Adapt full-7', mean: [1.17, 1.50, 1.85, 2.02, 2.24],
             lo: [0.07, 0.42, 0.77, 0.98, 1.18], hi: [2.25, 2.56, 2.91, 3.03, 3.29] },
    calib: { name: 'PVA-Calibrate',    mean: [-0.05, 0.33, 0.87, 1.13, 1.26],
             lo: [-1.16, -0.76, -0.18, 0.12, 0.30], hi: [0.95, 1.45, 1.95, 2.14, 2.21] }
  };

  /* ======================================================================
     Tiny SVG helpers
     ====================================================================== */

  var uid = 0;
  function svgOpen(w, h, name) {
    var id = 'cht' + (++uid);
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" preserveAspectRatio="xMidYMid meet"' +
           ' aria-labelledby="' + id + '"><title id="' + id + '">' + esc(name || 'chart') + '</title>';
  }

  /* A screen reader cannot read an SVG scatter, and two of these charts hold numbers
     that appear nowhere else in the document. Emit the same rows as a real table,
     visually hidden, so the data is reachable rather than merely decorative. */
  function srTable(caption, headers, rows) {
    var out = '<table class="sr-only"><caption>' + esc(caption) + '</caption><thead><tr>';
    headers.forEach(function (h) { out += '<th scope="col">' + esc(h) + '</th>'; });
    out += '</tr></thead><tbody>';
    rows.forEach(function (r) {
      out += '<tr><th scope="row">' + esc(r[0]) + '</th>';
      r.slice(1).forEach(function (c) { out += '<td>' + esc(c) + '</td>'; });
      out += '</tr>';
    });
    return out + '</tbody></table>';
  }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function txt(x, y, s, cls, size, anchor, weight) {
    return '<text x="' + r(x) + '" y="' + r(y) + '" class="' + cls + '"' +
           ' font-size="' + (size || 11) + '"' +
           (anchor ? ' text-anchor="' + anchor + '"' : '') +
           (weight ? ' font-weight="' + weight + '"' : '') +
           '>' + esc(s) + '</text>';
  }
  function line(x1, y1, x2, y2, cls) {
    return '<line x1="' + r(x1) + '" y1="' + r(y1) + '" x2="' + r(x2) + '" y2="' + r(y2) + '" class="' + cls + '"/>';
  }
  function rect(x, y, w, h, cls, extra) {
    return '<rect x="' + r(x) + '" y="' + r(y) + '" width="' + r(Math.max(0, w)) + '" height="' + r(h) +
           '" rx="2" class="' + cls + '"' + (extra || '') + '/>';
  }
  function circle(cx, cy, rad, cls) {
    return '<circle cx="' + r(cx) + '" cy="' + r(cy) + '" r="' + rad + '" class="' + cls + '"/>';
  }
  function r(n) { return Math.round(n * 100) / 100; }
  function sign(v) { return (v > 0 ? '+' : '') + v.toFixed(2); }
  function mount(id, markup) {
    var host = document.getElementById(id);
    if (host) { host.innerHTML = markup; }
  }

  /* ======================================================================
     1. Headroom — three reference points
     ====================================================================== */
  function drawHeadroom() {
    var W = 680, rowH = 54, padT = 12, padB = 30;
    var x0 = 176, x1 = W - 78;
    var H = padT + HEADROOM.length * rowH + padB;
    var max = 60;
    var sx = function (v) { return x0 + (v / max) * (x1 - x0); };
    var s = svgOpen(W, H, 'Mean pick@1 for three reference points on the 22-generator panel: fixed PRM-7B, the per-target oracle, and the per-problem oracle.');

    /* gridlines every 10 points */
    for (var g = 0; g <= max; g += 10) {
      s += line(sx(g), padT, sx(g), padT + HEADROOM.length * rowH, 'grid-line');
      s += txt(sx(g), padT + HEADROOM.length * rowH + 17, g + '%', 'tick-label', 10.5, 'middle');
    }
    s += line(x0, padT, x0, padT + HEADROOM.length * rowH, 'axis-line');

    HEADROOM.forEach(function (d, i) {
      var y = padT + i * rowH;
      var bh = 20;
      var by = y + (rowH - bh) / 2 - 4;
      s += txt(x0 - 12, by + 8, d.label, 'val-label', 12.5, 'end', 600);
      s += txt(x0 - 12, by + 22, d.sub, 'tick-label', 10.5, 'end');
      s += rect(x0, by, sx(d.value) - x0, bh, 'bar ' + d.cls);
      s += txt(sx(d.value) + 8, by + 14, d.value.toFixed(2) + '%', 'val-label fade-label', 12.5, 'start', 650);
      if (d.delta !== null) {
        s += txt(sx(d.value) + 8, by + 27, '+' + d.delta.toFixed(2) + ' pp vs fixed', 'tick-label fade-label', 10, 'start');
      }
    });

    s += '</svg>';
    mount('chart-headroom', s);
  }

  /* ======================================================================
     2. Local winners — gain over fixed PRM per target
     ====================================================================== */
  function drawWinners() {
    var W = 680, rowH = 30, padT = 10, padB = 30;
    var x0 = 196, x1 = W - 74;
    var H = padT + WINNERS.length * rowH + padB;
    var max = 9;
    var sx = function (v) { return x0 + (v / max) * (x1 - x0); };
    var s = svgOpen(W, H, 'Gain of the best local verifier over fixed PRM-7B for each of the nine targets where PRM is not the local winner.');

    for (var g = 0; g <= max; g += 2) {
      s += line(sx(g), padT, sx(g), padT + WINNERS.length * rowH, g === 0 ? 'axis-line' : 'grid-line');
      s += txt(sx(g), padT + WINNERS.length * rowH + 17, '+' + g, 'tick-label', 10.5, 'middle');
    }
    s += txt((x0 + x1) / 2, padT + WINNERS.length * rowH + 32, 'best local verifier gain over fixed PRM (pick@1, pp)',
             'tick-label', 10.5, 'middle');

    WINNERS.forEach(function (d, i) {
      var y = padT + i * rowH;
      var bh = 15;
      var by = y + (rowH - bh) / 2;
      s += txt(x0 - 12, by + 11.5, d.label, 'val-label', 11.5, 'end', d.cls === 'bar-dim' ? 500 : 600);
      if (d.value > 0) {
        s += rect(x0, by, sx(d.value) - x0, bh, 'bar ' + d.cls);
        s += txt(sx(d.value) + 7, by + 11.5, '+' + d.value.toFixed(2), 'val-label fade-label', 11, 'start', 650);
      } else {
        s += circle(x0, by + bh / 2, 3, 'dot-orm');
        s += txt(x0 + 10, by + 11.5, d.note, 'tick-label fade-label', 10.5, 'start');
      }
    });

    s += '</svg>';
    s += srTable('Best local verifier gain over fixed PRM-7B, in percentage points',
                 ['Target', 'Gain (pp)'],
                 WINNERS.map(function (d) {
                   return [d.label, d.value > 0 ? '+' + d.value.toFixed(2) : '0.00 (fixed PRM is the local winner)'];
                 }));
    mount('chart-winners', s);
  }

  /* ======================================================================
     3. Feature space — two scale sweeps walking opposite ways
     ====================================================================== */
  function drawFeatures() {
    var W = 680, H = 330;
    var L = 62, R = 22, T = 18, B = 54;
    var xMin = -0.05, xMax = 1.7;
    var yMin = 2.95, yMax = 4.0;           /* log10 characters */
    var sx = function (v) { return L + (v - xMin) / (xMax - xMin) * (W - L - R); };
    var sy = function (v) { return T + (yMax - v) / (yMax - yMin) * (H - T - B); };
    var lg = function (chars) { return Math.log(chars) / Math.LN10; };

    var s = svgOpen(W, H, 'Answer-cluster entropy against candidate length for eight targets across two scale sweeps, coloured by observed verifier regime.');

    /* grid */
    var yt = [3.0, 3.25, 3.5, 3.75, 4.0];
    yt.forEach(function (v) {
      s += line(L, sy(v), W - R, sy(v), 'grid-line');
      s += txt(L - 9, sy(v) + 3.5, v.toFixed(2), 'tick-label', 10, 'end');
    });
    var xt = [0, 0.25, 0.5, 0.75, 1.0, 1.25, 1.5];
    xt.forEach(function (v) {
      s += txt(sx(v), H - B + 18, v.toFixed(2), 'tick-label', 10, 'middle');
    });
    s += line(L, sy(yMin), W - R, sy(yMin), 'axis-line');
    s += line(L, T, L, sy(yMin), 'axis-line');
    s += txt((L + W - R) / 2, H - B + 38, 'answer-cluster entropy', 'tick-label', 11, 'middle');
    s += '<text transform="translate(' + (L - 40) + ',' + ((T + sy(yMin)) / 2) +
         ') rotate(-90)" class="tick-label" font-size="11" text-anchor="middle">candidate length (log&#8321;&#8320; chars)</text>';

    /* trajectory paths, in scale order */
    [['Qwen3.5-Base', 'path-track'], ['Qwen3', 'path-track2']].forEach(function (pair) {
      var pts = FEATURES.filter(function (d) { return d.family === pair[0]; });
      var path = pts.map(function (d, i) {
        return (i ? 'L' : 'M') + r(sx(d.entropy)) + ' ' + r(sy(lg(d.len)));
      }).join(' ');
      s += '<path d="' + path + '" class="' + pair[1] + '"/>';
    });

    /* points */
    FEATURES.forEach(function (d) {
      var cx = sx(d.entropy), cy = sy(lg(d.len));
      s += circle(cx, cy, 7.5, 'node-ring');
      s += circle(cx, cy, 5.5, 'dot-' + d.regime);
      s += txt(cx, cy + d.dy, d.label, 'val-label fade-label', 10.5, 'middle', 650);
    });

    s += '</svg>';
    mount('chart-features', s);
  }

  /* ======================================================================
     4. Policy forest plot
     ====================================================================== */
  function drawForest() {
    var W = 680, rowH = 34, padT = 22, padB = 40;
    var x0 = 178, x1 = W - 96;
    var H = padT + POLICIES.length * rowH + padB;
    var vMin = -5, vMax = 4;
    var sx = function (v) { return x0 + (v - vMin) / (vMax - vMin) * (x1 - x0); };
    var bottom = padT + POLICIES.length * rowH;
    var s = svgOpen(W, H, 'Forest plot of mean delta pick@1 with 95% confidence intervals for seven policies against fixed PRM-7B.');

    for (var g = vMin; g <= vMax; g += 1) {
      if (g === 0) continue;
      s += line(sx(g), padT - 8, sx(g), bottom, 'grid-line');
    }
    for (var t = vMin; t <= vMax; t += 1) {
      s += txt(sx(t), bottom + 17, (t > 0 ? '+' : '') + t, 'tick-label', 10.5, 'middle');
    }
    s += txt((x0 + x1) / 2, bottom + 33, '∆ pick@1 vs. fixed PRM-7B (percentage points)', 'tick-label', 10.5, 'middle');

    /* zero line and the per-target oracle reference */
    s += line(sx(0), padT - 8, sx(0), bottom, 'zero-line');
    s += '<line x1="' + r(sx(ORACLE_REF)) + '" y1="' + (padT - 8) + '" x2="' + r(sx(ORACLE_REF)) +
         '" y2="' + bottom + '" class="ref-line"/>';
    s += txt(sx(ORACLE_REF), padT - 12, 'per-target oracle +1.85', 'tick-label', 9.5, 'middle', 600);

    POLICIES.forEach(function (d, i) {
      var y = padT + i * rowH + rowH / 2;
      var strong = d.lo > 0;
      s += txt(x0 - 12, y + 4, d.label, 'val-label', 12, 'end', d.lead ? 700 : 550);
      s += line(sx(d.lo), y, sx(d.hi), y, 'ci-line');
      s += line(sx(d.lo), y - 4.5, sx(d.lo), y + 4.5, 'ci-line');
      s += line(sx(d.hi), y - 4.5, sx(d.hi), y + 4.5, 'ci-line');
      s += circle(sx(d.mean), y, d.lead ? 6 : 4.8, d.mean > 0 ? (strong ? 'dot-prm' : 'dot-orm') : 'dot-neg');
      s += txt(x1 + 12, y + 4, sign(d.mean), 'val-label fade-label', 12, 'start', d.lead ? 700 : 600);
    });

    s += '</svg>';
    mount('chart-forest', s);
  }

  /* ======================================================================
     5. Label-budget curve
     ====================================================================== */
  function drawMCurve() {
    var W = 680, H = 300;
    var L = 56, R = 148, T = 18, B = 52;
    var xMin = 15, xMax = 105;
    var yMin = -1.5, yMax = 3.5;
    var sx = function (v) { return L + (v - xMin) / (xMax - xMin) * (W - L - R); };
    var sy = function (v) { return T + (yMax - v) / (yMax - yMin) * (H - T - B); };
    var s = svgOpen(W, H, 'Label-budget curve: mean delta pick@1 against fixed PRM for PVA-Adapt full-7 and PVA-Calibrate, at 20 to 100 calibration probes.');

    [-1, 0, 1, 2, 3].forEach(function (v) {
      s += line(L, sy(v), W - R, sy(v), v === 0 ? 'zero-line' : 'grid-line');
      s += txt(L - 9, sy(v) + 3.5, (v > 0 ? '+' : '') + v, 'tick-label', 10, 'end');
    });
    MCURVE.m.forEach(function (m) {
      s += txt(sx(m), H - B + 18, 'm=' + m, 'tick-label', 10.5, 'middle');
    });
    s += line(L, sy(yMin), W - R, sy(yMin), 'axis-line');
    s += txt((L + W - R) / 2, H - B + 36, 'labelled calibration problems per target', 'tick-label', 10.5, 'middle');
    s += '<text transform="translate(' + (L - 36) + ',' + ((T + sy(yMin)) / 2) +
         ') rotate(-90)" class="tick-label" font-size="10.5" text-anchor="middle">∆ pick@1 (pp)</text>';

    function series(key, bandCls, lineCls, dotCls) {
      var d = MCURVE[key];
      var up = MCURVE.m.map(function (m, i) { return r(sx(m)) + ' ' + r(sy(d.hi[i])); });
      var dn = MCURVE.m.map(function (m, i) { return r(sx(m)) + ' ' + r(sy(d.lo[i])); }).reverse();
      var out = '<polygon points="' + up.concat(dn).join(' ') + '" class="' + bandCls + '"/>';
      out += '<polyline points="' + MCURVE.m.map(function (m, i) {
        return r(sx(m)) + ' ' + r(sy(d.mean[i]));
      }).join(' ') + '" class="' + lineCls + '"/>';
      MCURVE.m.forEach(function (m, i) {
        out += circle(sx(m), sy(d.mean[i]), 3.8, dotCls);
      });
      var last = d.mean.length - 1;
      out += txt(sx(MCURVE.m[last]) + 12, sy(d.mean[last]) + 4, d.name, 'val-label fade-label', 11.5, 'start', 650);
      out += txt(sx(MCURVE.m[last]) + 12, sy(d.mean[last]) + 18, sign(d.mean[last]) + ' pp at m=100',
                 'tick-label fade-label', 10, 'start');
      return out;
    }

    s += series('calib', 'band-b', 'line-b', 'dot-orm');
    s += series('adapt', 'band-a', 'line-a', 'dot-prm');

    s += '</svg>';
    s += srTable('Label-budget curve: mean delta pick@1 vs fixed PRM, with 95% confidence intervals',
                 ['Calibration probes', 'PVA-Adapt full-7', 'PVA-Calibrate'],
                 MCURVE.m.map(function (m, i) {
                   return ['m=' + m,
                           sign(MCURVE.adapt.mean[i]) + ' [' + sign(MCURVE.adapt.lo[i]) + ', ' + sign(MCURVE.adapt.hi[i]) + ']',
                           sign(MCURVE.calib.mean[i]) + ' [' + sign(MCURVE.calib.lo[i]) + ', ' + sign(MCURVE.calib.hi[i]) + ']'];
                 }));
    mount('chart-mcurve', s);
  }

  /* ======================================================================
     Chrome: theme, progress bar, TOC scrollspy, reveal, BibTeX copy
     ====================================================================== */

  var KEY = 'tlvc-theme';

  /* The inline script in <head> has already put the page in the right theme
     before first paint. Do not recompute it here — that would fight the
     pre-paint decision. Read the current state off the root element and only
     wire the toggle. */
  function initTheme() {
    var btn = document.getElementById('theme-toggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var next = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
      document.documentElement.classList.toggle('dark', next === 'dark');
      try { localStorage.setItem(KEY, next); } catch (e) { /* private mode */ }
    });
  }

  function initProgress() {
    var bar = document.getElementById('progress-bar');
    if (!bar) return;
    var tick = function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var pct = h > 0 ? (window.scrollY / h) * 100 : 0;
      bar.style.width = Math.min(100, Math.max(0, pct)) + '%';
    };
    window.addEventListener('scroll', tick, { passive: true });
    window.addEventListener('resize', tick);
    tick();
  }

  function initTOC() {
    var items = Array.prototype.slice.call(document.querySelectorAll('.toc__item'));
    if (!items.length) return;
    var sections = items
      .map(function (a) { return document.querySelector(a.getAttribute('href')); })
      .filter(Boolean);

    var setActive = function (idx) {
      items.forEach(function (a, i) { a.classList.toggle('is-active', i === idx); });
    };

    var tick = function () {
      var y = window.scrollY + 140;
      var idx = 0;
      sections.forEach(function (sec, i) { if (sec.offsetTop <= y) idx = i; });
      setActive(idx);
    };
    window.addEventListener('scroll', tick, { passive: true });
    window.addEventListener('resize', tick);
    tick();
  }

  function initReveal() {
    if (!('IntersectionObserver' in window)) return;
    var nodes = Array.prototype.slice
      .call(document.querySelectorAll('.figure, .verdict, .insight'))
      /* only animate what is below the fold at load, so nothing flashes */
      .filter(function (n) { return n.getBoundingClientRect().top > window.innerHeight; });

    nodes.forEach(function (n) { n.classList.add('reveal'); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -60px 0px' });
    nodes.forEach(function (n) { io.observe(n); });

    /* Anything still unrevealed must not stay invisible. Printing lays the whole
       document out without ever scrolling it, and screenshot and preview tools do
       the same, so force everything visible before print and again on a timer. */
    var revealAll = function () {
      nodes.forEach(function (n) { n.classList.add('is-in'); });
    };
    if (window.matchMedia) {
      var mq = window.matchMedia('print');
      if (mq.addEventListener) { mq.addEventListener('change', function (e) { if (e.matches) revealAll(); }); }
    }
    window.addEventListener('beforeprint', revealAll);
    setTimeout(revealAll, 4000);
  }

  function initCopy() {
    var btn = document.getElementById('copy-bib');
    var block = document.getElementById('bibtex-block');
    if (!btn || !block) return;
    btn.addEventListener('click', function () {
      var done = function () {
        btn.textContent = 'Copied';
        setTimeout(function () { btn.textContent = 'Copy'; }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(block.textContent).then(done, function () { done(); });
      } else {
        var sel = window.getSelection();
        var range = document.createRange();
        range.selectNodeContents(block);
        sel.removeAllRanges(); sel.addRange(range);
        try { document.execCommand('copy'); } catch (e) { /* ignore */ }
        sel.removeAllRanges();
        done();
      }
    });
  }

  function draw() {
    drawHeadroom();
    drawWinners();
    drawFeatures();
    drawForest();
    drawMCurve();
  }

  function init() {
    initTheme();
    draw();
    initProgress();
    initTOC();
    initReveal();
    initCopy();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
