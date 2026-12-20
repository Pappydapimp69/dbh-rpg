// Legacy terrain assets: asynchronous loading with procedural fallback.
const terrainNames = ["grass", "sand", "water", "stone", "road"];
const assets = new Map();
export function loadLegacyTerrain() {
  for (const name of terrainNames) {
    const url = new URL("../assets/legacy/sprites/" + name, import.meta.url);
    const image = new Image();
    Promise.all([
      fetch(url.href + ".json").then(r => { if (!r.ok) throw Error(name); return r.json(); }),
      new Promise((resolve, reject) => { image.onload = resolve; image.onerror = reject; image.src = url.href + ".png"; })
    ]).then(([meta]) => {
      if (meta.width !== 32 || meta.height !== 32) return;
      const states = meta.states.filter(s => s.tiles?.length);
      if (states.length) assets.set(name, {image, states});
    }).catch(() => {});
  }
}
export function drawLegacyTerrain(ctx, name, x, y, size, tx, ty, now) {
  const asset = assets.get(name);
  if (!asset) return false;
  const state = asset.states[((tx * 31 + ty * 17) >>> 0) % asset.states.length];
  const frame = Math.floor(now / Math.max(100, (state.delay_ticks || 1) * 100)) % state.frames;
  const tile = state.tiles.find(t => t.frame === frame) || state.tiles[0];
  if (!tile || !Number.isFinite(tile.x) || !Number.isFinite(tile.y) || tile.x < 0 || tile.y < 0 || tile.x + 32 > asset.image.width || tile.y + 32 > asset.image.height) return false;
  ctx.drawImage(asset.image, tile.x, tile.y, 32, 32, x, y, size, size);
  return true;
}
