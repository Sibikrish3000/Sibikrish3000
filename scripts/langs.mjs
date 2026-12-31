// The nightly job draws the languages card in orbit colours; this repeats it for the other themes.
import { readFileSync, writeFileSync } from 'node:fs';

const at = (theme) => new URL(`../assets/langs/${theme}.svg`, import.meta.url);
const orbit = ['0d3b47', 'ffd98a', 'e8f4ef']; // background, title, text: same as in profile.yml
const themes = {
  kolam: ['1d5a41', 'f4b731', 'fff6ea'],
  manga: ['ffffff', '000000', '000000'],
  titan: ['1f1512', 'ffc94d', 'fbeccb'],
  cinema: ['2b0f45', 'ffc93c', 'fff3d1'],
  train: ['12302f', 'ffb13b', 'ffeccb'],
  mission: ['33493f', 'efb63e', 'f3e9cf'],
};

const card = readFileSync(at('orbit'), 'utf8');
for (const color of orbit) if (!card.includes(`#${color}`)) throw new Error(`#${color} is not in the orbit card, so it cannot be recoloured`);
for (const [theme, colors] of Object.entries(themes)) {
  writeFileSync(at(theme), card.replace(new RegExp(`#(${orbit.join('|')})\\b`, 'g'), (_, color) => `#${colors[orbit.indexOf(color)]}`));
}
