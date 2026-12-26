/*
  Outline drawings on a 48 by 48 grid. Each one is shown large behind its
  project, bleeding off the right and bottom edges, so the shapes are bold and
  fill the grid.
*/
type Point = readonly [number, number];

const round = (value: number) => Math.round(value * 100) / 100;

// Open circles joined by lines that stop at each circle's edge.
function graph(edges: readonly (readonly [Point, Point])[], radius: number) {
  const nodes = [...new Set(edges.flat())];
  const lines = edges.map(([[x1, y1], [x2, y2]]) => {
    const length = Math.hypot(x2 - x1, y2 - y1);
    const dx = ((x2 - x1) / length) * radius;
    const dy = ((y2 - y1) / length) * radius;
    return `M${round(x1 + dx)} ${round(y1 + dy)}L${round(x2 - dx)} ${round(y2 - dy)}`;
  });
  return `<path d="${lines.join('')}"/>${nodes.map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="${radius}"/>`).join('')}`;
}

const root: Point = [24, 6];
const left: Point = [9, 19];
const right: Point = [39, 19];
const shared: Point = [24, 29];

export const projectGlyphs = {
  // An anatomical heart with an aortic arch and branching coronary vessels.
  gutted: [
    '<g transform="translate(0 1) scale(.86)">',
    '<path d="M11 14C5 17 5 26 10 31C15 36 25 40 33 40C38 40 39 34 38 27C37 21 34 17 30 15"/>',
    '<path d="M11 14L9 6L14 5L16 13M15 17C14 12 16 9 19 7L18 3L21 2L22 6L25 5V1H28V6L31 7L33 3L36 5L34 9Q36 11 36 14"/>',
    '<path d="M21 15C21 10 28 9 30 13M17 22C22 21 22 17 25 15C29 12 35 14 39 11L41 16C36 19 30 17 28 20L25 24"/>',
    '<path d="M11 14C17 11 22 16 20 20M7 25Q12 21 17 22Q23 22 26 25C29 29 28 34 34 38M26 25Q30 22 35 23M29 32L23 30L20 27M23 30L18 31M28 28L32 29L35 32"/>',
    '</g>'
  ].join(''),
  // A call graph: two callers that share a callee.
  canopy: graph(
    [
      [root, left],
      [root, right],
      [left, shared],
      [right, shared],
      [left, [6, 42]],
      [shared, [24, 43]],
      [right, [42, 42]]
    ],
    3
  ),
  // A lightning bolt.
  archevolt: '<path d="M30 2 10 27h13l-5 19 20-25H25z"/>',
  // A shell prompt that turns into a waveform.
  openspeak:
    '<path d="m3 13 11 11L3 35"/><rect x="20" y="18" width="4" height="12" rx="2"/><rect x="27" y="4" width="4" height="40" rx="2"/><rect x="34" y="11" width="4" height="26" rx="2"/><rect x="41" y="19" width="4" height="10" rx="2"/>',
  // A window split into flex panels.
  odgx: '<rect x="3" y="5" width="42" height="39" rx="4"/><path d="M3 14h42"/><rect x="8" y="19" width="10" height="20" rx="2"/><rect x="22" y="19" width="18" height="8" rx="2"/><rect x="22" y="31" width="18" height="8" rx="2"/>',
  // Added over removed.
  difftastic: '<path d="M20 3h8v9h9v8h-9v9h-8v-9h-9v-8h9z"/><rect x="11" y="36" width="26" height="8"/>',
  // A branch leaving the trunk for its own worktree.
  hypr: '<circle cx="11" cy="8" r="4"/><circle cx="11" cy="40" r="4"/><circle cx="35" cy="13" r="4"/><path d="M11 12v24M35 17v3a9 9 0 0 1-9 9H11"/>',
  // Two diagram boxes joined by an arrow.
  d2lang: '<rect x="4" y="4" width="20" height="14" rx="2"/><rect x="26" y="30" width="18" height="14" rx="2"/><path d="M14 18v19h10m-5-5 5 5-5 5"/>',
  // A keycap giving off sound.
  clack: '<rect x="2" y="14" width="28" height="30" rx="4"/><rect x="7" y="18" width="18" height="17" rx="2"/><path d="M34 22a6 6 0 0 1 0 12M39 17a13 13 0 0 1 0 22"/>',
  aircraft: '<rect x="8" y="3" width="32" height="42" rx="15"/><rect x="13" y="8" width="22" height="32" rx="10"/><path d="m13 25 22-6m-17 5 10 5 7-2"/>',
  // A tub of popcorn.
  popcorn: '<path d="m10 21 4 25h20l4-25z"/><path d="m19 21 1.5 25M29 21l-1.5 25"/><path d="M10 21a6 6 0 0 1 5-10 9.5 9.5 0 0 1 18 0 6 6 0 0 1 5 10"/>'
} as const;

export type ProjectGlyphName = keyof typeof projectGlyphs;
