import { PlusIcon, TrashIcon } from "../components/Icons";
import "./SmartHook.css";

const BASE = import.meta.env.BASE_URL;
const ASSET = {
  beacon: `${BASE}smarthook/beacon.png`,
  trailer: `${BASE}smarthook/trailer.png`,
  qr: `${BASE}smarthook/qr.png`,
  logout: `${BASE}smarthook/logout.png`,
  hotspot: `${BASE}smarthook/personalhotspot.png`,
} as const;

const GROUPS = [
  {
    date: "January 18",
    items: [
      { beacon: "Beacon 1-5", trailer: "Trailer 652395", time: "2:45pm" },
      { beacon: "Beacon 1-4", trailer: "Trailer 658541", time: "2:20pm" },
      { beacon: "Beacon 1-3", trailer: "Trailer 656453", time: "2:05pm" },
    ],
  },
  {
    date: "January 17",
    items: [
      { beacon: "Beacon 1-2", trailer: "Trailer 651234", time: "10:45am" },
      { beacon: "Beacon 1-1", trailer: "Trailer 655619", time: "10:40am" },
    ],
  },
];

export function SmartScan() {
  return (
    <div className="screen smart-screen">
      <header className="smart-header">
        <h1>Scan</h1>
        <button className="smart-add" type="button" aria-label="Add scan">
          <PlusIcon size={22} />
        </button>
      </header>

      <div className="smart-search">
        <SearchIcon />
        <span>Search</span>
      </div>

      <div className="smart-list">
        {GROUPS.map((group) => (
          <section key={group.date} className="smart-group">
            <h2>{group.date}</h2>
            <div className="smart-card">
              {group.items.map((item) => (
                <article key={item.beacon} className="smart-row">
                  <span className="smart-link-icon" aria-hidden>
                    <LinkIcon />
                  </span>
                  <div className="smart-row-copy">
                    <strong>{item.beacon}</strong>
                    <span>{item.trailer}</span>
                  </div>
                  <span className="smart-time">{item.time}</span>
                  <button className="smart-more" type="button" aria-label="More">
                    ⋮
                  </button>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>

      <SmartTabBar active="scan" />
    </div>
  );
}

export function SmartConnection() {
  return (
    <div className="screen smart-screen connection-screen">
      <header className="nav-bar">
        <button className="nav-back" type="button" aria-label="Back">
          <BackChevron />
        </button>
        <h1>Connection</h1>
        <span />
      </header>

      <div className="connection-meta">
        <span>January 18, 2:45pm</span>
        <button className="connection-delete" type="button">
          <TrashIcon size={16} />
          Delete
        </button>
      </div>

      <div className="connection-stage">
        <img
          className="connection-watermark"
          src={ASSET.hotspot}
          alt=""
          aria-hidden
        />
        <div className="connection-card">
          <div className="connection-row">
            <img
              className="connection-art connection-art--beacon"
              src={ASSET.beacon}
              alt=""
            />
            <strong>Beacon 1-1</strong>
            <button className="remap-btn" type="button">
              <img src={ASSET.qr} alt="" width={16} height={16} />
              Remap
            </button>
          </div>
          <div className="connection-divider" />
          <div className="connection-row">
            <img
              className="connection-art connection-art--trailer"
              src={ASSET.trailer}
              alt=""
            />
            <strong>Trailer 655619</strong>
            <button className="remap-btn" type="button">
              <img src={ASSET.qr} alt="" width={16} height={16} />
              Remap
            </button>
          </div>
        </div>
      </div>

      <SmartTabBar active="scan" />
    </div>
  );
}

export function SmartTabBar({ active }: { active: "scan" | "logout" }) {
  return (
    <nav className="smart-tabs" aria-label="SmartHook">
      <button type="button" className={active === "scan" ? "is-active" : undefined}>
        <img className="smart-tab-icon" src={ASSET.qr} alt="" width={22} height={22} />
        Scan
      </button>
      <button type="button" className={active === "logout" ? "is-active" : undefined}>
        <img className="smart-tab-icon" src={ASSET.logout} alt="" width={22} height={22} />
        Logout
      </button>
    </nav>
  );
}

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="2" />
      <path d="M16 16l4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function LinkIcon() {
  return (
    <svg width="18" height="28" viewBox="0 0 18 28" fill="none" aria-hidden>
      <path
        d="M9 2v8.5M9 17.5V26"
        stroke="var(--ls-text-muted)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="9" cy="14" r="4.5" stroke="var(--ls-text-muted)" strokeWidth="2.2" />
    </svg>
  );
}

function BackChevron() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M15 5L8 12L15 19" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
