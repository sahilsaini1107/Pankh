const quill = { x1: 24.7, y1: 91.36 };
/** Blade outline, tip position, and gradient colors for the blade and its overlap. */
const blades = [
  {
    d: "M24.7 91.36C1.82 52.82 11.3 12.25 34.09 2C54.26 16.77 55.09 58.42 24.7 91.36Z",
    tip: { x2: 34.09, y2: 2 },
    fill: ["#4a23c6", "#9a70ff"],
    overlap: ["#2a119a", "#4b35e8"],
    deep: "#1d0b7a",
  },
  {
    d: "M24.7 91.36C19.81 49.32 43.58 17.93 67.16 17.82C78.85 38.3 63.55 74.57 24.7 91.36Z",
    tip: { x2: 67.16, y2: 17.82 },
    fill: ["#4659f2", "#86a8ff"],
    overlap: ["#2636d6", "#3c7cf6"],
    deep: "#1c2ab8",
  },
  {
    d: "M24.7 91.36C35.81 54.91 66.72 37.95 86.21 46.67C88.48 67.91 62.8 92.06 24.7 91.36Z",
    tip: { x2: 86.21, y2: 46.67 },
    fill: ["#1d9be6", "#62e0ec"],
    overlap: ["#0f86c4", "#22bcd2"],
  },
  {
    d: "M24.7 91.36C46.06 66.48 76.18 64.02 88.44 77.81C82.86 95.4 54.33 105.4 24.7 91.36Z",
    tip: { x2: 88.44, y2: 77.81 },
    fill: ["#1bbd8a", "#7ff2bb"],
  },
];

/**
 * Four see-through blades open from one quill, like a wing (pankh).
 * Source files: Brand/wing-logo.
 */
export function Mark({ size = 38 }: { size?: number }) {
  const gradient = (id: string, tip: object, [from, to]: string[]) => (
    <linearGradient key={id} id={id} gradientUnits="userSpaceOnUse" {...quill} {...tip}>
      <stop offset="0" stopColor={from} />
      <stop offset="1" stopColor={to} />
    </linearGradient>
  );
  return (
    <svg width={size * 0.8} height={size} viewBox="10 0 80 100" aria-hidden>
      <defs>
        {blades.map((b, i) => gradient("pankh-fill-" + i, b.tip, b.fill))}
        {blades.map(
          (b, i) => b.overlap && gradient("pankh-overlap-" + i, b.tip, b.overlap),
        )}
        {blades.map((b, i) => (
          <clipPath key={i} id={"pankh-blade-" + i}>
            <path d={b.d} />
          </clipPath>
        ))}
      </defs>
      {blades.map((b, i) => (
        <path key={i} d={b.d} fill={`url(#pankh-fill-${i})`} />
      ))}
      {blades.map(
        (b, i) =>
          b.overlap && (
            <path
              key={i}
              d={b.d}
              fill={`url(#pankh-overlap-${i})`}
              clipPath={`url(#pankh-blade-${i + 1})`}
            />
          ),
      )}
      {blades.map(
        (b, i) =>
          b.deep && (
            <path
              key={i}
              d={b.d}
              fill={b.deep}
              clipPath={`url(#pankh-blade-${i + 2})`}
            />
          ),
      )}
    </svg>
  );
}
