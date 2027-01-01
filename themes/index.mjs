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

export const themes = { orbit, kolam, manga, titan, cinema, train, mission, dive, block, gambit, marble, silk, tall, lantern, skypost, voyage, blocks, spider, spirits, critters, graveyard, market };

// Unknown or missing names draw the orbit, so a typo never breaks the profile.
export const pickTheme = (url) => {
  const name = new URL(url, 'http://x').searchParams.get('theme')?.toLowerCase();
  return Object.hasOwn(themes, name ?? '') ? themes[name] : orbit;
};
