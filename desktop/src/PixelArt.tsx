import { memo } from "react";
import "./pixel-art.css";

const sprite = {
  "aria-hidden": true,
  focusable: false,
  shapeRendering: "crispEdges",
  fill: "var(--pixel-ink)",
} as const;

export const CaptionBot = memo(function CaptionBot() {
  return (
    <span className="caption-companion" aria-hidden="true">
      <img src="/decorations/translator-bot.png" width="144" height="217" draggable={false} alt="" />
      <svg {...sprite} viewBox="0 0 144 217">
        <g className="pixel-blink">
          <path fill="#c2dcf4" d="M45 94h21v31H45zM77 94h21v31H77z"/>
          <path fill="#50475f" d="M48 110h15v5H48zM80 110h15v5H80z"/>
        </g>
        <g fill="#493b60" className="pixel-dots">
          <rect x="58" y="17" width="6" height="6"/>
          <rect x="69" y="17" width="6" height="6"/>
          <rect x="81" y="17" width="6" height="6"/>
        </g>
      </svg>
    </span>
  );
});

export const MemoryTape = memo(function MemoryTape({ recording }: { recording: boolean }) {
  return (
    <span className="history-section__tape" aria-hidden="true">
      <img src="/decorations/memory-tape.png" width="224" height="143" draggable={false} alt="" />
      {recording && (
        <svg {...sprite} viewBox="0 0 224 143">
          <path fill="#ff8291" d="M27 20h8v8h-8z"/>
          {[66, 158].map(x => (
            <g key={x} transform={`translate(${x} 63)`}>
              <path className="pixel-reel" d="M-2-7h4v5h5v4H2v5h-4V2h-5v-4h5z"/>
            </g>
          ))}
        </svg>
      )}
    </span>
  );
});

// Waiting-state stickers never share space with real captions.
export const CaptionSticker = memo(function CaptionSticker({ translated = false }: { translated?: boolean }) {
  return (
    <svg {...sprite} className="pixel-sticker" viewBox="0 0 42 20">
      <path fill="#c9becd" d="M11 17h21v1H11zM34 17h3v1h-3z"/>
      <path fill="#b697b4" className="pixel-glint" d="M5 5h1v2h2v1H6v2H5V8H3V7h2zM36 11h1v1h1v1h-1v1h-1v-1h-1v-1h1z"/>
      {translated ? (
        <>
          <path d="M8 3h13v1h1v9H12v2h-2v-2H7V4h1z"/>
          <path fill="#f0b6c7" d="M8 4h13v8H11v1h-1v-1H8z"/>
          <path d="M13 5h3v1h1v5h-1V9h-3v2h-1V6h1zm0 1v2h3V6zM19 6h13v1h1v8h-3v2h-2v-2H18V7h1z"/>
          <path fill="#fffcf4" d="M19 7h13v7h-3v1h-1v-1h-9z"/>
          <path fill="#605582" d="M25 8h1v1h3v1h-1v1h-1v1h2v1h-3v-1h-1v1h-3v-1h2v-1h-1v-1h-1V9h3zm-1 2v1h3v-1z"/>
        </>
      ) : (
        <>
          <path d="M17 2h7v1h3v2h2v3h2v6h-1v1h-5V9h2V6h-2V5h-2V4h-5v1h-2v1h-2v3h2v6h-5v-1h-1V8h2V5h2V3h3z"/>
          <path fill="#8acadc" d="M11 10h4v4h-4zM26 10h4v4h-4z"/>
          <path fill="#fffcf4" d="M11 10h1v3h-1zM26 10h1v3h-1z"/>
          <path fill="#91678e" d="M20 7h1v8h-1zM18 10h1v3h-1zM22 9h1v5h-1z"/>
        </>
      )}
    </svg>
  );
});

export function ArchiveArt() {
  return (
    <svg {...sprite} className="pixel-archive" viewBox="0 0 76 36">
      <path fill="#e4dce5" d="M12 31h53v1H12zM8 31h2v1H8zM25 33h26v1H25z"/>
      <path fill="#a38cb7" className="pixel-glint" d="M11 12h1v2h2v1h-2v2h-1v-2H9v-1h2zM60 7h2v2h2v2h-2v2h-2v-2h-2V9h2z"/>
      <path fill="#cf8ea6" className="pixel-glint pixel-glint--late" d="M19 7h1v1h1v1h-1v1h-1V9h-1V8h1zM66 20h1v2h2v1h-2v2h-1v-2h-2v-1h2z"/>
      <path d="M21 11h32v3h2v13h-2v3H21v-2h-2V14h2z"/>
      <path fill="#9486b1" d="M22 13h30v14H22z"/>
      <g className="pixel-letter">
        <path d="M26 5h7V3h9v2h6v18H26z"/>
        <path fill="#fffcf4" d="M27 6h20v16H27z"/>
        <path fill="#e8b5c7" d="M34 4h7v3h-7z"/>
        <path fill="#77658c" d="M30 10h14v1H30zM30 13h9v1h-9zM30 16h12v1H30z"/>
      </g>
      <path d="M18 17h39v3h-1v7h-2v3h-2v1H22v-1h-2v-3h-1v-7h-1z"/>
      <path fill="#a0c4d6" d="M20 19h35v6h-2v4H22v-4h-2z"/>
      <path fill="#d5e9ed" d="M20 19h35v2H20zM22 21h30v6H22z"/>
      <path fill="#fff" d="M20 19h10v1H20zM22 21h1v4h-1z"/>
      <path d="M31 22h13v4H31z"/>
      <path fill="#fff2c1" d="M32 23h11v2H32z"/>
    </svg>
  );
}

export const RobotDesk = memo(function RobotDesk() {
  return (
    <svg {...sprite} className="pixel-desk" viewBox="0 0 76 58">
      <path fill="#c0bfbe" d="M3 52h70v2H3zM14 55h46v1H14z"/>
      <path fill="#a48bb0" className="pixel-glint" d="M13 15h1v2h2v1h-2v2h-1v-2h-2v-1h2zM56 6h1v2h2v1h-2v2h-1V9h-2V8h2z"/>
      <path fill="#b36d8d" className="pixel-glint pixel-glint--late" d="M18 6h3v1h1V6h3v3h-1v1h-1v1h-1v1h-1v-1h-1v-1h-1V9h-1zM60 16h2v2h-2z"/>
      {/* Headband, headphones and the translator bot */}
      <path d="M30 8h16v2h4v3h3v5h2v17h-4v4H25v-4h-4V18h2v-5h3v-3h4z"/>
      <path fill="#cd89a8" d="M31 9h14v2h4v3h3v6h-2v-4h-3v-3H29v3h-3v4h-2v-6h3v-3h4z"/>
      <path fill="#fff8e8" d="M29 14h18v2h3v3h1v15h-2v3H27v-3h-2V19h1v-3h3z"/>
      <path fill="#cabfc9" d="M26 32h3v2h18v-2h3v3h-2v2H28v-2h-2z"/>
      <path d="M29 18h18v2h2v10h-2v2H29v-2h-2V20h2zM19 22h6v11h-6zM51 22h6v11h-6z"/>
      <path fill="#a1c5e4" d="M30 19h16v2h2v8h-2v2H30v-2h-2v-8h2z"/>
      <path fill="#c8e1f2" d="M31 21h15v8H29v-6h2z"/>
      <path fill="#fff" d="M30 21h2v1h-2zM29 22h1v2h-1zM33 20h2v1h-2z"/>
      <path fill="#ea9eb9" d="M20 23h4v9h-4zM52 23h4v9h-4zM30 27h3v1h-3zM43 27h3v1h-3z"/>
      <path fill="#ffdfcb" d="M20 24h1v5h-1zM52 24h1v5h-1z"/>
      <path className="pixel-eyes" d="M33 23h2v4h-2zM41 23h2v4h-2z"/>
      <path d="M37 28h2v1h-2z"/>
      {/* A laptop, a mug and a windowsill plant */}
      <path d="M24 36h28v14H24zM21 49h34v3H21z"/>
      <path fill="#9b8fb5" d="M25 37h26v12H25z"/>
      <path fill="#c4b8d6" d="M26 37h24v10H26zM22 50h32v1H22z"/>
      <path fill="#fff9e8" d="M37 39h2v2h2v2h-2v2h-2v-2h-2v-2h2z"/>
      <path d="M56 42h11v1h3v6h-4v2h-9v-2h-1z"/>
      <path fill="#e9a4b6" d="M57 43h9v5h-1v2h-7v-2h-1zM67 44h2v4h-2z"/>
      <path fill="#fffcf4" d="M58 44h7v1h-7zM58 45h1v2h-1z"/>
      <path className="pixel-steam" fill="#a69bae" d="M60 40v-3h1v-2h-1v-3h1v2h1v4h-1v2zM64 39v-2h1v-3h1v4h-1v1z"/>
      <path d="M6 40h13v5h-1v5h-1v1H8v-1H7v-5H6zM11 41V30h2v11z"/>
      <path fill="#739969" d="M12 35v-7h2v-2h3v5h-2v2h-2v2zM11 37H7v-2H5v-5h3v2h2v2h1zM13 39v-4h3v-2h3v4h-2v2z"/>
      <path fill="#badb83" d="M13 31v-3h2v2h-1v1zM6 31h2v2H6zM15 36h3v1h-3z"/>
      <path fill="#dda183" d="M7 41h11v3H7zM8 45h9v4H8z"/>
      <path fill="#ffdaaa" d="M7 41h8v1H7zM9 45h2v4H9z"/>
    </svg>
  );
});

const settingsArt = {
  general: <>
    <path d="M3 2h18v13h-7v2h3v1H7v-1h3v-2H3z"/>
    <path fill="#fffaf0" d="M4 3h16v11H4z"/>
    <path fill="#6fa1ba" d="M5 4h14v8H5z"/>
    <path fill="#d5e9ed" d="M6 5h12v6H6z"/>
    <path d="M9 6h1v2H9zM14 6h1v2h-1zM10 9h4v1h-4z"/>
    <path fill="#df7d9c" d="M16 13h2v1h-2z"/>
  </>,
  audio: <>
    <path d="M8 2h8v1h2v2h2v3h2v8h-2v1h-5V8h3V6h-2V5H8v1H6v2h3v9H4v-1H2V8h2V5h2V3h2z"/>
    <path fill="#e499b3" d="M3 10h5v6H5v-1H3zM16 10h5v5h-2v1h-3zM8 3h8v1H8z"/>
    <path fill="#fff9da" d="M4 10h1v4H4zM17 10h1v4h-1z"/>
    <path d="M11 8h2v5h-2z"/>
  </>,
  shortcuts: <>
    <path d="M11 2h6v1h-5v3h10v2h1v8H1V8h1V6h9z"/>
    <path fill="#b19bbf" d="M2 9h20v6H2z"/>
    <path fill="#fffcf4" d="M3 7h18v7H3z"/>
    <path d="M4 8h2v2H4zM7 8h2v2H7zM10 8h2v2h-2zM13 8h2v2h-2zM16 8h4v2h-4zM4 11h3v2H4zM17 11h3v2h-3z"/>
    <path fill="#db85a6" d="M8 11h8v2H8z"/>
  </>,
  services: <>
    <path d="M6 4h12v2h2v9h-2v2H6v-2H4V6h2zM2 7h2v2H2zM2 12h2v2H2zM20 7h2v2h-2zM20 12h2v2h-2zM8 2h2v2H8zM14 2h2v2h-2zM8 17h2v2H8zM14 17h2v2h-2z"/>
    <path fill="#cfe982" d="M7 5h10v2h2v7h-2v2H7v-2H5V7h2z"/>
    <path d="M8 7h8v7H8z"/>
    <path fill="#fff4c1" d="M11 8h2v2h2v1h-2v2h-2v-2H9v-1h2z"/>
  </>,
  privacy: <>
    <path d="M8 2h8v2h2v4h2v9H4V8h2V4h2zm1 3v3h6V5z" fillRule="evenodd"/>
    <path fill="#e9a160" d="M5 9h14v7H5z"/>
    <path fill="#ffe096" d="M5 9h13v6H5z"/>
    <path d="M10 10h4v3h-1v2h-2v-2h-1z"/>
    <path fill="#fffaf0" d="M6 10h2v1H6z"/>
  </>,
  updates: <>
    <path d="M9 2h6v6h4v1h-1v1h-1v1h-1v1h-1v1h-1v1h-4v-1H9v-1H8v-1H7v-1H6V9H5V8h4zM3 12h3v3h12v-3h3v6H3z"/>
    <path fill="#93c9da" d="M10 3h4v6h2v1h-1v1h-1v1h-1v1h-2v-1h-1v-1H9v-1H8V9h2z"/>
    <path fill="#fffcf4" d="M4 16h16v1H4z"/>
  </>,
  setup: <>
    <path d="M4 4h7v2h2v2h9v6h-3v-2h-2v2h-3v-2h-1v2h-2v2H4v-2H2V6h2z"/>
    <path fill="#ffda86" d="M5 5h5v2h2v2h9v2h-9v2h-2v2H5v-2H3V7h2z"/>
    <path d="M5 8h4v4H5z"/>
  </>,
};

export function SettingsArt({ section }: { section: keyof typeof settingsArt }) {
  return (
    <svg {...sprite} className="pixel-settings" viewBox="0 0 46 20">
      <path fill="#a78cb4" className="pixel-glint" d="M4 7h1v2h2v1H5v2H4v-2H2V9h2zM38 13h1v1h1v1h-1v1h-1v-1h-1v-1h1z"/>
      <path fill="#c98198" className="pixel-glint pixel-glint--late" d="M40 3h1v2h2v1h-2v2h-1V6h-2V5h2zM8 15h2v2H8z"/>
      <g transform="translate(11 0)">
        <g className="pixel-item" key={section}>{settingsArt[section]}</g>
      </g>
    </svg>
  );
}
