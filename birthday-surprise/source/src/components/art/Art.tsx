/* Every doodle on the site is drawn here, so there are no image files to manage. */
import type { CSSProperties } from "react";

interface A { className?: string; style?: CSSProperties; color?: string }
const base = (className = "", style?: CSSProperties) => ({ className, style, "aria-hidden": true as const, focusable: false as const });

export const HEART_D = "M50 90C20 70 4 52 4 31 4 16 15 6 29 6c9 0 17 5 21 13C54 11 62 6 71 6c14 0 25 10 25 25 0 21-16 39-46 59z";

export const Heart = ({ className, style, color = "#ff86ad" }: A) => (
  <svg viewBox="0 0 100 96" {...base(className, style)}>
    <path d={HEART_D} fill={color} />
    <path d="M18 33c0-9 6-15 13-15" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity=".75" />
  </svg>
);

export const Sparkle = ({ className, style, color = "#ffd45e" }: A) => (
  <svg viewBox="0 0 40 40" {...base(className, style)}>
    <path d="M20 0c2 12 8 18 20 20-12 2-18 8-20 20C18 28 12 22 0 20 12 18 18 12 20 0z" fill={color} />
  </svg>
);

export const Cloud = ({ className, style, color = "#fff" }: A) => (
  <svg viewBox="0 0 160 80" {...base(className, style)}>
    <path d="M34 74C15 74 4 64 4 50c0-13 11-22 24-21C32 15 45 7 59 9c9 1 16 6 20 13 5-6 13-9 21-8 16 2 27 14 27 29 17-1 29 6 29 17 0 9-9 14-22 14z" fill={color} />
  </svg>
);

export const Flower = ({ className, style, color = "#ffb4cd" }: A) => (
  <svg viewBox="0 0 60 60" {...base(className, style)}>
    {[0, 72, 144, 216, 288].map((r) => (
      <ellipse key={r} cx="30" cy="15" rx="11" ry="15" fill={color} stroke="#fff" strokeWidth="2" transform={`rotate(${r} 30 30)`} />
    ))}
    <circle cx="30" cy="30" r="9" fill="#ffe27a" />
    <circle cx="27" cy="28" r="1.5" fill="#6a3a55" /><circle cx="33" cy="28" r="1.5" fill="#6a3a55" />
    <path d="M26.5 32.5q3.5 3 7 0" stroke="#6a3a55" strokeWidth="1.5" fill="none" strokeLinecap="round" />
  </svg>
);

export const Butterfly = ({ className, style, color = "#c9b2ff" }: A) => (
  <svg viewBox="0 0 60 50" {...base(className, style)}>
    <g className="wing wing-l">
      <path d="M29 24C22 4 4 0 3 12c-1 9 10 15 26 12z" fill={color} />
      <path d="M29 26C16 26 7 33 11 41c5 8 16-1 18-15z" fill="#ffc4da" />
      <circle cx="13" cy="13" r="4" fill="#fff" opacity=".8" />
    </g>
    <g className="wing wing-r">
      <path d="M31 24C38 4 56 0 57 12c1 9-10 15-26 12z" fill={color} />
      <path d="M31 26c13 0 22 7 18 15-5 8-16-1-18-15z" fill="#ffc4da" />
      <circle cx="47" cy="13" r="4" fill="#fff" opacity=".8" />
    </g>
    <rect x="28" y="14" width="4" height="28" rx="2" fill="#6a3a55" />
    <path d="M29 16q-3-9-8-10M31 16q3-9 8-10" stroke="#6a3a55" strokeWidth="1.5" fill="none" strokeLinecap="round" />
  </svg>
);

export const Bow = ({ className, style, color = "#ff8fb5" }: A) => (
  <svg viewBox="0 0 80 56" {...base(className, style)}>
    <path d="M36 24C22 4 4 4 5 20s2 28 31 7zM44 24C58 4 76 4 75 20s-2 28-31 7z" fill={color} stroke="#fff" strokeWidth="2.5" />
    <path d="M35 30 24 52l9-3 4 6 6-23zM45 30l11 22-9-3-4 6-6-23z" fill={color} stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
    <rect x="31" y="17" width="18" height="18" rx="8" fill={color} stroke="#fff" strokeWidth="2.5" />
  </svg>
);

export const Cupcake = ({ className, style, color = "#ff9fc0" }: A) => (
  <svg viewBox="0 0 70 76" {...base(className, style)}>
    <path d="M13 42h44l-6 30H19z" fill="#ffd9a8" />
    <path d="M23 44l3 27M35 44v27M47 44l-3 27" stroke="#f2b878" strokeWidth="3" />
    <path d="M9 44c-7-9 2-18 10-16-2-10 9-17 17-12 9-6 20 2 16 12 10-2 17 8 9 16z" fill={color} stroke="#fff" strokeWidth="2.5" />
    <circle cx="36" cy="11" r="7" fill="#e8467b" /><circle cx="33.5" cy="9" r="2" fill="#fff" />
    <path d="M20 33l4 2M45 29l4-3M33 37h5" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

export const MusicNote = ({ className, style, color = "#a98bf0" }: A) => (
  <svg viewBox="0 0 30 40" {...base(className, style)}>
    <path d="M11 6 28 2v25h-3V10l-11 3v20h-3z" fill={color} />
    <ellipse cx="8" cy="33" rx="7" ry="5.5" fill={color} /><ellipse cx="22" cy="28" rx="6" ry="5" fill={color} />
  </svg>
);

export const GiftBox = ({ className, style }: A) => (
  <svg viewBox="0 0 80 80" {...base(className, style)}>
    <rect x="12" y="34" width="56" height="40" rx="5" fill="#d4c2ff" />
    <rect x="7" y="24" width="66" height="16" rx="5" fill="#bda4fa" />
    <rect x="33" y="24" width="14" height="50" fill="#ffe27a" />
    <path d="M40 24C28 4 12 10 20 20q6 5 20 4zm0 0c12-20 28-14 20-4q-6 5-20 4z" fill="#ffd45e" stroke="#fff" strokeWidth="2" />
  </svg>
);

/** The little bear who keeps her company. */
export function Teddy({ className, style, hat = false, wave = false }: A & { hat?: boolean; wave?: boolean }) {
  const fur = "#e8b690", dark = "#d59c74", soft = "#fbe3cd", ink = "#4f2b41";
  return (
    <svg viewBox="0 0 160 190" {...base(`teddy ${className ?? ""}`, style)}>
      <ellipse cx="80" cy="182" rx="52" ry="7" fill="#8a5a80" opacity=".16" />
      <ellipse cx="48" cy="165" rx="23" ry="18" fill={dark} /><ellipse cx="112" cy="165" rx="23" ry="18" fill={dark} />
      <ellipse cx="46" cy="167" rx="12" ry="10" fill={soft} /><ellipse cx="114" cy="167" rx="12" ry="10" fill={soft} />
      <ellipse cx="80" cy="134" rx="44" ry="42" fill={fur} />
      <ellipse cx="80" cy="142" rx="27" ry="27" fill={soft} />
      <ellipse cx="40" cy="132" rx="13" ry="25" fill={dark} transform="rotate(30 40 132)" />
      <g className={wave ? "teddy-wave" : ""}>
        <ellipse cx="123" cy={wave ? 106 : 132} rx="13" ry="25" fill={dark} transform={wave ? "rotate(38 123 106)" : "rotate(-30 120 132)"} />
      </g>
      <circle cx="40" cy="42" r="20" fill={fur} /><circle cx="120" cy="42" r="20" fill={fur} />
      <circle cx="40" cy="42" r="10" fill="#ffc2d4" /><circle cx="120" cy="42" r="10" fill="#ffc2d4" />
      <ellipse cx="80" cy="72" rx="50" ry="44" fill={fur} />
      <ellipse cx="80" cy="88" rx="23" ry="18" fill={soft} />
      <g className="teddy-eyes"><circle cx="60" cy="68" r="6" fill={ink} /><circle cx="100" cy="68" r="6" fill={ink} /><circle cx="62" cy="66" r="2" fill="#fff" /><circle cx="102" cy="66" r="2" fill="#fff" /></g>
      <ellipse cx="46" cy="84" rx="9" ry="6" fill="#ff93b1" opacity=".65" /><ellipse cx="114" cy="84" rx="9" ry="6" fill="#ff93b1" opacity=".65" />
      <path d="M72 80q8-6 16 0-2 8-8 8t-8-8z" fill={ink} />
      <path d="M80 88v5m-8 1q4 6 8-1 4 7 8 1" stroke={ink} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M77 118C62 104 48 107 50 118s8 17 27 4zm6 0c15-14 29-11 27 0s-8 17-27 4z" fill="#ff7fa9" stroke="#fff" strokeWidth="2" />
      <circle cx="80" cy="120" r="7" fill="#ff7fa9" stroke="#fff" strokeWidth="2" />
      {hat && (
        <g transform="rotate(14 98 24)">
          <path d="M76 34 98-4l22 38q-22 9-44 0z" fill="#c9b2ff" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
          <path d="M85 19q13 6 26 0M92 7q6 3 12 0" stroke="#ffe27a" strokeWidth="4" fill="none" />
          <circle cx="98" cy="-3" r="7" fill="#ff8fb5" />
        </g>
      )}
    </svg>
  );
}
