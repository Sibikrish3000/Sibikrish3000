import * as orbit from './orbit.mjs';
import * as kolam from './kolam.mjs';
import * as manga from './manga.mjs';
import * as titan from './titan.mjs';
import * as cinema from './cinema.mjs';
import * as train from './train.mjs';
import * as mission from './mission.mjs';
import * as dive from './dive.mjs';
import * as block from './block.mjs';
import * as gambit from './gambit.mjs';
import * as marble from './marble.mjs';
import * as silk from './silk.mjs';
import * as tall from './tall.mjs';
import * as lantern from './lantern.mjs';
import * as skypost from './skypost.mjs';
import * as voyage from './voyage.mjs';
import * as blocks from './blocks.mjs';
import * as spider from './spider.mjs';
import * as spirits from './spirits.mjs';
import * as critters from './critters.mjs';
import * as graveyard from './graveyard.mjs';
import * as market from './market.mjs';
import * as ronin from './ronin.mjs';
import * as hunter from './hunter.mjs';
import * as mecha from './mecha.mjs';
import * as arcana from './arcana.mjs';
import * as ukiyo from './ukiyo.mjs';
import * as dunes from './dunes.mjs';

export const themes = { orbit, kolam, manga, titan, cinema, train, mission, dive, block, gambit, marble, silk, tall, lantern, skypost, voyage, blocks, spider, spirits, critters, graveyard, market, ronin, hunter, mecha, arcana, ukiyo, dunes };

// theme=random moves on every five minutes. The page is many pictures, each requested on its own, so the clock picks:
// every request in the same slot gets the same theme. The README asks for mode=dark or mode=light with <picture>.
// Only full-page themes take part. The value is each theme's top picture; null means
// the theme's header is its top picture, so the contributions slot further down stays empty.
export const pools = {
  dark: ['dive', 'block', 'silk', 'lantern', 'graveyard', 'market', 'skypost', 'orbit', 'kolam', 'cinema', 'train', 'hunter', 'mecha', 'arcana', 'dunes'],
  light: ['dive', 'gambit', 'marble', 'tall', 'critters', 'manga', 'mission', 'titan', 'ronin', 'ukiyo'],
};
export const heroes = { dive: 'surface', block: 'roof', silk: 'loom', lantern: 'warden', graveyard: 'start', market: 'entrance', gambit: 'sovereign', marble: 'globe', tall: 'head', skypost: 'title', critters: 'cover', orbit: null, kolam: null, manga: null, cinema: null, train: null, mission: null, titan: null, ronin: 'cover', hunter: 'cover', mecha: 'cover', arcana: 'cover', ukiyo: 'cover', dunes: 'cover' };
export const slot = 300_000;

const query = (url) => new URL(url, 'http://x').searchParams;
export const isRandom = (url) => query(url).get('theme')?.toLowerCase() === 'random';
export const modeOf = (url) => query(url).get('mode') === 'dark' ? 'dark' : 'light';
export const themeName = (url, now = Date.now()) => {
  const name = query(url).get('theme')?.toLowerCase() ?? '';
  if (name === 'random') { const pool = pools[modeOf(url)]; return pool[Math.floor(now / slot) % pool.length]; }
  // Unknown or missing names draw the orbit, so a typo never breaks the profile.
  return Object.hasOwn(themes, name) ? name : 'orbit';
};
export const pickTheme = (url, now) => themes[themeName(url, now)];
// A random picture must not outlive its slot in the CDN.
export const secondsLeft = (now = Date.now()) => Math.max(1, Math.floor((slot - (now % slot)) / 1000));
