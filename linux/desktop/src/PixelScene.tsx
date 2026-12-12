import { memo } from "react";

// Separate sky and horizon so the buildings stay grounded at any window height.
export const PixelScene = memo(function PixelScene() {
  return (
    <div className="pixel-scene" aria-hidden="true">
      <svg className="pixel-sky" viewBox="0 0 120 148" preserveAspectRatio="none">
        <path fill="#e6ddfb" d="M8 24h1v1H8zM37 14h1v1h-1zM56 28h1v1h-1zM82 10h1v1h-1zM114 36h1v1h-1zM12 71h1v1h-1zM103 67h1v1h-1zM18 102h1v1h-1zM116 98h1v1h-1zM6 130h1v1H6zM100 121h1v1h-1z"/>
        <path fill="#9fa2dc" d="M20 19h1v1h-1zM69 17h1v1h-1zM110 9h1v1h-1zM28 37h1v1h-1zM6 50h1v1H6zM14 58h1v1h-1zM111 57h1v1h-1zM20 82h1v1h-1zM4 93h1v1H4zM107 88h1v1h-1zM110 113h1v1h-1zM10 116h1v1h-1z"/>
        <g fill="#ffe4a8" className="pixel-glint">
          <path d="M30 21h1v2h2v1h-2v2h-1v-2h-2v-1h2zM7 79h1v2h2v1H8v2H7v-2H5v-1h2zM110 103h1v2h2v1h-2v2h-1v-2h-2v-1h2z"/>
        </g>
        <g fill="#b6edef" className="pixel-glint pixel-glint--late">
          <path d="M68 27h1v1h1v1h-1v1h-1v-1h-1v-1h1zM109 43h1v2h2v1h-2v2h-1v-2h-2v-1h2zM9 38h1v1h1v1h-1v1H9v-1H8v-1h1zM12 108h1v2h2v1h-2v2h-1v-2h-2v-1h2z"/>
        </g>
        <g className="pixel-meteor">
          <path fill="#a2a2dd" d="M51 16h4v1h-4zM47 17h4v1h-4zM43 18h4v1h-4z"/>
          <path fill="#fff4bf" d="M40 19h3v1h-3zM38 19h2v2h-2z"/>
        </g>
      </svg>
      <svg className="pixel-planet" viewBox="0 0 32 22">
        <path fill="#b89cd8" d="M1 15h2v-2h3v-2h4v2H7v1H5v2H3v1H1zM21 6h4V5h6v3h-2V7h-5v1h-3z"/>
        <path fill="#cc88aa" d="M13 2h6v1h3v2h2v3h1v6h-1v2h-2v2h-3v1h-6v-1h-3v-2H8v-3H7V8h1V6h2V4h3z"/>
        <path fill="#f3b4bb" d="M13 2h6v1h3v2h1v5h-2v3h-4v2h-7v-1H8v-1H7V8h1V6h2V4h3z"/>
        <path fill="#ffddba" d="M13 3h6v1h-5v1h-3V4h2zM9 6h3v1H9zM14 8h5V7h4v2h-5v1h-4zM8 11h4v1H8z"/>
        <path fill="#ffebae" d="M1 16h6v-1h4v-1h4v-1h4v-1h3v-1h3v-1h2V9h2V7h2v3h-2v1h-2v1h-2v1h-3v1h-3v1h-4v1h-4v1H7v1H1z"/>
      </svg>
      <svg className="pixel-city" viewBox="0 0 120 64" preserveAspectRatio="none">
        {/* Twilight, clouds and distant hills */}
        <path fill="#855f92" d="M0 17h18v2h13v2h41v-3h29v-2h19v44H0z"/>
        <path fill="#bc799a" d="M0 25h120v35H0z"/>
        <path fill="#f2a9a3" d="M0 34h120v26H0z"/>
        <path fill="#aa7da4" d="M0 12h6v-2h8v2h4v2h9v1H0zM89 21h9v-2h5v-2h9v2h8v3H89z"/>
        <path fill="#efabad" d="M6 22h12v1H6zM0 28h25v-1h8v2H0zM98 25h22v2H98zM65 31h25v1H65z"/>
        <path fill="#825d8a" d="M0 30h8v3h4v3h7v2h9v2h8v-4h4v-3h9v2h4v2h5v3h10v-2h6v-2h8v3h10v-3h8v-4h5v-3h7v-3h8v31H0z"/>
        <path fill="#624c79" d="M0 37h15v4h17v-3h5v6h9v-3h5v4h7v-3h7v-2h5v3h17v-6h7v-2h6v4h20v14H0z"/>
        {/* Rooftops and the broadcast tower */}
        <path fill="#382f54" d="M0 22h6v4h3v18h4V32h6v-2h5v4h2v11h5v-4h9v6h5v-3h7v6h11v-4h8v-3h6v2h6V32h3v-3h7v12h4v-5h4v-2h5v9h3V30h4v-7h7v31H0z"/>
        <path fill="#342d50" d="M17 14h1v8h2v2h-2v3h1v3h1v3h1v2h-7v-2h1v-3h1v-3h1v-3h-2v-2h2z"/>
        <path className="pixel-beacon" fill="#ffe9a7" d="M16 13h3v2h-3z"/>
        <path fill="#826092" d="M6 26h3v15H6zM24 34h2v9h-2zM38 41h2v6h-2zM83 32h3v12h-3zM97 36h2v8h-2zM113 23h2v14h-2z"/>
        <path fill="#ffd6a0" d="M1 26h2v1H1zM1 29h2v1H1zM16 35h2v2h-2zM20 35h2v2h-2zM20 39h2v1h-2zM33 43h2v1h-2zM48 46h2v1h-2zM73 45h2v1h-2zM88 33h3v1h-3zM88 37h3v1h-3zM102 38h2v2h-2zM117 27h2v1h-2z"/>
        <path fill="#9dc7e5" d="M1 34h2v1H1zM16 39h2v1h-2zM28 47h3v1h-3zM65 48h2v1h-2zM88 40h3v1h-3zM102 42h2v1h-2zM110 33h2v2h-2zM117 31h2v1h-2z"/>
        <path fill="#24253d" d="M0 40h6v-3h5v8h7v-2h5v5h12v2h6v-2h5v3h28v-3h6v-3h9v3h6v-5h6v3h6v-7h10v-3h3v28H0z"/>
        <path fill="#5b507e" d="M0 53h120v2H0zM8 57h30v1H8zM76 56h40v1H76zM40 59h32v1H40zM22 62h14v1H22zM90 61h15v1H90z"/>
        <path className="pixel-ripple" fill="#d898b5" d="M35 53h35v1H35zM73 53h9v1h-9zM48 56h17v1H48zM68 56h6v1h-6zM52 59h8v1h-8zM55 62h10v1H55z"/>
      </svg>
      <svg className="pixel-notes" viewBox="0 0 120 100">
        <path fill="#cfe982" d="M10 36h2v2h2v2h-2v5h-2v1H7v-3h3z"/>
        <path fill="#ffdc9b" d="M108 67h7v8h-3v-3h2v-3h-5v7h-4v-3h3z"/>
      </svg>
    </div>
  );
});
