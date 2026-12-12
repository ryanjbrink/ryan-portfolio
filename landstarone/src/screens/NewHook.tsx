import { useEffect, useMemo, useState } from "react";
import { OWNER_OPTIONS } from "../data";
import type { HookDraft, TrailerOwner } from "../types";
import { DropBanner } from "../components/DropBanner";
import {
  BackIcon,
  BackspaceIcon,
  ChevronDownIcon,
  ScanIcon,
} from "../components/Icons";
import { TimeWheel } from "../components/TimeWheel";
import "./NewHook.css";

export type Panel = "none" | "keypad" | "letters" | "calendar" | "time" | "owner";

type Props = {
  activeTrailer?: string;
  draft: HookDraft;
  /** Case-study shot: open a sheet on first paint (e.g. owner picker). */
  initialPanel?: Panel;
  onDraftChange: (draft: HookDraft) => void;
  onBack: () => void;
  onReview: (payload: { trailerNumber: string; at: Date }) => void;
  /** Case-study simulator: report sheet/keypad state for step sync. */
  onPanelChange?: (panel: Panel) => void;
};

const NUM_KEYS: { label: string; letters?: string; value?: string; meta?: "abc" | "del" }[] = [
  { label: "1", value: "1" },
  { label: "2", letters: "ABC", value: "2" },
  { label: "3", letters: "DEF", value: "3" },
  { label: "4", letters: "GHI", value: "4" },
  { label: "5", letters: "JKL", value: "5" },
  { label: "6", letters: "MNO", value: "6" },
  { label: "7", letters: "PQRS", value: "7" },
  { label: "8", letters: "TUV", value: "8" },
  { label: "9", letters: "WXYZ", value: "9" },
  { label: "ABC", meta: "abc" },
  { label: "0", value: "0" },
  { label: "del", meta: "del" },
];

const LETTER_KEYS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const WEEKDAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function NewHook({
  activeTrailer,
  draft,
  initialPanel,
  onDraftChange,
  onBack,
  onReview,
  onPanelChange,
}: Props) {
  const { trailerNumber: trailer, at: selectedDate, owner, acknowledged } = draft;
  const [panel, setPanel] = useState<Panel>(
    () => initialPanel ?? (trailer ? "none" : "keypad"),
  );
  /* Case-study embeds: keep the framed sheet open (don’t advance calendar → time). */
  const panelLocked = initialPanel === "calendar" || initialPanel === "time" || initialPanel === "owner";

  useEffect(() => {
    if (initialPanel) setPanel(initialPanel);
  }, [initialPanel]);

  useEffect(() => {
    onPanelChange?.(panel);
  }, [panel, onPanelChange]);
  const [calCursor, setCalCursor] = useState(
    () => selectedDate ?? new Date(2022, 9, 1),
  );
  const [hour, setHour] = useState(() => {
    if (!selectedDate) return 4;
    const h = selectedDate.getHours() % 12;
    return h === 0 ? 12 : h;
  });
  const [minute, setMinute] = useState(() => {
    const m = selectedDate?.getMinutes() ?? 0;
    const stepped = [0, 15, 30, 45];
    return stepped.reduce((best, cur) =>
      Math.abs(cur - m) < Math.abs(best - m) ? cur : best,
    );
  });
  const [ampm, setAmpm] = useState<"AM" | "PM">(() =>
    selectedDate && selectedDate.getHours() >= 12 ? "PM" : selectedDate ? "AM" : "PM",
  );

  function patch(partial: Partial<HookDraft>) {
    onDraftChange({ ...draft, ...partial });
  }

  const isLandstarFormat = trailer.length >= 7 && /^[A-Za-z]/.test(trailer);
  const effectiveOwner: TrailerOwner = isLandstarFormat ? "landstar" : owner;
  const showAck = effectiveOwner === "landstar";
  const showOwner = !showAck;

  const canReview =
    trailer.trim().length > 0 &&
    selectedDate !== null &&
    (effectiveOwner === "third-party" ||
      (effectiveOwner === "landstar" && acknowledged));

  const datePart = selectedDate
    ? (() => {
        const m = selectedDate.getMonth() + 1;
        const d = selectedDate.getDate();
        const y = String(selectedDate.getFullYear()).slice(-2);
        return `${m}/${d}/${y}`;
      })()
    : "Choose date";

  const timePart = selectedDate
    ? (() => {
        let h = selectedDate.getHours();
        const mins = String(selectedDate.getMinutes()).padStart(2, "0");
        const ap = h >= 12 ? "PM" : "AM";
        h = h % 12 || 12;
        return `${h}:${mins} ${ap}`;
      })()
    : "Choose time";

  const calendarCells = useMemo(() => {
    const year = calCursor.getFullYear();
    const month = calCursor.getMonth();
    const first = new Date(year, month, 1);
    const startPad = first.getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: ({ day: number } | null)[] = [];
    for (let i = 0; i < startPad; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push({ day: d });
    while (cells.length % 7 !== 0) cells.push(null);
    return cells;
  }, [calCursor]);

  function appendChar(ch: string) {
    if (trailer.length >= 7) return;
    const next = (trailer + ch).toUpperCase();
    patch({
      trailerNumber: next,
      ...(next.length >= 7 && /^[A-Za-z]/.test(next)
        ? { owner: "landstar" as const }
        : {}),
    });
    if (next.length >= 7) {
      queueMicrotask(() => setPanel("none"));
    }
  }

  function onNumKey(key: (typeof NUM_KEYS)[number]) {
    if (key.meta === "del") {
      const next = trailer.slice(0, -1);
      patch({
        trailerNumber: next,
        acknowledged: false,
        owner: next.length >= 7 && /^[A-Za-z]/.test(next) ? "landstar" : owner,
      });
      return;
    }
    if (key.meta === "abc") {
      setPanel("letters");
      return;
    }
    if (key.value) appendChar(key.value);
  }

  function buildDateTime(day: number) {
    const next = new Date(calCursor.getFullYear(), calCursor.getMonth(), day);
    let h = hour % 12;
    if (ampm === "PM") h += 12;
    if (ampm === "AM" && hour === 12) h = 0;
    next.setHours(h, minute, 0, 0);
    return next;
  }

  function pickDay(day: number) {
    patch({ at: buildDateTime(day) });
    if (!panelLocked) setPanel("time");
  }

  /** iOS wheels commit as you scroll — no Done button */
  function syncTime(nextHour: number, nextMinute: number, nextAmpm: "AM" | "PM") {
    if (!selectedDate) return;
    const next = new Date(selectedDate);
    let h = nextHour % 12;
    if (nextAmpm === "PM") h += 12;
    if (nextAmpm === "AM" && nextHour === 12) h = 0;
    next.setHours(h, nextMinute, 0, 0);
    patch({ at: next });
  }

  function selectOwner(value: TrailerOwner) {
    patch({ owner: value, acknowledged: false });
    setPanel("none");
  }

  const showKeypad = panel === "keypad" || panel === "letters";
  const sheetOpen =
    panel === "calendar" || panel === "time" || panel === "owner";

  // Lock body scroll while a picker sheet is up
  useEffect(() => {
    if (!sheetOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [sheetOpen]);

  function goToday() {
    const now = new Date();
    setCalCursor(new Date(now.getFullYear(), now.getMonth(), 1));
    const next = new Date(now);
    let h = hour % 12;
    if (ampm === "PM") h += 12;
    if (ampm === "AM" && hour === 12) h = 0;
    next.setHours(h, minute, 0, 0);
    next.setFullYear(now.getFullYear(), now.getMonth(), now.getDate());
    patch({ at: next });
    if (!panelLocked) setPanel("time");
  }

  const isTodaySelected =
    !!selectedDate &&
    selectedDate.getFullYear() === new Date().getFullYear() &&
    selectedDate.getMonth() === new Date().getMonth() &&
    selectedDate.getDate() === new Date().getDate();

  return (
    <div className={`screen new-hook-screen ${sheetOpen ? "is-sheet-open" : ""}`}>
      <header className="nav-bar">
        <button className="nav-back" type="button" aria-label="Back" onClick={onBack}>
          <BackIcon />
        </button>
        <h1>Hook Trailer</h1>
        <span />
      </header>

      <div className="new-hook-body">
        <section>
          <div className="trailer-head">
            <div>
              <p className="field-label">Enter Trailer Number</p>
              <p className="field-sub">No Freight Bill</p>
            </div>
            <button
              className="scan-btn"
              type="button"
              onClick={() => {
                patch({ trailerNumber: "H490174", owner: "landstar" });
                setPanel("none");
              }}
            >
              <ScanIcon />
              Scan
            </button>
          </div>

          <button
            className="trailer-input-wrap"
            type="button"
            onClick={() => setPanel(showKeypad ? "none" : "keypad")}
            aria-label="Trailer number"
          >
            <div className={`trailer-chars ${trailer ? "has-value" : "is-empty"}`}>
              {trailer ? (
                <span className="trailer-value" aria-hidden>
                  {trailer.split("").join("\u2009")}
                </span>
              ) : null}
              {showKeypad && (
                <span
                  className={`trailer-cursor ${trailer ? "" : "is-solo"}`}
                  aria-hidden
                />
              )}
            </div>
            <div className="trailer-underline" />
          </button>

          {activeTrailer && <DropBanner trailerNumber={activeTrailer} />}
        </section>

        <section className="field-block">
          <p className="field-label">Date and Time</p>
          {/* trailer-connect split field: date | time */}
          <div
            className={`datetime-chips ${selectedDate ? "has-value" : "is-placeholder"} ${
              panel === "calendar" || panel === "time" ? "is-focused" : ""
            }`}
          >
            <button
              className={`datetime-chip ${panel === "calendar" ? "is-active" : ""}`}
              type="button"
              onClick={() =>
                setPanel(panel === "calendar" ? "none" : "calendar")
              }
            >
              {datePart}
            </button>
            <button
              className={`datetime-chip ${panel === "time" ? "is-active" : ""}`}
              type="button"
              onClick={() => {
                if (!selectedDate) {
                  setPanel("calendar");
                  return;
                }
                setPanel(panel === "time" ? "none" : "time");
              }}
            >
              {timePart}
            </button>
          </div>
          <p className="field-hint">When the hook happened</p>
        </section>

        {showOwner && (
          <section className="field-block">
            <p className="field-label">Trailer Owner</p>
            <button
              className={`select-field ${owner ? "" : "is-placeholder"}`}
              type="button"
              onClick={() => setPanel("owner")}
            >
              <span>
                {OWNER_OPTIONS.find((o) => o.value === owner)?.label ?? "Select Option"}
              </span>
              <ChevronDownIcon />
            </button>
          </section>
        )}

        {showAck && (
          <button
            className="ack-row"
            type="button"
            onClick={() => patch({ acknowledged: !acknowledged })}
          >
            <span className={`ack-box ${acknowledged ? "is-checked" : ""}`}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M2.5 7.5L5.5 10.5L11.5 3.5"
                  stroke="#fff"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="ack-label">
              I acknowledge this is not a third party trailer
            </span>
          </button>
        )}
      </div>

      {!showKeypad && (
        <div className="new-hook-footer">
          <button
            className={`primary-btn ${canReview ? "" : "is-disabled"}`}
            type="button"
            disabled={!canReview}
            onClick={() => {
              if (!selectedDate || !canReview) return;
              onReview({ trailerNumber: trailer, at: selectedDate });
            }}
          >
            Review
          </button>
        </div>
      )}

      {panel === "keypad" && (
        <div className="keypad" role="group" aria-label="Trailer number keypad">
          {NUM_KEYS.map((key) => (
            <button
              key={key.label}
              type="button"
              className={`key ${key.meta ? "is-meta" : ""}`}
              onClick={() => onNumKey(key)}
              aria-label={key.meta === "del" ? "Delete" : key.label}
            >
              {key.meta === "del" ? (
                <BackspaceIcon />
              ) : (
                <>
                  <span className="key-num">{key.label}</span>
                  {key.letters && <span className="key-letters">{key.letters}</span>}
                </>
              )}
            </button>
          ))}
        </div>
      )}

      {panel === "letters" && (
        <div className="letter-pad" role="group" aria-label="Letter keypad">
          <div className="letter-grid">
            {LETTER_KEYS.map((letter) => (
              <button
                key={letter}
                type="button"
                className="key letter-key"
                onClick={() => appendChar(letter)}
              >
                {letter}
              </button>
            ))}
          </div>
          <div className="letter-meta">
            <button type="button" className="key is-meta" onClick={() => setPanel("keypad")}>
              123
            </button>
            <button
              type="button"
              className="key is-meta"
              aria-label="Delete"
              onClick={() =>
                patch({
                  trailerNumber: trailer.slice(0, -1),
                  acknowledged: false,
                })
              }
            >
              <BackspaceIcon />
            </button>
          </div>
        </div>
      )}

      {/* iOS compact pickers: modal sheet, tap outside to dismiss */}
      {sheetOpen && (
        <button
          className="owner-sheet-backdrop"
          type="button"
          aria-label="Close"
          onClick={() => setPanel("none")}
        />
      )}

      {panel === "calendar" && (
        <div className="picker-sheet" role="dialog" aria-label="Choose date">
          <div className="owner-sheet-handle" />
          <div className="calendar-panel">
            <div className="cal-header">
              <button className="cal-month" type="button">
                {MONTHS[calCursor.getMonth()]} {calCursor.getFullYear()}
                <ChevronDownIcon size={16} />
              </button>
              <div className="cal-nav">
                <button
                  type="button"
                  className={`cal-today ${isTodaySelected ? "is-current" : ""}`}
                  onClick={goToday}
                >
                  Today
                </button>
                <button
                  type="button"
                  aria-label="Previous month"
                  onClick={() =>
                    setCalCursor(
                      new Date(calCursor.getFullYear(), calCursor.getMonth() - 1, 1),
                    )
                  }
                >
                  ‹
                </button>
                <button
                  type="button"
                  aria-label="Next month"
                  onClick={() =>
                    setCalCursor(
                      new Date(calCursor.getFullYear(), calCursor.getMonth() + 1, 1),
                    )
                  }
                >
                  ›
                </button>
              </div>
            </div>
            <div className="cal-weekdays">
              {WEEKDAYS.map((d) => (
                <span key={d}>{d}</span>
              ))}
            </div>
            <div className="cal-grid">
              {calendarCells.map((cell, i) =>
                cell ? (
                  <button
                    key={i}
                    type="button"
                    className={`cal-day ${
                      selectedDate &&
                      selectedDate.getDate() === cell.day &&
                      selectedDate.getMonth() === calCursor.getMonth() &&
                      selectedDate.getFullYear() === calCursor.getFullYear()
                        ? "is-selected"
                        : ""
                    }`}
                    onClick={() => pickDay(cell.day)}
                  >
                    {cell.day}
                  </button>
                ) : (
                  <span key={i} className="cal-day is-empty" />
                ),
              )}
            </div>
          </div>
        </div>
      )}

      {panel === "time" && (
        <div className="picker-sheet" role="dialog" aria-label="Choose time">
          <div className="owner-sheet-handle" />
          <div className="time-panel">
            <TimeWheel
              hour={hour}
              minute={minute}
              ampm={ampm}
              onHour={(h) => {
                setHour(h);
                syncTime(h, minute, ampm);
              }}
              onMinute={(m) => {
                setMinute(m);
                syncTime(hour, m, ampm);
              }}
              onAmpm={(v) => {
                setAmpm(v);
                syncTime(hour, minute, v);
              }}
            />
          </div>
        </div>
      )}

      {panel === "owner" && (
        <div className="owner-sheet" role="dialog" aria-label="Trailer owner">
          <div className="owner-sheet-handle" />
          <h3>Trailer Owner</h3>
          {OWNER_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              className={`owner-option ${owner === opt.value ? "is-active" : ""}`}
              onClick={() => selectOwner(opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
