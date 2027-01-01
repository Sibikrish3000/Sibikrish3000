// GET /api/header?theme=orbit|kolam|manga|titan|cinema|train|mission|dive|block|gambit|marble|silk|tall|lantern|skypost|voyage|blocks|spider|spirits|critters|graveyard|market|random   the picture at the top of the profile
import { readFileSync } from 'node:fs';
import { isRandom, pickTheme, secondsLeft } from '../themes/index.mjs';

// Refreshed every night by scripts/profile.mjs; each refresh redeploys the site.
const profile = JSON.parse(readFileSync(new URL('../data/profile.json', import.meta.url), 'utf8'));

export default function handler(req, res) {
  res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
  res.setHeader('Cache-Control', `public, max-age=0, s-maxage=${isRandom(req.url) ? secondsLeft() : 3600}`);
  res.end(pickTheme(req.url).header(profile));
}
