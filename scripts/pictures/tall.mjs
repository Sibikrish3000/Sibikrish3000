// Draws the head, one helper for each project, and the washing line. Run after changing a project: node scripts/pictures/tall.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { f } from '../../lib/svg.mjs';
import { c, cloud, legs, mane, neck, open, patches } from '../../themes/tall.mjs';

const dir = new URL('../../assets/tall/', import.meta.url);
mkdirSync(dir, { recursive: true });
const save = (name, svg) => writeFileSync(new URL(`${name}.svg`, dir), svg.trim() + '\n');
const eyes = (x, y, gap, r = 4) => `<g class="blink" style="transform-origin:0 ${y}px" fill="${c.ink}"><circle cx="${x - gap / 2}" cy="${y}" r="${r}"/><circle cx="${x + gap / 2}" cy="${y}" r="${r}"/></g>`;

function head() {
  const H = 760, curve = (p) => (v) => [0, 1].map((k) => (1 - v) ** 3 * p[0][k] + 3 * (1 - v) ** 2 * v * p[1][k] + 3 * (1 - v) * v * v * p[2][k] + v ** 3 * p[3][k]);
  const left = curve([[596, 330], [560, 470], [424, 540], [424, 760]]), right = curve([[722, 372], [690, 540], [536, 580], [536, 760]]);
  const at = (u, v) => { const [a, b] = left(v), [p, q] = right(v); return [a + (p - a) * u, b + (q - b) * u]; };
  return `${open(H, 0, 'Sibi Krishnamoorthy, applied AI and backend engineer. I build AI systems and the backends that keep them fast.', `.chew{animation:chew 1.100s ease-in-out infinite alternate}
@keyframes chew{from{transform:none}to{transform:translate(5px,9px)}}
.ear{animation:ear 4s ease-in-out infinite}
@keyframes ear{0%,80%,100%{transform:none}88%{transform:rotate(-16deg)}}
.drift{animation:drift 20s ease-in-out infinite alternate}
@keyframes drift{from{transform:translateX(-30px)}to{transform:translateX(40px)}}`)}
<circle cx="862" cy="84" r="52" fill="#ffd45e"/><g class="drift">${cloud(810, 156, 0.9)}${cloud(130, 690, 1.1)}${cloud(850, 620, 1.2)}</g>
${mane('M424 770V760C424 540 560 470 596 330')}<path d="M596 330C560 470 424 540 424 760H536C536 580 690 540 722 372z" fill="${c.coat}"/><path d="M722 372C690 540 536 580 536 760H514C514 570 664 530 694 370z" fill="${c.shade}"/>${patches(at, 2, 7, 5)}
<g transform="translate(666 322)"><g class="ear" style="transform-origin:-70px -20px"><path d="M-62-22C-100-74-146-70-160-50-146-14-104-2-62-4z" fill="${c.coat}"/><path d="M-76-20C-102-50-128-54-142-46-130-26-104-14-76-14z" fill="#f6c9a0"/></g>
<path d="M-26-54L-36-108M26-58L32-112" stroke="${c.coat}" stroke-width="19" stroke-linecap="round"/><circle cx="-37" cy="-114" r="16" fill="${c.ink}"/><circle cx="33" cy="-118" r="16" fill="${c.ink}"/>
<g class="chew"><path d="M58 62Q120 116 176 88 190 66 168 54z" fill="#e3a66b"/></g><g transform="translate(182 62)"><path d="M-10 8Q40-4 70 26" fill="none" stroke="${c.leaf}" stroke-width="7" stroke-linecap="round"/>${[[16, -4, -30], [38, 2, 10], [60, 18, 30], [30, 24, 120]].map(([x, y, a]) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M0 0Q14-18 38-8 24 14 0 0z" fill="${c.leaf}"/>`).join('')}</g>
<path d="M-84 6C-84-50-34-76 16-70 66-64 92-34 122-10 168-14 206 14 202 44 198 74 156 82 112 76 60 84 0 92-40 74-72 60-84 36-84 6z" fill="${c.coat}"/><path d="M122-10C168-14 206 14 202 44 198 74 156 82 112 76 92 50 98 10 122-10z" fill="#fbd9a6"/><path d="M118 62Q156 66 190 50" fill="none" stroke="${c.ink}" stroke-width="5" stroke-linecap="round"/><path d="M170 12q8-6 14 2M150 8q7-6 12 1" fill="none" stroke="${c.ink}" stroke-width="5" stroke-linecap="round"/>
<g fill="${c.patch}"><path d="M-58 20l24-14 18 18-14 24-26-6zM-10 48l26-8 14 18-24 16-20-8z"/></g><g class="blink" style="transform-origin:0 -18px"><ellipse cx="38" cy="-18" rx="19" ry="22" fill="#fff"/><circle cx="43" cy="-15" r="12" fill="${c.ink}"/><circle cx="47" cy="-20" r="4" fill="#fff"/></g><path d="M16-30Q34-52 60-34M20-38l-12-9M32-46l-6-13M46-46l4-13" fill="none" stroke="${c.ink}" stroke-width="5" stroke-linecap="round"/><circle cx="84" cy="36" r="13" fill="${c.red}" opacity=".35"/></g>
<g fill="${c.ink}"><text class="show" x="34" y="118" font-size="112">Sibi</text><text class="show" x="36" y="194" font-size="66">Krishnamoorthy</text><text x="38" y="252" font-size="36" fill="#9c3a1b">Applied AI and backend</text><text x="38" y="290" font-size="36" fill="#9c3a1b">engineer</text><text x="38" y="348" font-size="31">I build AI systems and the</text><text x="38" y="384" font-size="31">backends that keep them fast.</text><text x="38" y="446" font-size="29" fill="#1d6b74">It is a long way down.</text></g></svg>`;
}

// Every helper stands on y = 0, on a plank strapped to the neck, and is about 330 wide.
const bun = (y, flip) => `<path transform="translate(24 ${y}) scale(1 ${flip})" d="M-92 0V-12Q-88-52 0-52T92-12V0z" fill="#dc8f45"/>`;
const sandwich = `<path d="M-68 0V-22H116V0z" fill="#dc8f45"/><path d="M-76-22q10 14 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0V-38H-76z" fill="${c.leaf}"/><path d="M-66-58H114V-38H-66z" fill="${c.red}"/><path d="M-72-76H120V-58L90-58 78-44 66-58H-72z" fill="#ffd45e"/><g class="slip"><path d="M-64-108H100Q140-108 150-84L160-62Q150-50 132-58L112-76H-64z" fill="${c.teal}"/><path d="M-64-108H-40V-76H-64zM-20-108H-4V-76H-20zM20-108H36V-76H20z" fill="${c.cream}"/></g><path d="M-76-124q10 14 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0V-132H-76z" fill="${c.leaf}"/>${bun(-130, 1)}<g fill="${c.cream}"><ellipse cx="-20" cy="-162" rx="6" ry="4"/><ellipse cx="18" cy="-170" rx="6" ry="4"/><ellipse cx="60" cy="-160" rx="6" ry="4"/></g>
<g transform="translate(-124 0)"><path d="M-24-8Q-62-4-52-42" fill="none" stroke="#f2a3a3" stroke-width="6" stroke-linecap="round"/><path d="M-28 0Q-34-62 0-68 34-62 28 0z" fill="#8f86a8"/><circle cx="-22" cy="-94" r="20" fill="#8f86a8"/><circle cx="24" cy="-94" r="20" fill="#8f86a8"/><circle cx="-22" cy="-94" r="11" fill="#f2a3a3"/><circle cx="24" cy="-94" r="11" fill="#f2a3a3"/><ellipse cy="-72" rx="28" ry="24" fill="#a79fbe"/>${eyes(4, -78, 20)}<circle cx="6" cy="-66" r="5" fill="${c.red}"/><path d="M26-40L46-58" stroke="#8f86a8" stroke-width="10" stroke-linecap="round"/></g>`;
const house = (x, fill, roof, inner) => `<g transform="translate(${x} 0)"><path d="M-7 0V-50H7V0z" fill="${c.wood}"/><rect x="-52" y="-150" width="104" height="104" rx="6" fill="${fill}"/><path d="M-68-144L0-206 68-144z" fill="${roof}"/>${inner}</g>`;
const wire = `${house(-108, c.cream, c.red, `<path d="M-32-130h29v29h-29zM3-130h29v29H3zM-32-95h29v29h-29zM3-95h29v29H3z" fill="${c.teal}"/>`)}${house(108, c.ink, c.teal, `<path d="M-30-122L-6-102-30-82M2-78H30" fill="none" stroke="#8ff0a8" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`)}<path d="M-108-214Q0-170 108-214" fill="none" stroke="${c.ink}" stroke-width="5"/><g class="walk"><g transform="translate(0 -193)"><path d="M-6 0V-10M6 0V-10" stroke="${c.ink}" stroke-width="4"/><ellipse cy="-28" rx="25" ry="21" fill="${c.red}"/><path d="M-22-30L-44-42-24-18z" fill="${c.red}"/><path d="M20-36L38-30 20-24z" fill="#ffd45e"/><circle cx="10" cy="-34" r="4" fill="${c.ink}"/><path d="M28-22h40v27H28z" fill="${c.cream}"/><path d="M28-22l20 14 20-14" fill="none" stroke="${c.ink}" stroke-width="3"/></g></g>`;
const fox = `<path class="beam" d="M-92-106L92-214V-16L-92-86z" fill="#fff3a6" opacity=".75"/><g transform="translate(-122 0)"><path d="M-40 0V-84Q-40-132 0-132T40-84V0z" fill="#8b5a3c"/><path d="M-40-106L-44-148-16-128zM40-106L44-148 16-128z" fill="#8b5a3c"/><path d="M-22 0V-50Q0-72 22-50V0z" fill="#e7c39a"/><circle cx="-17" cy="-98" r="18" fill="${c.cream}"/><circle cx="17" cy="-98" r="18" fill="${c.cream}"/>${eyes(2, -98, 34, 8)}<path d="M-6-88H6L0-74z" fill="#ffd45e"/><path d="M26-104H52V-88H26z" fill="${c.ink}"/></g>
<g transform="translate(92 0)"><path d="M44-6Q98-20 84-96 66-60 36-52z" fill="#ec7a37"/><path d="M84-96Q92-62 74-44 66-72 84-96z" fill="${c.cream}"/><path d="M-44 0Q-50-84 0-94 50-84 44 0z" fill="#ec7a37"/><path d="M-20 0Q-22-58 0-66 22-58 20 0z" fill="${c.cream}"/><path d="M-58-176L-50-226-18-196H18L50-226 58-176Q56-126 0-94-56-126-58-176z" fill="#ec7a37"/><path d="M-56-166Q-30-166 0-136 30-166 56-166 50-124 0-94-50-124-56-166z" fill="${c.cream}"/>${eyes(0, -166, 50, 6)}<path d="M-10-142H10L0-130z" fill="${c.ink}"/><g class="tache"><path d="M0-128Q-20-142-34-124-44-112-54-120-46-98-26-104-8-106 0-118 8-106 26-104 46-98 54-120 44-112 34-124 20-142 0-128z" fill="${c.ink}"/></g><path d="M-34 0L-26-30M34 0L26-30" stroke="#b85420" stroke-width="5"/></g>`;
const bee = (fill, cls) => `<g class="${cls}"><path d="M-44-16H-16V12H-44zM16-16H44V12H16z" fill="${c.teal}"/><path d="M-30-16V12M30-16V12M-44-2H-16M16-2H44" stroke="${c.cream}" stroke-width="2.500"/><ellipse rx="21" ry="16" fill="${fill}"/><path d="M-8-15V15M3-16V16" stroke="${c.ink}" stroke-width="6"/><circle cx="13" cy="-4" r="3" fill="${c.ink}"/><path d="M8-14l5-12M14-11l9-9" stroke="${c.ink}" stroke-width="3" stroke-linecap="round"/></g>`;
const orange = `<g transform="translate(20 -218)"><g fill="none" stroke="${c.ink}" stroke-width="4" stroke-dasharray="2 11" stroke-linecap="round"><ellipse rx="142" ry="46" transform="rotate(22)"/><ellipse rx="142" ry="46" transform="rotate(-22)"/></g><circle r="54" fill="#f58a2c"/><path d="M-36 30A48 48 0 0 0 50 12 54 54 0 0 1-36 30z" fill="#d96e18"/><path d="M0-52Q16-82 44-74 32-48 0-52z" fill="${c.leaf}"/><g transform="rotate(22)">${bee('#ffd45e', 'bee')}</g><g transform="rotate(-22)">${bee('#ffd45e', 'bee two')}</g></g>
<g transform="translate(-76 0)"><path d="M-44 0Q-48-82 0-88 48-82 44 0z" fill="#5a4a78"/><path d="M-16 0Q-18-40 2-46 24-40 22 0z" fill="#8d7cae"/><circle cx="-6" cy="-60" r="4" fill="${c.ink}"/><circle cx="6" cy="-38" r="8" fill="#f2a3a3"/><g transform="translate(20 -60) rotate(-46)"><rect x="-10" y="-11" width="76" height="22" rx="4" fill="${c.red}"/><rect x="60" y="-15" width="16" height="30" rx="4" fill="${c.cream}"/></g><path d="M38-34L56-62" stroke="#5a4a78" stroke-width="12" stroke-linecap="round"/></g>`;
const singer = (x, s, fill, belly, i) => `<g transform="translate(${x} 0) scale(${s})"><g class="bob" style="animation-delay:-${i * 0.4}s"><path d="M-10 0V-14M10 0V-14" stroke="${c.ink}" stroke-width="5"/><path d="M-42-12Q-50-96 0-102 50-96 42-12 0 4-42-12z" fill="${fill}"/><path d="M-24-10Q-28-50 0-54 28-50 24-10 0 0-24-10z" fill="${belly}"/><path d="M-6-100Q-16-124-4-132 0-118 6-130 14-116 6-100z" fill="${fill}"/>${eyes(0, -80, 32, 5)}<path d="M-12-70H12L0-58z" fill="#ffd45e"/><path class="jaw" style="transform-origin:0 -62px;animation-delay:-${i * 0.3}s" d="M-9-62H9L0-46z" fill="${c.red}"/><path d="M-42-60Q-62-40-46-26zM42-60Q62-40 46-26z" fill="${fill}"/></g></g>`;
const choir = `<g>${[[-130, -196, 84, c.plum], [-34, -196, 52, c.red], [30, -196, 110, c.teal], [-130, -164, 46, c.red], [-72, -164, 118, c.teal], [58, -164, 82, c.plum]].map(([x, y, w, fill], i) => `<rect class="word" style="animation-delay:${f(i * 0.5)}s" x="${x}" y="${y}" width="${w}" height="18" rx="9" fill="${fill}"/>`).join('')}</g>${singer(-106, 0.84, c.teal, '#a8e0dd', 0)}${singer(0, 1.08, c.red, '#ffc1b0', 1)}${singer(108, 0.9, c.plum, '#d9bfe8', 2)}`;
const tortoise = `<path d="M-156-150l10 9 11-9 11 9 11-9 11 9 10-9V56Q-92 84-120 84H-150V68H-134Q-156 66-156 44z" fill="${c.cream}"/><path d="M-142-122H-106M-142-100H-118M-142-78H-106M-142-56H-114M-142-34H-106M-142-12H-120M-142 32H-106M-142 50H-118" stroke="${c.teal}" stroke-width="6" stroke-linecap="round"/><path d="M-142 10H-106" stroke="${c.red}" stroke-width="8" stroke-linecap="round"/><path d="M-22-10H6V0H-22zM96-12H126V0H96z" fill="#6f9b56"/><path d="M-22-28H14V0H-22zM84-28H120V0H84z" fill="#6f9b56"/><path d="M-28-60Q-62-66-60-118-58-160-20-160 18-158 14-120 8-82 22-52z" fill="#86b568"/><path d="M-36-26C-36-112 10-142 54-142S148-112 148-26z" fill="${c.leaf}"/><path d="M26-120H80L96-82 54-58 12-82zM-20-46L6-76 44-48 38-28H-28zM132-46L104-76 66-48 72-28H142z" fill="#57b07a"/><path d="M-42-34H152V-20H-42z" fill="#247549"/><g fill="#fff" stroke="${c.ink}" stroke-width="5"><circle cx="-44" cy="-126" r="15"/><circle cx="-8" cy="-126" r="15"/></g><path d="M-29-126H-23" stroke="${c.ink}" stroke-width="5"/><g class="read" fill="${c.ink}"><circle cx="-46" cy="-122" r="5"/><circle cx="-10" cy="-122" r="5"/></g><path d="M-44-98Q-30-90-18-98" fill="none" stroke="${c.ink}" stroke-width="4" stroke-linecap="round"/><path d="M-6-52L-92-44" stroke="#6f9b56" stroke-width="16" stroke-linecap="round"/>`;

const helpers = [
  ['dcd', 'dcd', 'Go, BuildKit', ['Tells you why a Docker', 'layer missed the build', 'cache, down to the file', 'that changed.'], sandwich, 'A mouse finds a striped sock in a tall sandwich'],
  ['gowinbridge', 'gowinbridge', 'Go', ['Runs Windows binaries', 'from WSL, with path', 'translation and', 'interactive terminals.'], wire, 'A bird carries a letter along the wire between two birdhouses'],
  ['realtime-fraud-engine', 'PayShield', 'FastAPI, Redis, XGBoost', ['Scores transactions for', 'fraud in about 30 ms', 'at p95.'], fox, 'An owl shines a torch on a fox in a false moustache'],
  ['Project-Epoch-Zero', 'Epoch Zero', 'PyTorch, SGP4, Three.js', ['Predicts satellite', 'conjunctions with a', 'physics-informed', 'neural network.'], orange, 'A mole with a telescope watches two bees circle an orange'],
  ['LyricFlow', 'LyricFlow', 'Python, FastAPI, Textual', ['Fetches, romanizes and', 'embeds lyrics, and', 'transcribes them with', 'Whisper.'], choir, 'Three birds sing and their words light up'],
  ['rag-invoice-processor', 'Invoice RAG', 'FastAPI, vector search', ['Checks invoices against', 'reimbursement policy', 'and answers questions', 'about them.'], tortoise, 'A tortoise in glasses reads a very long receipt'],
];
helpers.forEach(([repo, name, tools, words, art, seen], i) => {
  const H = 440, right = i % 2 === 0;
  save(repo, `${open(H, 760 + i * 440, `${name}: ${words.join(' ')} ${seen}.`, `.slip{animation:slip 2.800s ease-in-out infinite alternate}
@keyframes slip{from{transform:translateX(-8px)}to{transform:translateX(12px)}}
.walk{animation:walk 7s ease-in-out infinite alternate}
@keyframes walk{from{transform:translate(-62px,-9px)}50%{transform:translateY(0)}to{transform:translate(44px,-6px)}}
.beam{animation:beam 4s steps(1) infinite}
@keyframes beam{0%,86%,92%,100%{opacity:.75}88%,94%{opacity:.2}}
.tache{transform-origin:0 -118px;animation:tache 3s ease-in-out infinite alternate}
@keyframes tache{0%,50%{transform:rotate(-3deg)}100%{transform:translateY(5px) rotate(13deg)}}
.bee{offset-path:path('M-142 0A142 46 0 0 1 142 0A142 46 0 0 1-142 0');offset-rotate:0deg;animation:bee 9s linear infinite}.two{animation-duration:13s}
@keyframes bee{to{offset-distance:100%}}
.bob{animation:bob .9s ease-in-out infinite alternate}
@keyframes bob{from{transform:none}to{transform:translateY(-7px)}}
.jaw{animation:jaw .6s ease-in-out infinite alternate}
@keyframes jaw{from{transform:scaleY(.2)}to{transform:none}}
.word{animation:word 4s ease-in-out infinite both}
@keyframes word{0%,100%{opacity:.25}30%,70%{opacity:1}}
.read{animation:read 2.500s ease-in-out infinite alternate}
@keyframes read{from{transform:translateX(-3px)}to{transform:translateX(5px)}}`)}
${cloud(right ? 220 : 790, 396, 0.9)}${neck(H, 40 + i * 11)}<path d="${right ? 'M536 352H944V370H536z' : 'M16 352H424V370H16z'}" fill="${c.wood}"/><path d="${right ? 'M560 370L536 400M900 370V382' : 'M400 370L424 400M60 370V382'}" stroke="#8d5530" stroke-width="12"/><path d="M416 346H544V376H416z" fill="${c.red}"/><path d="M466 340H494V382H466z" fill="none" stroke="#ffd45e" stroke-width="6"/>
<g transform="translate(${right ? 744 : 216} 352)">${art}</g>
<g transform="translate(${right ? 34 : 566} 0)" fill="${c.ink}"><text class="show" y="92" font-size="${name.length > 10 ? 50 : 58}">${name}</text>${words.map((w, n) => `<text y="${144 + n * 40}" font-size="35">${w}</text>`).join('')}<text y="${150 + words.length * 40}" font-size="29" fill="#9c3a1b">${tools}</text></g></svg>`);
});
save('head', head());

// Four shirts on a line between the legs, one for each way to reach me.
[['Website', c.teal, c.cream], ['LinkedIn', c.cream, c.ink], ['Instagram', c.red, c.cream], ['Coffee', c.plum, c.cream]].forEach(([name, fill, ink], i) => {
  const mine = legs.map((x) => x - i * 240).filter((x) => x > -44 && x < 240);
  save(name.toLowerCase(), `${open(240, 4080, name, `.sway{transform-origin:120px 46px;animation:sway 2.800s ease-in-out infinite alternate;animation-delay:-${f(i * 0.7)}s}
@keyframes sway{from{transform:rotate(-2.500deg)}to{transform:rotate(2.500deg)}}`, '', 240)}
${mine.map((x) => `<path d="M${x} 0H${x + 44}V240H${x}z" fill="${c.coat}"/><path d="M${x + 32} 0H${x + 44}V240H${x + 32}z" fill="${c.shade}"/>`).join('')}<path d="M0 44Q120 56 240 44" fill="none" stroke="${c.ink}" stroke-width="5"/>
<g class="sway"><path d="M74 48Q120 76 166 48L230 84 206 128 186 118V206H54V118L34 128 10 84z" fill="${fill}"/><path d="M74 48Q120 76 166 48" fill="none" stroke="${ink}" stroke-width="5" opacity=".5"/><path d="M74 32H84V62H74zM156 32H166V62H156z" fill="${c.wood}"/><text x="120" y="158" text-anchor="middle" font-size="29" fill="${ink}">${name}</text></g></svg>`);
});
