/* ==========================================================================
   Procedural Diagonal Ribbed Knit + Speckled Paper-Grain Overlay
   Replicates the tactile analog screen texture across the entire viewport
   using a lightweight local HTML5 Canvas (zero external CDN dependencies).
   ========================================================================== */

(function () {
  const canvas = document.getElementById('textureOverlay');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  // Create a seamless 256×256 diagonal twill/ribbed knit + fiber speckle tile
  function buildTile() {
    const size = 256;
    const tile = document.createElement('canvas');
    tile.width = size;
    tile.height = size;
    const tctx = tile.getContext('2d');

    // Warm light base so multiply blend preserves underlying brightness with tactile ribs
    tctx.fillStyle = '#e7e5df';
    tctx.fillRect(0, 0, size, size);

    // Diagonal ribbed weave lines (-32 deg)
    const spacing = 6;
    for (let i = -size; i < size * 2; i += spacing) {
      // Soft trough
      tctx.strokeStyle = 'rgba(42, 48, 38, 0.24)';
      tctx.lineWidth = 2.1;
      tctx.beginPath();
      tctx.moveTo(i, 0);
      tctx.lineTo(i - size, size);
      tctx.stroke();

      // Subtle ridge highlight
      tctx.strokeStyle = 'rgba(255, 253, 246, 0.42)';
      tctx.lineWidth = 1.25;
      tctx.beginPath();
      tctx.moveTo(i + 2.2, 0);
      tctx.lineTo(i + 2.2 - size, size);
      tctx.stroke();
    }

    // Subtle cross-stitch modulation
    for (let y = 0; y < size; y += 8) {
      tctx.strokeStyle = 'rgba(30, 34, 28, 0.045)';
      tctx.lineWidth = 1;
      tctx.beginPath();
      tctx.moveTo(0, y);
      tctx.lineTo(size, y);
      tctx.stroke();
    }

    // Organic fine paper grain noise
    const img = tctx.getImageData(0, 0, size, size);
    const data = img.data;
    let seed = 1337;
    function rand() {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    }
    for (let i = 0; i < data.length; i += 4) {
      const n = (rand() - 0.5) * 26;
      data[i] = Math.max(0, Math.min(255, data[i] + n));
      data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + n));
      data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + n));
    }
    tctx.putImageData(img, 0, 0);

    // Occasional organic dark-olive/teal cotton flecks (like handmade recycled paper)
    const fleckColors = [
      'rgba(48, 72, 62, 0.28)',
      'rgba(66, 86, 68, 0.22)',
      'rgba(32, 42, 36, 0.25)',
      'rgba(105, 118, 92, 0.20)'
    ];
    for (let k = 0; k < 28; k++) {
      const fx = rand() * size;
      const fy = rand() * size;
      const rx = 2 + rand() * 5.5;
      const ry = 1.4 + rand() * 3.8;
      const rot = rand() * Math.PI;
      tctx.save();
      tctx.translate(fx, fy);
      tctx.rotate(rot);
      tctx.fillStyle = fleckColors[Math.floor(rand() * fleckColors.length)];
      tctx.beginPath();
      tctx.moveTo(-rx, -ry * 0.4);
      tctx.quadraticCurveTo(0, -ry * 1.15, rx, -ry * 0.2);
      tctx.quadraticCurveTo(rx * 0.9, ry, -rx * 0.3, ry * 0.9);
      tctx.closePath();
      tctx.fill();
      tctx.restore();
    }

    return tile;
  }

  const tile = buildTile();
  let pattern = null;

  function draw() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    pattern = ctx.createPattern(tile, 'repeat');
    if (pattern) {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = pattern;
      ctx.fillRect(0, 0, w, h);
    }
  }

  draw();
  window.addEventListener('resize', draw);
})();
