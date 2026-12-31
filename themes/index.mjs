import * as orbit from './orbit.mjs';
import * as kolam from './kolam.mjs';
import * as manga from './manga.mjs';
import * as titan from './titan.mjs';

export const themes = { orbit, kolam, manga, titan };

// Unknown or missing names draw the orbit, so a typo never breaks the profile.
export const pickTheme = (url) => {
  const name = new URL(url, 'http://x').searchParams.get('theme')?.toLowerCase();
  return Object.hasOwn(themes, name ?? '') ? themes[name] : orbit;
};
