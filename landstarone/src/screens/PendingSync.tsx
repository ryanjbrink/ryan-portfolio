import {
  BackIcon,
  CheckCircleIcon,
  MinusIcon,
  PlusIcon,
  SyncIcon,
} from "../components/Icons";
import "./HookDropList.css";
import "./PendingSync.css";

/** Case-study shot: hook logged locally, sync still pending — not a hard failure. */
export function PendingSync() {
  return (
    <div className="screen list-screen pending-sync-screen">
      <header className="nav-bar">
        <button className="nav-back" type="button" aria-label="Back">
          <BackIcon />
        </button>
        <h1>Hook and Drop</h1>
        <span />
      </header>

      <div className="list-body">
        <button className="primary-btn" type="button">
          <PlusIcon size={18} />
          New Hook
        </button>

        <h2 className="section-label">Recent Entries</h2>

        <article className="entry-card is-pending-focus">
          <h3 className="entry-title">Trailer 12B456</h3>
          <p className="entry-sub">No Freight Bill</p>

          <div className="event-row">
            <span className="event-kind-icon">
              <PlusIcon size={16} />
            </span>
            <span className="event-kind">Hook</span>
            <span className="event-when">4/3/22, 10:00 AM</span>
            <span />
          </div>

          <div className="pending-sync-inline" role="status">
            <div className="pending-sync-inline-head">
              <p className="pending-sync-inline-title">Pending sync</p>
              <SyncIcon size={18} />
            </div>
            <p className="pending-sync-inline-body">
              Your hook is logged locally, and will try resyncing when service is
              better.
            </p>
          </div>

          <div className="event-row has-drop-cta">
            <span className="event-kind-icon is-drop">
              <MinusIcon size={16} />
            </span>
            <span className="event-kind">Drop</span>
            <span />
            <button className="drop-trailer-btn" type="button">
              Drop Trailer
            </button>
          </div>
        </article>

        <article className="entry-card">
          <h3 className="entry-title">Trailer 0987654</h3>
          <p className="entry-sub">No Freight Bill</p>

          <div className="event-row">
            <span className="event-kind-icon">
              <PlusIcon size={16} />
            </span>
            <span className="event-kind">Hook</span>
            <span className="event-when">8/26/21, 5:00 AM</span>
            <span className="event-status is-synced" title="Synced">
              <CheckCircleIcon size={20} />
            </span>
          </div>
          <div className="event-row">
            <span className="event-kind-icon is-drop">
              <MinusIcon size={16} />
            </span>
            <span className="event-kind">Drop</span>
            <span className="event-when">8/25/21, 6:30 AM</span>
            <span className="event-status is-synced" title="Synced">
              <CheckCircleIcon size={20} />
            </span>
          </div>
        </article>
      </div>
    </div>
  );
}
