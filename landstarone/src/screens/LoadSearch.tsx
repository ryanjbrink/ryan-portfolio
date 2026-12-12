import { BackIcon } from "../components/Icons";
import "./LoadSearch.css";

const LOADS = [
  {
    from: "Grand Rapids, MI",
    to: "Albuquerque, NM",
    start: "6/29/19",
    end: "6/30/19",
    stops: "3 Stops",
    rev: "$3,485 REV",
    fuel: true,
    rpm: "$2.58 RPM",
    time: "00d 00h 00m",
    miles: "917 mi",
    weight: "36,300 lbs",
  },
  {
    from: "Lansing, MI",
    to: "New York, NY",
    start: "6/29/19",
    end: "6/30/19",
    stops: "3 Stops",
    rev: "$3,485 REV",
    fuel: true,
    rpm: "$2.58 RPM",
    time: "00d 00h 00m",
    miles: "917 mi",
    weight: "36,300 lbs",
  },
  {
    from: "Chicago, IL",
    to: "Boston, MA",
    start: "6/29/19",
    end: "6/30/19",
    stops: "3 Stops",
    rev: "$3,485 REV",
    fuel: true,
    rpm: "$2.58 RPM",
    time: "00d 00h 00m",
    miles: "917 mi",
    weight: "36,300 lbs",
    accessorials: "$834.68 Accessorials",
  },
  {
    from: "Detroit, MI",
    to: "San Diego, CA",
    start: "6/29/19",
    end: "6/30/19",
    stops: "3 Stops",
    rev: "$3,485 REV",
    fuel: true,
    rpm: "$2.58 RPM",
    time: "00d 00h 00m",
    miles: "917 mi",
    weight: "36,300 lbs",
  },
  {
    from: "Detroit, MI",
    to: "Austin, TX",
    start: "6/29/19",
    end: "6/30/19",
    stops: "3 Stops",
    rev: "$3,485 REV",
    fuel: true,
    rpm: "$2.58 RPM",
    time: "00d 00h 00m",
    miles: "917 mi",
    weight: "36,300 lbs",
  },
];

export function LoadSearch() {
  return (
    <div className="screen load-screen">
      <header className="nav-bar">
        <button className="nav-back" type="button" aria-label="Back">
          <BackIcon />
        </button>
        <h1>Load Search Results</h1>
        <span />
      </header>

      <div className="load-filters">
        <button className="load-filter" type="button">
          <FilterIcon />
          <span>Revenue</span>
          <ChevronIcon />
        </button>
        <button className="load-sort" type="button">
          <SortIcon />
          <span>Sort</span>
        </button>
      </div>

      <div className="load-list">
        {LOADS.map((load) => (
          <article key={load.from + load.to} className="load-card">
            <div className="load-route">
              <div className="load-leg">
                <strong className="load-city">{load.from}</strong>
                <span className="load-date">
                  <i className="dot start" />
                  {load.start}
                </span>
              </div>
              <div className="load-mid-top">
                <span className="load-arrow" aria-hidden>
                  →
                </span>
                <span className="load-stops">{load.stops}</span>
              </div>
              <div className="load-leg end">
                <strong className="load-city">{load.to}</strong>
                <span className="load-date">
                  <i className="dot end" />
                  {load.end}
                </span>
              </div>
            </div>

            <div className="load-details">
              <div className="load-money">
                <span className="rev-badge">
                  {load.rev}
                  {load.fuel ? (
                    <>
                      {" + "}
                      <FuelIcon />
                    </>
                  ) : null}
                </span>
                <span className="rev-badge rpm">{load.rpm}</span>
              </div>
              <div className="load-meta">
                <span>
                  <ClockIcon /> {load.time}
                </span>
                <span>
                  <RoadIcon /> {load.miles}
                </span>
                <span>
                  <ScaleIcon /> {load.weight}
                </span>
                {load.accessorials ? (
                  <span>
                    <DollarIcon /> {load.accessorials}
                  </span>
                ) : null}
              </div>
              <button className="book-btn is-blocked" type="button" disabled>
                <span className="book-warn" aria-hidden>
                  !
                </span>
                Book Now
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function FilterIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M3 5h18l-7 8v5l-4 2v-7L3 5Z"
        stroke="var(--ls-blue)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

function SortIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 4l4 5H8l4-5Z" fill="var(--ls-steel)" />
      <path d="M12 20l-4-5h8l-4 5Z" fill="var(--ls-blue)" />
    </svg>
  );
}

function FuelIcon() {
  return (
    <svg className="fuel-icon" width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M4 21h12M8 8h4M16 7h2a2 2 0 0 1 2 2v7a2 2 0 0 0 2 2"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="2" />
      <path d="M12 8v5l3 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function RoadIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M4 19L10 5h4l6 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M12 9v2M12 14v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function ScaleIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 4v16M5 8l7-3 7 3M5 8l3 8h4M19 8l-3 8h-4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DollarIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="2" />
      <path
        d="M12 7v10M9.5 9.5c.5-1 1.5-1.5 2.5-1.5s2 .7 2 2-1 2-2.5 2.5-2.5.8-2.5 2.5 1.2 2 2.5 2 2-.5 2.5-1.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
