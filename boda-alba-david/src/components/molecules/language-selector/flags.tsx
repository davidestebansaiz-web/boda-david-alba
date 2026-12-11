import type { JSX } from "react";
import type { LanguageCode } from "../../../i18n/languages";

const svgProps = { "aria-hidden": true, focusable: false, viewBox: "0 0 24 16" } as const;

// Bandera de la Segunda República: tres franjas iguales (roja, amarilla y morada).
function Spain() {
  return (
    <svg {...svgProps}>
      <rect width="24" height="16" fill="#aa151b" />
      <rect y="5.333" width="24" height="5.334" fill="#f1bf00" />
      <rect y="10.667" width="24" height="5.333" fill="#6b2d8c" />
    </svg>
  );
}

function UnitedKingdom() {
  return (
    <svg {...svgProps}>
      <rect width="24" height="16" fill="#012169" />
      <path d="M0 0 24 16M24 0 0 16" stroke="#fff" strokeWidth="3.2" />
      <path d="M0 0 24 16M24 0 0 16" stroke="#c8102e" strokeWidth="1.2" />
      <path d="M12 0v16M0 8h24" stroke="#fff" strokeWidth="5.4" />
      <path d="M12 0v16M0 8h24" stroke="#c8102e" strokeWidth="3.2" />
    </svg>
  );
}

function Turkey() {
  return (
    <svg {...svgProps}>
      <rect width="24" height="16" fill="#e30a17" />
      <circle cx="8.6" cy="8" r="4" fill="#fff" />
      <circle cx="9.7" cy="8" r="3.2" fill="#e30a17" />
      <path
        d="m13.6 8 2.6-.85-1.6 2.2v-2.7l1.6 2.2z"
        fill="#fff"
        transform="rotate(8 14.5 8)"
      />
    </svg>
  );
}

function Valencia() {
  return (
    <svg {...svgProps}>
      <rect width="24" height="16" fill="#fcdd09" />
      {[1, 3, 5, 7].map((i) => (
        <rect key={i} y={(i * 16) / 9} width="24" height={16 / 9} fill="#da121a" />
      ))}
      <rect width="6" height="16" fill="#0a56a8" />
    </svg>
  );
}

// [dx, dy, rotación, barras partidas por posición]
const TRIGRAMS: ReadonlyArray<readonly [number, number, number, readonly boolean[]]> = [
  [-7.5, -4.5, -34, [false, false, false]],
  [7.5, 4.5, -34, [true, true, true]],
  [7.5, -4.5, 34, [true, false, true]],
  [-7.5, 4.5, 34, [false, true, false]],
];

function Korea() {
  return (
    <svg {...svgProps}>
      <rect width="24" height="16" fill="#fff" />
      <circle cx="12" cy="8" r="3" fill="#cd2e3a" />
      <path d="M9 8a3 3 0 0 0 6 0 1.5 1.5 0 0 0-3 0 1.5 1.5 0 0 1-3 0z" fill="#0047a0" />
      {TRIGRAMS.map(([dx, dy, rot, split], i) => (
        <g key={i} transform={`translate(${12 + dx} ${8 + dy}) rotate(${rot})`}>
          {split.map((isSplit, row) =>
            isSplit ? (
              <g key={row}>
                <rect x="-1.9" y={-1.5 + row * 1.2} width="1.6" height=".6" fill="#000" />
                <rect x=".3" y={-1.5 + row * 1.2} width="1.6" height=".6" fill="#000" />
              </g>
            ) : (
              <rect key={row} x="-1.9" y={-1.5 + row * 1.2} width="3.8" height=".6" fill="#000" />
            ),
          )}
        </g>
      ))}
    </svg>
  );
}

function Sweden() {
  return (
    <svg {...svgProps}>
      <rect width="24" height="16" fill="#006aa7" />
      <rect x="7" width="3.2" height="16" fill="#fecc00" />
      <rect y="6.4" width="24" height="3.2" fill="#fecc00" />
    </svg>
  );
}

function Dwarf() {
  return (
    <svg {...svgProps}>
      <rect width="24" height="16" fill="#5a2d1a" />
      <rect x="1" y="1" width="22" height="14" fill="none" stroke="#d9a441" strokeWidth=".7" />
      <path d="M12 3v10" stroke="#c9ccd1" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M12 3.2c3.2-.3 4.6 1.2 4.9 3-1.6-.8-3.2-.9-4.9-.6zM12 3.2c-3.2-.3-4.6 1.2-4.9 3 1.6-.8 3.2-.9 4.9-.6z" fill="#d9a441" />
      <circle cx="12" cy="13.2" r="1" fill="#d9a441" />
    </svg>
  );
}

function Pirate() {
  return (
    <svg {...svgProps}>
      <rect width="24" height="16" fill="#111" />
      <ellipse cx="12" cy="6.6" rx="3.1" ry="2.9" fill="#f4f1e8" />
      <rect x="10.2" y="8.4" width="3.6" height="2" rx=".6" fill="#f4f1e8" />
      <circle cx="10.6" cy="6.5" r=".85" fill="#111" />
      <circle cx="13.4" cy="6.5" r=".85" fill="#111" />
      <path d="M7 12.2 17 14.6M17 12.2 7 14.6" stroke="#f4f1e8" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

const FLAGS: Record<LanguageCode, () => JSX.Element> = {
  es: Spain,
  en: UnitedKingdom,
  tr: Turkey,
  ca: Valencia,
  ko: Korea,
  sv: Sweden,
  dw: Dwarf,
  pi: Pirate,
};

export function Flag({ code }: { code: LanguageCode }) {
  const Component = FLAGS[code];
  return <Component />;
}
