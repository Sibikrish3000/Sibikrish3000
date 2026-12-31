// Kolam lines as mirror curves: a line runs diagonally between dots and turns at the edges.
// Coordinates are half-cells, so dot (i, j) sits at (2i+1, 2j+1) and the line crosses
// cell edges where x + y is odd. On an open grid the number of loops is gcd(cols, rows).
// mirrors: Map of "x,y" to 'V' (turns left/right) or 'H' (turns up/down).
export function loops(cols, rows, mirrors = new Map()) {
  const W = 2 * cols, H = 2 * rows, seen = new Set(), all = [];
  const step = ([x, y, dx, dy]) => {
    x += dx; y += dy;
    const m = mirrors.get(`${x},${y}`);
    if (x === 0 || x === W || m === 'V') dx = -dx;
    else if (y === 0 || y === H || m === 'H') dy = -dy;
    return [x, y, dx, dy];
  };
  // A loop walked backwards covers the same strokes, so mark strokes by their midpoint.
  const stroke = ([x, y, dx, dy]) => `${x + dx / 2},${y + dy / 2}`;
  for (let y = 0; y <= H; y++) for (let x = (y + 1) % 2; x <= W; x += 2) for (const dx of [1, -1]) for (const dy of [1, -1]) {
    let s = [x, y, dx, dy];
    if (x + dx < 0 || x + dx > W || y + dy < 0 || y + dy > H || seen.has(stroke(s))) continue;
    const points = [];
    do { seen.add(stroke(s)); points.push(s); s = step(s); } while (!seen.has(stroke(s)));
    all.push(points);
  }
  return all;
}

// Straight where the line crosses, rounded where it turns.
export function path(points, size, ox = 0, oy = 0) {
  const at = (x, y) => `${+(ox + (x * size) / 2).toFixed(1)} ${+(oy + (y * size) / 2).toFixed(1)}`;
  const mid = ([x, y, dx, dy]) => at(x + dx / 2, y + dy / 2);
  let d = `M${mid(points.at(-1))}`;
  points.forEach((p, i) => {
    const before = points.at(i - 1);
    d += before[2] === p[2] && before[3] === p[3] ? `L${mid(p)}` : `Q${at(p[0], p[1])} ${mid(p)}`;
  });
  return d + 'z';
}

// A square kolam with quarter-turn symmetry, drawn from a name: same name, same kolam.
export function fromName(name, n = 5) {
  let seed = [...name].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
  const random = () => { seed = (seed + 0x6d2b79f5) >>> 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t ^= t + Math.imul(t ^ (t >>> 7), 61 | t); return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32; };
  let best;
  for (let tries = 0; tries < 3000; tries++) {
    const mirrors = new Map();
    for (let y = 1; y < 2 * n; y++) for (let x = 1 + (y % 2); x < 2 * n; x += 2) {
      if (mirrors.has(`${x},${y}`)) continue;
      let type = random() < 0.4 ? (random() < 0.5 ? 'V' : 'H') : '-';
      for (let q = 0, a = x, b = y; q < 4; q++) {
        mirrors.set(`${a},${b}`, type);
        [a, b] = [2 * n - b, a];
        type = type === 'V' ? 'H' : type === 'H' ? 'V' : type;
      }
    }
    const found = loops(n, n, mirrors);
    if (!best || found.length < best.length) best = found;
    if (best.length === 1) break;
  }
  return best;
}
