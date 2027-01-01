// GET /api/slice?name=hero|<repo>|website|linkedin|instagram|coffee&theme=random&mode=dark|light   one fixed picture of a full-page theme
import { existsSync, readFileSync } from 'node:fs';
import { heroes, isRandom, modeOf, secondsLeft, themeName, themes } from '../themes/index.mjs';

const profile = JSON.parse(readFileSync(new URL('../data/profile.json', import.meta.url), 'utf8'));

// The name comes from the request, so only these reach the file system.
const names = ['hero', 'dcd', 'gowinbridge', 'realtime-fraud-engine', 'Project-Epoch-Zero', 'LyricFlow', 'rag-invoice-processor', 'website', 'linkedin', 'instagram', 'coffee'];

export default function handler(req, res) {
  const name = new URL(req.url, 'http://x').searchParams.get('name');
  if (!names.includes(name)) { res.statusCode = 404; return res.end('unknown picture'); }
  const chosen = themeName(req.url), theme = Object.hasOwn(heroes, chosen) ? chosen : 'market';
  const file = name === 'hero' ? heroes[theme] : name;
  res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
  res.setHeader('Cache-Control', `public, max-age=0, s-maxage=${isRandom(req.url) ? secondsLeft() : 3600}`);
  if (file === null) return res.end(themes[theme].header(profile));
  const base = new URL(`../assets/${theme}/${file}`, import.meta.url);
  const variant = new URL(`${base}-${modeOf(req.url)}.svg`);
  res.end(readFileSync(existsSync(variant) ? variant : new URL(`${base}.svg`)));
}
