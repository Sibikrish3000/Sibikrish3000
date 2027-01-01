# Previews

Each page shows the whole profile in one theme, with live cards.

| Theme | Preview |
| :-- | :-- |
| Orbit | [orbit.md](./orbit.md) |
| Kolam | [kolam.md](./kolam.md) |
| Manga | [manga.md](./manga.md) |
| Titan | [titan.md](./titan.md) |
| Cinema | [cinema.md](./cinema.md) |
| Train | [train.md](./train.md) |
| Mission | [mission.md](./mission.md) |
| Dive | [dive.md](./dive.md) |
| Block | [block.md](./block.md) |
| Gambit | [gambit.md](./gambit.md) |
| Marble | [marble.md](./marble.md) |
| Silk | [silk.md](./silk.md) |
| Tall | [tall.md](./tall.md) |
| Lantern | [lantern.md](./lantern.md) |
| Skypost | [skypost.md](./skypost.md) |
| Voyage | [voyage.md](./voyage.md) |
| Blocks | [blocks.md](./blocks.md) |
| Spider | [spider.md](./spider.md) |
| Spirits | [spirits.md](./spirits.md) |
| Critters | [critters.md](./critters.md) |
| Graveyard Shift | [graveyard.md](./graveyard.md) |
| Night Market | [market.md](./market.md) |
| Red Moon | [ronin.md](./ronin.md) |
| Rank S | [hunter.md](./hunter.md) |
| Breakwater | [mecha.md](./mecha.md) |
| Arcana | [arcana.md](./arcana.md) |
| Woodblock | [ukiyo.md](./ukiyo.md) |
| Dune Sea | [dunes.md](./dunes.md) |
| Random rotation | [random.md](./random.md) |

To put a theme on the profile, run this from the repo root with its name:

```sh
sed 's#"\.\./assets/#"./assets/#g' preview/cinema.md > README.md
```

A new theme needs `themes/<name>.mjs`, a line in `themes/index.mjs`, its colours in `scripts/langs.mjs`, and `preview/<name>.md`.
