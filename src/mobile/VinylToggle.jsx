/*
 * The hero's vinyl sound switch (same markup and styles as the desktop hero:
 * see `.vinyl-sound-*` in index.css, which size themselves from `--u`).
 */
export default function VinylToggle({ soundOn, flash, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={soundOn}
      aria-label={`Turn sound ${soundOn ? 'off' : 'on'}`}
      className={`vinyl-sound-toggle${soundOn ? ' is-playing' : ''}`}
    >
      <span className="vinyl-sound-deck" aria-hidden="true">
        <span className="vinyl-sound-record">
          <span className="vinyl-sound-word font-bestie text-brand-red">Launch Ready</span>
          <span className="vinyl-sound-center" />
        </span>
        <svg className="vinyl-sound-arm" viewBox="0 0 150 110" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="m-arm-chrome" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f4f4f4" />
              <stop offset="0.45" stopColor="#a9a9a9" />
              <stop offset="0.55" stopColor="#e6e6e6" />
              <stop offset="1" stopColor="#7d7d7d" />
            </linearGradient>
            <radialGradient id="m-arm-base" cx="0.35" cy="0.3" r="0.8">
              <stop offset="0" stopColor="#fafafa" />
              <stop offset="0.6" stopColor="#c4c4c4" />
              <stop offset="1" stopColor="#8a8a8a" />
            </radialGradient>
          </defs>
          <circle cx="128" cy="20" r="10" fill="url(#m-arm-base)" stroke="#7a7a7a" strokeWidth="0.6" />
          <g className="vinyl-sound-tonearm">
            <path d="M133.5 13 140 4.6" stroke="#2b2b2b" strokeWidth="9" />
            <path d="M133.5 13 140 4.6" stroke="#555" strokeWidth="9" strokeDasharray="0.8 1.6" strokeOpacity="0.6" />
            <circle cx="128" cy="20" r="5" fill="#2f2f2f" />
            <circle cx="128" cy="20" r="2.2" fill="url(#m-arm-chrome)" />
            <path d="M128 20 C118 33 104 50 98 58 S92 66 90 67" stroke="#6b6b6b" strokeWidth="3.4" strokeLinecap="round" />
            <path d="M128 20 C118 33 104 50 98 58 S92 66 90 67" stroke="url(#m-arm-chrome)" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M91.5 65.5 84 75" stroke="#1d1d1d" strokeWidth="6.5" strokeLinecap="round" />
            <path d="M90 64.5 96 61.5" stroke="#9a9a9a" strokeWidth="1.3" strokeLinecap="round" />
            <path d="M88.5 70.5 85.5 74.5" stroke="#c81021" strokeWidth="2.6" strokeLinecap="round" />
          </g>
        </svg>
      </span>
      {flash > 0 && (
        <span key={flash} className="vinyl-sound-label" aria-hidden="true">
          sound {soundOn ? 'on' : 'off'}
        </span>
      )}
    </button>
  )
}
