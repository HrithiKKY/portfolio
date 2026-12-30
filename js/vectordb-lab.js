/* ==========================================================================
   Interactive VectorDB Mini-Lab (Mounted inside the Vector Search Lab modal)
   Real client-side HNSW (3-layer), KD-Tree, and Brute-Force comparison.
   ========================================================================== */

window.initVectorLab = function initVectorLab(containerEl) {
  if (!containerEl) return;

  containerEl.innerHTML = `
    <div class="lab-toolbar">
      <div class="lab-tabs" role="tablist">
        <button type="button" class="lab-tab active" data-algo="hnsw">HNSW</button>
        <button type="button" class="lab-tab" data-algo="kdtree">KD-Tree</button>
        <button type="button" class="lab-tab" data-algo="bruteforce">Brute-Force</button>
      </div>
      <div class="lab-controls">
        <label>K=<span id="mLabK">5</span> <input id="mLabSlider" type="range" min="1" max="10" value="5" /></label>
        <button type="button" class="lab-btn-mini" id="mLabRand">Query</button>
        <button type="button" class="lab-btn-mini" id="mLabNew">Regen</button>
      </div>
    </div>
    <div class="lab-canvas-box">
      <canvas id="modalVectorCanvas" width="700" height="360"></canvas>
    </div>
    <div class="lab-bench" id="mLabBench"></div>
    <p style="font-size:12px;color:rgba(244,241,234,0.5);margin-top:10px;">
      Click or drag anywhere inside the canvas to place a query vector. Inspired by the C++ VectorDB engine comparing HNSW, KD-Tree, and brute-force search (N = 90 clustered 2D vectors).
    </p>
  `;

  const canvas = containerEl.querySelector('#modalVectorCanvas');
  const ctx = canvas.getContext('2d');
  const benchEl = containerEl.querySelector('#mLabBench');
  const kEl = containerEl.querySelector('#mLabK');
  const slider = containerEl.querySelector('#mLabSlider');
  const tabs = Array.from(containerEl.querySelectorAll('.lab-tab'));

  const N = 90;
  let W = 700, H = 360;
  let activeAlgo = 'hnsw';
  let K = 5;
  let dragging = false;
  let points = [], kdRoot = null, hnsw = null;
  let query = { x: 0.56, y: 0.44 };

  const dist2 = (a, b) => (a.x - b.x) ** 2 + (a.y - b.y) ** 2;

  function buildData() {
    const centers = [
      { x: 0.24, y: 0.3 }, { x: 0.72, y: 0.28 }, { x: 0.5, y: 0.56 },
      { x: 0.25, y: 0.74 }, { x: 0.78, y: 0.72 }
    ];
    points = [];
    for (let i = 0; i < N; i++) {
      let x, y;
      if (i < N - 10) {
        const c = centers[i % centers.length];
        const a = Math.random() * Math.PI * 2;
        const r = (Math.random() + Math.random()) * 0.11;
        x = c.x + Math.cos(a) * r;
        y = c.y + Math.sin(a) * r;
      } else {
        x = 0.08 + Math.random() * 0.84;
        y = 0.08 + Math.random() * 0.84;
      }
      points.push({
        id: i,
        x: Math.max(0.055, Math.min(0.945, x)),
        y: Math.max(0.07, Math.min(0.93, y)),
        level: 0
      });
    }
    kdRoot = buildKD(points.map((p) => p.id), 0, { x0: 0, y0: 0, x1: 1, y1: 1 });
    hnsw = buildHNSW();
  }

  function buildKD(idxs, depth, b) {
    if (!idxs.length) return null;
    const axis = depth % 2;
    idxs.sort((a, c) => (axis === 0 ? points[a].x - points[c].x : points[a].y - points[c].y));
    const mid = Math.floor(idxs.length / 2);
    const id = idxs[mid];
    const p = points[id];
    return {
      idx: id,
      axis,
      bounds: b,
      left: buildKD(idxs.slice(0, mid), depth + 1, axis === 0 ? { ...b, x1: p.x } : { ...b, y1: p.y }),
      right: buildKD(idxs.slice(mid + 1), depth + 1, axis === 0 ? { ...b, x0: p.x } : { ...b, y0: p.y })
    };
  }

  function searchKD(q, k) {
    const visited = [], splits = [], best = [];
    let evals = 0;
    function push(idx, d2) {
      if (best.length < k) { best.push({ idx, d2 }); best.sort((a, b) => b.d2 - a.d2); }
      else if (d2 < best[0].d2) { best[0] = { idx, d2 }; best.sort((a, b) => b.d2 - a.d2); }
    }
    function rec(node) {
      if (!node) return;
      const p = points[node.idx];
      visited.push(node.idx); splits.push(node); evals++;
      push(node.idx, dist2(q, p));
      const diff = node.axis === 0 ? q.x - p.x : q.y - p.y;
      rec(diff < 0 ? node.left : node.right);
      const worst = best.length < k ? Infinity : best[0].d2;
      if (diff * diff <= worst) rec(diff < 0 ? node.right : node.left);
    }
    rec(kdRoot);
    best.sort((a, b) => a.d2 - b.d2);
    return { results: best.map((x) => x.idx), visited, splits, evals };
  }

  function buildHNSW() {
    const layers = [[], [], []];
    const adj = [0, 1, 2].map(() => Array.from({ length: N }, () => []));
    for (let i = 0; i < N; i++) {
      const r = Math.random();
      const lvl = r < 0.065 ? 2 : r < 0.28 ? 1 : 0;
      points[i].level = lvl;
      for (let l = 0; l <= lvl; l++) layers[l].push(i);
    }
    if (layers[2].length < 3) {
      for (let i = 0; i < 3; i++) {
        if (!layers[2].includes(i)) layers[2].push(i);
        if (!layers[1].includes(i)) layers[1].push(i);
      }
    }
    const M = [6, 5, 3];
    for (let l = 0; l <= 2; l++) {
      const nodes = layers[l];
      for (const u of nodes) {
        const cands = nodes
          .filter((v) => v !== u)
          .map((v) => ({ v, d2: dist2(points[u], points[v]) }))
          .sort((a, b) => a.d2 - b.d2)
          .slice(0, M[l]);
        for (const c of cands) {
          if (!adj[l][u].includes(c.v)) adj[l][u].push(c.v);
          if (!adj[l][c.v].includes(u)) adj[l][c.v].push(u);
        }
      }
    }
    return { adj, entry: layers[2][0] };
  }

  function searchHNSW(q, k) {
    const seen = new Set(), checked = new Set(), edges = [];
    let evals = 0;
    const measure = (id) => {
      if (!checked.has(id)) { checked.add(id); evals++; }
      return dist2(q, points[id]);
    };
    let curr = hnsw.entry, currD = measure(curr);
    seen.add(curr);
    for (let l = 2; l >= 1; l--) {
      let better = true;
      while (better) {
        better = false;
        for (const nb of hnsw.adj[l][curr]) {
          seen.add(nb);
          const d = measure(nb);
          if (d < currD) { edges.push({ from: curr, to: nb, layer: l }); curr = nb; currD = d; better = true; }
        }
      }
    }
    const ef = Math.max(k + 8, 14);
    const exp = new Set([curr]);
    const cands = [{ idx: curr, d2: currD }];
    const res = [{ idx: curr, d2: currD }];
    while (cands.length) {
      cands.sort((a, b) => a.d2 - b.d2);
      const bestC = cands.shift();
      res.sort((a, b) => a.d2 - b.d2);
      if (bestC.d2 > (res.length >= ef ? res[ef - 1].d2 : Infinity)) break;
      for (const nb of hnsw.adj[0][bestC.idx]) {
        if (exp.has(nb)) continue;
        exp.add(nb); seen.add(nb);
        const d = measure(nb);
        const worst = res.length >= ef ? res[ef - 1].d2 : Infinity;
        if (d < worst || res.length < ef) {
          edges.push({ from: bestC.idx, to: nb, layer: 0 });
          cands.push({ idx: nb, d2: d });
          res.push({ idx: nb, d2: d });
          if (res.length > ef) { res.sort((a, b) => a.d2 - b.d2); res.pop(); }
        }
      }
    }
    res.sort((a, b) => a.d2 - b.d2);
    return { results: res.slice(0, k).map((r) => r.idx), visited: [...seen], edges, entry: hnsw.entry, evals };
  }

  function searchBF(q, k) {
    const all = points.map((p) => ({ idx: p.id, d2: dist2(q, p) })).sort((a, b) => a.d2 - b.d2);
    return { results: all.slice(0, k).map((r) => r.idx), visited: points.map((p) => p.id), evals: N };
  }

  function recall(found, exact) {
    const s = new Set(exact);
    return Math.round((found.filter((id) => s.has(id)).length / exact.length) * 100);
  }

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    W = Math.max(280, Math.floor(rect.width));
    H = 340;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    canvas.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw() {
    const bf = searchBF(query, K);
    const kd = searchKD(query, K);
    const hn = searchHNSW(query, K);
    const act = activeAlgo === 'bruteforce' ? bf : activeAlgo === 'kdtree' ? kd : hn;
    const vSet = new Set(act.visited), rSet = new Set(act.results);

    ctx.clearRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(244,241,234,0.04)';
    for (let x = 44; x < W; x += 44) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 44; y < H; y += 44) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

    const qx = query.x * W, qy = query.y * H;

    if (activeAlgo === 'kdtree') {
      for (const n of kd.splits) {
        const p = points[n.idx], b = n.bounds;
        ctx.strokeStyle = 'rgba(130, 212, 224, 0.36)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        if (n.axis === 0) { ctx.moveTo(p.x * W, b.y0 * H); ctx.lineTo(p.x * W, b.y1 * H); }
        else { ctx.moveTo(b.x0 * W, p.y * H); ctx.lineTo(b.x1 * W, p.y * H); }
        ctx.stroke();
      }
    } else if (activeAlgo === 'hnsw') {
      ctx.strokeStyle = 'rgba(244,241,234,0.06)';
      ctx.lineWidth = 1;
      for (let u = 0; u < N; u++) {
        for (const v of hnsw.adj[0][u]) {
          if (v <= u) continue;
          ctx.beginPath();
          ctx.moveTo(points[u].x * W, points[u].y * H);
          ctx.lineTo(points[v].x * W, points[v].y * H);
          ctx.stroke();
        }
      }
      for (const e of hn.edges) {
        ctx.strokeStyle = e.layer >= 1 ? 'rgba(255,217,179,0.9)' : 'rgba(255,217,179,0.34)';
        ctx.lineWidth = e.layer >= 1 ? 2.1 : 1.1;
        ctx.beginPath();
        ctx.moveTo(points[e.from].x * W, points[e.from].y * H);
        ctx.lineTo(points[e.to].x * W, points[e.to].y * H);
        ctx.stroke();
      }
    } else {
      ctx.strokeStyle = 'rgba(255,217,179,0.12)';
      ctx.lineWidth = 1;
      for (const p of points) {
        ctx.beginPath(); ctx.moveTo(qx, qy); ctx.lineTo(p.x * W, p.y * H); ctx.stroke();
      }
    }

    for (const id of act.results) {
      ctx.strokeStyle = 'rgba(130, 212, 224, 0.72)';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(qx, qy); ctx.lineTo(points[id].x * W, points[id].y * H); ctx.stroke();
    }

    for (const p of points) {
      const px = p.x * W, py = p.y * H;
      ctx.beginPath();
      if (rSet.has(p.id)) {
        ctx.fillStyle = '#82d4e0'; ctx.arc(px, py, 4.8, 0, Math.PI * 2);
      } else if (vSet.has(p.id)) {
        ctx.fillStyle = 'rgba(255, 217, 179, 0.78)'; ctx.arc(px, py, 3.4, 0, Math.PI * 2);
      } else {
        ctx.fillStyle = 'rgba(244, 241, 234, 0.25)'; ctx.arc(px, py, 2.6, 0, Math.PI * 2);
      }
      ctx.fill();
    }

    ctx.fillStyle = '#ffd9b3';
    ctx.beginPath(); ctx.arc(qx, qy, 6, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#0a0e16'; ctx.lineWidth = 2; ctx.stroke();

    const rows = [
      { key: 'hnsw', name: 'HNSW', evals: hn.evals, rec: recall(hn.results, bf.results) },
      { key: 'kdtree', name: 'KD-Tree', evals: kd.evals, rec: recall(kd.results, bf.results) },
      { key: 'bruteforce', name: 'Brute-Force', evals: bf.evals, rec: 100 }
    ];
    benchEl.innerHTML = rows.map((r) => `
      <div class="lab-bench-card ${r.key === activeAlgo ? 'active' : ''}">
        <strong>${r.name}</strong>
        <span>${r.evals}/${N} dists · ${r.rec}% recall · ${(bf.evals / Math.max(1, r.evals)).toFixed(1)}×</span>
      </div>
    `).join('');
  }

  function setFromEvent(e) {
    const rect = canvas.getBoundingClientRect();
    query.x = Math.max(0.04, Math.min(0.96, (e.clientX - rect.left) / rect.width));
    query.y = Math.max(0.05, Math.min(0.95, (e.clientY - rect.top) / rect.height));
    draw();
  }

  canvas.addEventListener('pointerdown', (e) => { dragging = true; canvas.setPointerCapture(e.pointerId); setFromEvent(e); });
  canvas.addEventListener('pointermove', (e) => { if (dragging) setFromEvent(e); });
  canvas.addEventListener('pointerup', () => { dragging = false; });

  tabs.forEach((btn) => btn.addEventListener('click', () => {
    activeAlgo = btn.dataset.algo;
    tabs.forEach((t) => t.classList.toggle('active', t === btn));
    draw();
  }));
  slider.addEventListener('input', () => { K = Number(slider.value); kEl.textContent = String(K); draw(); });
  containerEl.querySelector('#mLabRand').addEventListener('click', () => { query = { x: 0.1 + Math.random() * 0.8, y: 0.12 + Math.random() * 0.76 }; draw(); });
  containerEl.querySelector('#mLabNew').addEventListener('click', () => { buildData(); draw(); });

  buildData();
  resize();
  draw();
};
