export function SystemIllustration() {
  return (
    <div
      className="system-illustration"
      role="img"
      aria-label="An architectural illustration connecting interface, logic, and data layers: built with intention, from the surface to the system."
    >
      <div className="illustration-top">
        <span className="mono">THE FULL PICTURE</span>
        <span className="illustration-cross">+</span>
      </div>
      <svg
        className="system-svg"
        viewBox="0 0 480 430"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="hatch"
            width="7"
            height="7"
            patternUnits="userSpaceOnUse"
          >
            <path d="m0 7 7-7" stroke="#759183" strokeWidth=".6" />
          </pattern>
          <linearGradient
            id="layer-fill"
            x1="80"
            y1="0"
            x2="380"
            y2="280"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#355e4e" />
            <stop offset="1" stopColor="#234637" />
          </linearGradient>
        </defs>
        <path
          d="M240 36v350M40 225h400"
          stroke="#5a7868"
          strokeDasharray="3 7"
          opacity=".65"
        />
        <ellipse
          cx="240"
          cy="295"
          rx="194"
          ry="104"
          stroke="#426352"
          strokeDasharray="3 7"
        />
        <path
          d="m82 290 158-84 158 84-158 85z"
          fill="#244735"
          stroke="#94ac90"
        />
        <path
          d="M82 290v19l158 85 158-85v-19l-158 85z"
          fill="#294a3a"
          stroke="#94ac90"
        />
        <path
          d="m94 294 146 78 146-78"
          stroke="#6d8b6f"
          strokeDasharray="2 5"
        />
        <path
          d="m82 210 158-84 158 84-158 85z"
          fill="url(#layer-fill)"
          stroke="#bdd1bd"
        />
        <path
          d="M82 210v19l158 85 158-85v-19l-158 85z"
          fill="url(#hatch)"
          stroke="#94ac90"
        />
        <path
          d="m82 128 158-84 158 84-158 85z"
          fill="#426b51"
          stroke="#d2dfbb"
        />
        <path
          d="M82 128v19l158 85 158-85v-19l-158 85z"
          fill="#31533d"
          stroke="#d2dfbb"
        />
        <path
          d="m121 128 119-63 119 63-119 64z"
          fill="#2b503d"
          stroke="#9caf8e"
        />
        <path d="m144 128 43-23 44 23-44 24z" fill="#d8e8a5" />
        <path
          d="m203 97 36-19 19 10-36 19zM238 117l36-19 40 21-36 20zM203 160l36-19 43 23-36 19z"
          fill="#6c8f68"
        />
        <path
          d="m150 214 50-27 80 43 50-27M201 186v53l39 21 40-21v-9M240 304v47M207 322l33-18 33 18-33 18z"
          stroke="#bdd1bd"
          strokeWidth="1.4"
        />
        <circle cx="240" cy="217" r="9" fill="#e79c64" />
        <circle
          cx="240"
          cy="217"
          r="16"
          stroke="#e79c64"
          strokeDasharray="2 4"
        />
        <path
          d="M369 108h60V83M370 227h59v20M137 338H47v-20"
          stroke="#829f85"
        />
        <circle cx="369" cy="108" r="3" fill="#dce8b9" />
        <circle cx="370" cy="227" r="3" fill="#e79c64" />
        <circle cx="137" cy="338" r="3" fill="#dce8b9" />
        <g
          fill="#d7e2cc"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="10"
          letterSpacing="1"
        >
          <text x="380" y="72">
            INTERFACE
          </text>
          <text x="388" y="267">
            LOGIC
          </text>
          <text x="30" y="308">
            DATA
          </text>
        </g>
      </svg>
      <div className="illustration-bottom">
        <div>
          <span className="illustration-title">Built with intention.</span>
          <p>From the surface to the system.</p>
        </div>
        <span className="illustration-seal" aria-hidden="true">
          ↗
        </span>
      </div>
      <span className="blueprint-coordinate coordinate-left">6°27′N</span>
      <span className="blueprint-coordinate coordinate-right">3°23′E</span>
    </div>
  );
}
