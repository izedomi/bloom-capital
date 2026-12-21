export default function HeroArt() {
  return (
    <div className="hero-art">
      <div className="hero-art-frame">
        <svg viewBox="0 0 520 520" width="100%" height="100%" role="img" aria-label="Illustration of the sun over solar panels and a wind turbine">
          <defs>
            <clipPath id="panels">
              <path d="M40 380 L200 360 L220 430 L50 455Z" />
              <path d="M250 352 L410 332 L440 400 L270 424Z" />
            </clipPath>
          </defs>
          <circle className="a-ring" cx="370" cy="150" r="100" fill="none" stroke="#F5B32F" strokeOpacity="0.45" strokeWidth="2" />
          <circle className="a-ring a-ring2" cx="370" cy="150" r="100" fill="none" stroke="#F5B32F" strokeOpacity="0.45" strokeWidth="2" />
          <circle className="a-sun" cx="370" cy="150" r="70" fill="#F5B32F" />
          <g className="a-drift" fill="#F6F4EE" opacity="0.14">
            <ellipse cx="60" cy="90" rx="58" ry="16" />
            <ellipse cx="90" cy="78" rx="34" ry="16" />
          </g>
          <path d="M0 400 L520 330 L520 520 L0 520Z" fill="#163D2D" />
          <path d="M120 340 L120 170" stroke="#F6F4EE" strokeWidth="5" strokeLinecap="round" />
          <g className="a-spin" stroke="#F6F4EE" strokeWidth="5" strokeLinecap="round">
            <path d="M120 170 L120 105M120 170 L64 202M120 170 L176 202" />
          </g>
          <circle cx="120" cy="170" r="8" fill="#F6F4EE" />
          <g fill="#2E7D5B" stroke="#8FD1AE" strokeWidth="2">
            <path d="M40 380 L200 360 L220 430 L50 455Z" />
            <path d="M250 352 L410 332 L440 400 L270 424Z" />
          </g>
          <g stroke="#8FD1AE" strokeWidth="1.5" opacity="0.7">
            <path d="M93 373 L106 447M146 367 L162 440M45 418 L210 395M303 345 L320 417M356 339 L376 410M260 388 L425 366" />
          </g>
          <g clipPath="url(#panels)">
            <g transform="skewX(-20)">
              <rect className="a-sweep" x="0" y="320" width="50" height="150" fill="#FFFFFF" opacity="0.28" />
            </g>
          </g>
          <path className="a-flow" d="M220 430 C 300 470, 400 470, 500 440" fill="none" stroke="#F5B32F" strokeWidth="3" strokeLinecap="round" />
          <path className="a-flow" d="M120 340 C 160 420, 260 480, 500 470" fill="none" stroke="#8FD1AE" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>
      <div className="hero-float a-float">
        <div className="muted" style={{ fontSize: 13 }}>Expected return</div>
        <div style={{ font: "700 32px var(--font-display)", margin: "4px 0" }}>[X]% p.a.</div>
        <div className="progress"><span style={{ width: "68%" }} /></div>
        <div className="muted" style={{ fontSize: 13, marginTop: 8 }}>Kano market solar mini-grid · 68% funded</div>
      </div>
    </div>
  );
}
