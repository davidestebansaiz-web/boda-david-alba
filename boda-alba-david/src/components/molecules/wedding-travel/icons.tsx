// Ilustraciones del diseño para los títulos de "Cómo llegar" y el pin de los enlaces a Maps.

export function BusIcon() {
  return (
    <svg width="112" height="60" viewBox="0 0 124 66" aria-hidden="true" focusable="false">
      <ellipse cx="62" cy="62" rx="52" ry="3.2" fill="rgba(59,36,21,0.18)" />
      <g stroke="#3B2415" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
        <rect x="4" y="8" width="116" height="46" rx="11" fill="#FFA500" />
        <path d="M4 38 H120 V43 H4 Z" fill="#FBF7EF" stroke="none" />
        <rect x="12" y="16" width="17" height="15" rx="3.5" fill="#D6E8FA" />
        <rect x="33" y="16" width="17" height="15" rx="3.5" fill="#D6E8FA" />
        <rect x="54" y="16" width="17" height="15" rx="3.5" fill="#D6E8FA" />
        <rect x="75" y="16" width="17" height="15" rx="3.5" fill="#D6E8FA" />
        <path d="M96 16 H110 Q114 16 114 20 V31 H96 Z" fill="#D6E8FA" />
        <circle cx="31" cy="54" r="9" fill="#3B2415" />
        <circle cx="31" cy="54" r="3.4" fill="#FBF7EF" stroke="none" />
        <circle cx="93" cy="54" r="9" fill="#3B2415" />
        <circle cx="93" cy="54" r="3.4" fill="#FBF7EF" stroke="none" />
        <rect x="113" y="45" width="6" height="5" rx="2" fill="#FFE08A" strokeWidth="1.2" />
      </g>
    </svg>
  );
}

export function CarIcon() {
  return (
    <svg width="80" height="45" viewBox="0 0 104 58" aria-hidden="true" focusable="false">
      <ellipse cx="52" cy="55" rx="44" ry="3" fill="rgba(59,36,21,0.18)" />
      <g stroke="#3B2415" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
        <path d="M6 40 V32 Q6 28 10 27 L25 24 L35 12 Q37 10 40 10 H68 Q71 10 73 12 L82 24 L94 27 Q98 28 98 32 V40 Q98 44 94 44 H10 Q6 44 6 40 Z" fill="#2563A8" />
        <path d="M31 24 L39 14 H50 V24 Z" fill="#D6E8FA" />
        <path d="M55 14 H68 L76 24 H55 Z" fill="#D6E8FA" />
        <path d="M6 36 H98" stroke="#FFA500" strokeWidth="3" fill="none" />
        <circle cx="27" cy="44" r="8.5" fill="#3B2415" />
        <circle cx="27" cy="44" r="3.2" fill="#FBF7EF" stroke="none" />
        <circle cx="77" cy="44" r="8.5" fill="#3B2415" />
        <circle cx="77" cy="44" r="3.2" fill="#FBF7EF" stroke="none" />
        <rect x="92" y="31" width="6" height="4.5" rx="2" fill="#FFE08A" strokeWidth="1.2" />
      </g>
    </svg>
  );
}

export function HotelIcon() {
  return (
    <svg width="76" height="63" viewBox="0 0 96 80" aria-hidden="true" focusable="false">
      <ellipse cx="48" cy="77" rx="42" ry="3" fill="rgba(59,36,21,0.18)" />
      <g stroke="#3B2415" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
        <rect x="10" y="19" width="76" height="56" fill="#FBE7D8" />
        <rect x="5" y="12" width="86" height="9" rx="2.5" fill="#FFA500" />
        <rect x="38" y="1" width="20" height="12" rx="2.5" fill="#2563A8" />
        <text x="48" y="10.6" textAnchor="middle" fontFamily="Georgia,serif" fontWeight="700" fontSize="10" fill="#FBF7EF" stroke="none">H</text>
        <rect x="17" y="27" width="16" height="11" rx="2" fill="#D6E8FA" />
        <rect x="40" y="27" width="16" height="11" rx="2" fill="#D6E8FA" />
        <rect x="63" y="27" width="16" height="11" rx="2" fill="#D6E8FA" />
        <rect x="17" y="43" width="16" height="11" rx="2" fill="#D6E8FA" />
        <rect x="63" y="43" width="16" height="11" rx="2" fill="#D6E8FA" />
        <rect x="38" y="48" width="20" height="27" rx="2" fill="#BFD9F5" />
        <path d="M34 48 H62 L59 42 H37 Z" fill="#FFA500" />
        <path d="M48 49 V75" strokeWidth="1.4" />
      </g>
    </svg>
  );
}

export function MapPinIcon() {
  return (
    <svg width="18" height="22" viewBox="0 0 18 22" aria-hidden="true" focusable="false">
      <path d="M9 21C4 15 2 12 2 8.5a7 7 0 0 1 14 0C16 12 14 15 9 21z" fill="#E0303F" stroke="#3B2415" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="9" cy="8.5" r="2.6" fill="#FBF7EF" />
    </svg>
  );
}
