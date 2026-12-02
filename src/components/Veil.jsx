/** Rideau de transition : demi-écran noir (descend) + demi-écran rouge (monte), comme le logo. */
export default function Veil({ phase, label }) {
  return (
    <div id="veil" className={phase} aria-hidden="true">
      <div className="vp l" /><div className="vp r" />
      <div className="mid">
        <div>
          <svg viewBox="0 0 120 120">
            <circle className="k" cx="60" cy="60" r="58" />
            <path d="M60 14A46 46 0 0 0 60 106Z" fill="#fff" />
            <path d="M62 24A46 46 0 0 1 62 116Z" fill="#fff" opacity=".9" />
          </svg>
          <b>{label}</b>
          <span className="dots"><i /><i /><i /></span>
        </div>
      </div>
    </div>
  )
}
