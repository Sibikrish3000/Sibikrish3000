// GET /api/header?theme=orbit|kolam|manga|titan|cinema|train|mission|dive|block|gambit|marble|silk|tall|lantern|skypost|voyage|blocks|spider|spirits|critters|graveyard|market|ronin|hunter|mecha|arcana|ukiyo|dunes|random   the picture at the top of the profile
import { readFileSync } from 'node:fs';
import { heroes, isRandom, pickTheme, secondsLeft, themeName } from '../themes/index.mjs';

// Refreshed every night by scripts/profile.mjs; each refresh redeploys the site.
const profile = JSON.parse(readFileSync(new URL('../data/profile.json', import.meta.url), 'utf8'));

export default function handler(req, res) {
  res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
  res.setHeader('Cache-Control', `public, max-age=0, s-maxage=${isRandom(req.url) ? secondsLeft() : 3600}`);
  // In the rotation, a theme whose header is already the top picture leaves this slot empty.
  if (isRandom(req.url) && heroes[themeName(req.url)] === null) return res.end('<svg xmlns="http://www.w3.org/2000/svg" width="960" height="1" viewBox="0 0 960 1"/>');
  res.end(pickTheme(req.url).header(profile));
}
