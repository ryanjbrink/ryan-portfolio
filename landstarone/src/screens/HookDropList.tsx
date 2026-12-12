import type { TrailerEntry } from "../types";
import {
  BackIcon,
  CheckCircleIcon,
  MinusIcon,
  PlusIcon,
  SyncIcon,
} from "../components/Icons";
import "./HookDropList.css";

type Props = {
  entries: TrailerEntry[];
  onBack?: () => void;
  onNewHook: () => void;
  onDropTrailer: (entry: TrailerEntry) => void;
};

export function HookDropList({ entries, onBack, onNewHook, onDropTrailer }: Props) {
  return (
    <div className="screen list-screen">
      <header className="nav-bar">
        <button className="nav-back" type="button" aria-label="Back" onClick={onBack}>
          <BackIcon />
        </button>
        <h1>Hook and Drop</h1>
        <span />
      </header>

      <div className="list-body">
        <button className="primary-btn" type="button" onClick={onNewHook}>
          <PlusIcon size={18} />
          New Hook
        </button>

        <h2 className="section-label">Recent Entries</h2>

        {entries.map((entry) => (
          <article key={entry.id} className="entry-card">
            <h3 className="entry-title">Trailer {entry.trailerNumber}</h3>
            <p className="entry-sub">{entry.freightBill ?? "No Freight Bill"}</p>

            {entry.events.map((event) => (
              <div key={event.id} className="event-row">
                <span
                  className={`event-kind-icon ${event.kind === "drop" ? "is-drop" : ""}`}
                >
                  {event.kind === "hook" ? <PlusIcon size={16} /> : <MinusIcon size={16} />}
                </span>
                <span className="event-kind">
                  {event.kind === "hook" ? "Hook" : "Drop"}
                </span>
                <span className="event-when">{event.at}</span>
                <span className="event-status">
                  {event.status === "pending" ? (
                    <SyncIcon size={20} />
                  ) : (
                    <CheckCircleIcon size={20} />
                  )}
                </span>
              </div>
            ))}

            {entry.needsDrop && (
              <div className="event-row has-drop-cta">
                <span className="event-kind-icon is-drop">
                  <MinusIcon size={16} />
                </span>
                <span className="event-kind">Drop</span>
                <span />
                <button
                  className="drop-trailer-btn"
                  type="button"
                  onClick={() => onDropTrailer(entry)}
                >
                  Drop Trailer
                </button>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
