export interface Tooth {
  x: number;
  y: number;
  angle: number;
  width: number;
  height: number;
  /** Posição a partir da ponta da arcada: 0 é o último molar, 6 é o incisivo central. */
  depth: number;
}

// Largura e altura de cada dente, do fundo até o centro (um lado; o outro é espelhado).
const HALF_SIZES = [
  [56, 62],
  [58, 64],
  [44, 52],
  [42, 52],
  [36, 46],
  [34, 40],
  [38, 42],
];

const CENTER_X = 220;
const CENTER_Y = 40;
const RADIUS_X = 160;
const RADIUS_Y = 270;
const GAP = 4;
const STEPS = 600;

const round = (value: number) => Math.round(value * 10) / 10;

function getPoint(angle: number) {
  return [CENTER_X - RADIUS_X * Math.cos(angle), CENTER_Y + RADIUS_Y * Math.sin(angle)];
}

// Distribui os dentes por comprimento de arco, para o espaço entre eles ser sempre igual.
export function buildDentalArch() {
  const lengths = [0];
  let previous = getPoint(0);

  for (let step = 1; step <= STEPS; step++) {
    const point = getPoint((Math.PI * step) / STEPS);
    lengths.push(lengths[step - 1] + Math.hypot(point[0] - previous[0], point[1] - previous[1]));
    previous = point;
  }

  const sizes = [...HALF_SIZES, ...[...HALF_SIZES].reverse()];
  const totalWidth = sizes.reduce((total, [width]) => total + width, 0);
  const scale = (lengths[STEPS] - GAP * (sizes.length - 1)) / totalWidth;
  let distance = 0;

  const teeth: Tooth[] = sizes.map(([baseWidth, height], index) => {
    const width = baseWidth * scale;
    const middle = distance + width / 2;
    distance += width + GAP;

    const found = lengths.findIndex((length) => length >= middle);
    const angle = (Math.PI * (found < 0 ? STEPS : found)) / STEPS;
    const [x, y] = getPoint(angle);
    const rotation = Math.atan2(RADIUS_Y * Math.cos(angle), RADIUS_X * Math.sin(angle));

    return {
      x: round(x),
      y: round(y),
      angle: round((rotation * 180) / Math.PI),
      width: round(width),
      height,
      depth: Math.min(index, sizes.length - 1 - index),
    };
  });

  const gumPath = Array.from({ length: 41 }, (_, step) => {
    const [x, y] = getPoint((Math.PI * step) / 40);
    return `${step ? "L" : "M"}${round(x)} ${round(y)}`;
  }).join(" ");

  return { teeth, gumPath };
}
