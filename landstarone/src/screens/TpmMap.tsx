import "./TpmMap.css";

const OPS = [
  { name: "Melissa Sky", role: "Agent", company: "Landstar", trailer: "—" },
  { name: "James Ortiz", role: "Operator", company: "Skyline Hauling", trailer: "" },
  { name: "Dana Reeves", role: "TBC", company: "Reeves Logistics", trailer: "" },
];

export function TpmMap() {
  return (
    <div className="tpm-panel" aria-label="Trailer pool management map">
      <header className="tpm-top">
        <div className="tpm-brand">
          <span className="tpm-star" aria-hidden>
            ★
          </span>
          <strong>LANDSTAR</strong>
        </div>
        <nav className="tpm-nav">
          <button type="button">LIST VIEW</button>
          <button type="button" className="is-active">
            MAP VIEW
          </button>
          <button type="button" className="tpm-status-btn">
            + Status Update
          </button>
        </nav>
        <div className="tpm-user">
          Hi, Melissa Sky <span aria-hidden>▾</span>
        </div>
      </header>

      <div className="tpm-sub">
        <div>
          <button type="button" className="tpm-back">
            ← Back
          </button>
          <h1>
            BCM · 8750855
            <span className="tpm-pill late">32d Late</span>
            <span className="tpm-pill away">10h Away</span>
          </h1>
        </div>
        <div className="tpm-customer">
          <strong>Newmar Corporation</strong>
          <span>Customer # 543535</span>
          <span>BOL # DEBBIE TESTING</span>
        </div>
        <button type="button" className="tpm-share">
          Share Tracking
        </button>
      </div>

      <div className="tpm-map-wrap">
        <div className="tpm-map" aria-hidden>
          <div className="tpm-map-chrome">
            <span className="tpm-map-chip is-on">Map</span>
            <span className="tpm-map-chip">Satellite</span>
            <span className="tpm-reset">Reset Map</span>
          </div>
          <svg className="tpm-route" viewBox="0 0 800 360" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="water" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="color-mix(in srgb, var(--ls-blue) 28%, var(--ls-card))" />
                <stop offset="100%" stopColor="color-mix(in srgb, var(--ls-blue) 42%, var(--ls-card))" />
              </linearGradient>
            </defs>
            <rect
              width="800"
              height="360"
              fill="color-mix(in srgb, var(--ls-bg) 70%, var(--ls-green) 30%)"
            />
            <ellipse cx="620" cy="90" rx="150" ry="70" fill="url(#water)" opacity="0.85" />
            <ellipse cx="140" cy="70" rx="90" ry="50" fill="url(#water)" opacity="0.7" />
            <path
              d="M90 250 C180 220, 240 180, 320 170 S470 150, 540 190 S680 250, 740 230"
              fill="none"
              stroke="var(--ls-blue)"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M320 170 C360 140, 420 120, 500 110"
              fill="none"
              stroke="var(--ls-blue)"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.7"
            />
            {[
              [90, 250],
              [220, 195],
              [320, 170],
              [450, 165],
              [540, 190],
              [650, 225],
              [740, 230],
            ].map(([x, y], i) => (
              <rect
                key={i}
                x={x - 5}
                y={y - 5}
                width="10"
                height="10"
                transform={`rotate(45 ${x} ${y})`}
                fill="var(--ls-blue)"
              />
            ))}
            <circle cx="560" cy="250" r="16" fill="var(--ls-blue)" />
            <text x="560" y="255" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">
              5
            </text>
            <circle cx="610" cy="280" r="14" fill="var(--ls-blue)" />
            <text x="610" y="284" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">
              3
            </text>
          </svg>

          <aside className="tpm-devices">
            <h2>Tracking Devices</h2>
            <label className="tpm-device">
              <input type="checkbox" checked readOnly />
              <span className="tpm-diamond" aria-hidden />
              Tractor # 525034
            </label>
            <h3>Tracking Tools</h3>
            <label className="tpm-tool">
              <input type="checkbox" readOnly />
              Show Traffic
            </label>
            <div className="tpm-search">Center Map on Different Location</div>
          </aside>
        </div>
      </div>

      <div className="tpm-table-wrap">
        <table className="tpm-table">
          <thead>
            <tr>
              <th>Operator</th>
              <th>User Role</th>
              <th>Company</th>
              <th>Trailer ID</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {OPS.map((op) => (
              <tr key={op.name} className={op.trailer === "" ? "is-empty-trailer" : undefined}>
                <td>
                  <div className="tpm-op">
                    <span className="tpm-avatar">{op.name.slice(0, 1)}</span>
                    <span>{op.name}</span>
                  </div>
                </td>
                <td>{op.role}</td>
                <td>{op.company}</td>
                <td className={op.trailer === "" ? "tpm-blank" : undefined}>
                  {op.trailer === "" ? "" : op.trailer}
                </td>
                <td>
                  <span className="tpm-status">ACTIVE</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
