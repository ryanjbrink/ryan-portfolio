import { DropBanner } from "../components/DropBanner";
import { BackIcon, ScanIcon } from "../components/Icons";
import "./ErrorStates.css";

type Variant = "duplicate" | "sync";

export function ErrorStates({ variant = "duplicate" }: { variant?: Variant }) {
  return (
    <div className="screen error-screen">
      <header className="nav-bar">
        <button className="nav-back" type="button" aria-label="Back">
          <BackIcon />
        </button>
        <h1>Hook Trailer</h1>
        <span />
      </header>

      <div className="error-body">
        <div className="error-field">
          <div className="error-field-head">
            <div>
              <p className="field-label">Enter Trailer Number</p>
              <p className="field-sub">No Freight Bill</p>
            </div>
            <button className="scan-btn" type="button">
              <ScanIcon />
              Scan
            </button>
          </div>

          {variant === "duplicate" ? (
            <>
              <div className="trailer-input-wrap">
                <div className="trailer-chars">
                  <span className="trailer-value is-error">0 9 8 7 6 5 4</span>
                </div>
                <div className="trailer-underline is-error" />
                <p className="field-error">You cannot hook to the same trailer.</p>
              </div>
              <DropBanner trailerNumber="0987654" />
            </>
          ) : (
            <>
              <div className="trailer-input-wrap">
                <div className="trailer-chars">
                  <span className="trailer-value">1 2 B 4 5 6</span>
                </div>
                <div className="trailer-underline" />
              </div>
              <DropBanner trailerNumber="0987654" />
            </>
          )}
        </div>

        <div className="error-field">
          <p className="field-label">Date and Time</p>
          <div className="datetime-box">
            <span>Choose date and time</span>
            <CalendarPlusIcon />
          </div>
          <p className="field-hint">When the hook happened</p>
        </div>
      </div>

      <div className="error-footer">
        <button className="primary-btn is-disabled" type="button" disabled>
          Review
        </button>
      </div>

      {variant === "sync" ? (
        <div className="sync-overlay" role="dialog" aria-modal="true" aria-label="Unable to Sync">
          <div className="sync-card">
            <button className="sync-close" type="button" aria-label="Close">
              ×
            </button>
            <div className="sync-icon" aria-hidden>
              <CloudAlertIcon />
            </div>
            <h2>Unable to Sync</h2>
            <div className="sync-actions">
              <button type="button" className="is-primary">
                Retry
              </button>
              <button type="button">Call support</button>
              <button type="button">Close</button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function CalendarPlusIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M3 9h18M8 3v4M16 3v4M12 13v4M10 15h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function CloudAlertIcon() {
  return (
    <svg width="44" height="44" viewBox="0 0 48 48" fill="none" aria-hidden>
      <path
        d="M14 34h22a8 8 0 0 0 1.2-15.9A11 11 0 0 0 16.4 14 8.5 8.5 0 0 0 14 34Z"
        fill="var(--ls-steel-dark)"
      />
      <circle cx="24" cy="24" r="9" fill="var(--ls-card)" />
      <path d="M24 18v7" stroke="var(--ls-steel-dark)" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="24" cy="29" r="1.5" fill="var(--ls-steel-dark)" />
    </svg>
  );
}
