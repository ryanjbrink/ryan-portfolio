import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { formatEntryDate } from "../data";
import { DropBanner } from "../components/DropBanner";
import { TruckIllustration } from "../components/TruckIllustration";
import {
  BackIcon,
  CalendarIcon,
  ChevronUpIcon,
  EditIcon,
  SuccessCheckIcon,
} from "../components/Icons";
import "./ReviewHook.css";

export type Phase = "ready" | "snapping" | "exiting" | "confirmed";

type Props = {
  trailerNumber: string;
  at: Date;
  dropTrailer?: string;
  /** Case-study shot: jump straight to the success screen */
  initialPhase?: Phase;
  onBack: () => void;
  onEdit: () => void;
  onConfirm: () => void;
  onDone: () => void;
  /** Case-study simulator: report swipe/success phase for step sync. */
  onPhaseChange?: (phase: Phase) => void;
};

const SWIPE_THRESHOLD = 36;
const SNAP_DISTANCE = 56;
const MAX_DRAG = 140;

function vibrate(pattern: number | number[]) {
  if (typeof navigator !== "undefined" && "vibrate" in navigator) {
    try {
      navigator.vibrate(pattern);
    } catch {
      /* ignore */
    }
  }
}

/** Soft overshoot toward the hitch as progress nears 1 */
function springProgress(t: number) {
  const p = Math.min(1, Math.max(0, t));
  // ease-out back-ish: slightly past 1 then settle visually via cab CSS
  return p + Math.sin(p * Math.PI) * 0.045 * p;
}

export function ReviewHook({
  trailerNumber,
  at,
  dropTrailer,
  initialPhase = "ready",
  onBack,
  onEdit,
  onConfirm,
  onDone,
  onPhaseChange,
}: Props) {
  const [phase, setPhase] = useState<Phase>(initialPhase);
  const [dragY, setDragY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [settling, setSettling] = useState(false);

  const startYRef = useRef(0);
  const currentYRef = useRef(0);
  const triggeredRef = useRef(false);
  const movedRef = useRef(false);
  const hitchFiredRef = useRef(false);

  useEffect(() => {
    onPhaseChange?.(phase);
  }, [phase, onPhaseChange]);

  const triggerConfirmation = useCallback(() => {
    if (triggeredRef.current || phase === "confirmed") return;
    triggeredRef.current = true;
    hitchFiredRef.current = true;

    setSettling(false);
    setIsDragging(false);
    setPhase("snapping");
    setDragY(-SNAP_DISTANCE);
    vibrate(12); // hitch contact
    onConfirm();

    window.setTimeout(() => vibrate([40, 24, 55]), 90); // snap settle
    window.setTimeout(() => setPhase("exiting"), 180);
    window.setTimeout(() => {
      setPhase("confirmed");
      vibrate([80, 40, 90]);
    }, 520);
  }, [onConfirm, phase]);

  const onPointerDown = (e: React.PointerEvent) => {
    if (phase !== "ready") return;
    e.preventDefault();
    movedRef.current = false;
    hitchFiredRef.current = false;
    setSettling(false);
    startYRef.current = e.clientY;
    currentYRef.current = e.clientY;
    setIsDragging(true);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!isDragging || phase !== "ready") return;
    currentYRef.current = e.clientY;
    const deltaY = startYRef.current - currentYRef.current;
    if (Math.abs(deltaY) > 4) movedRef.current = true;
    if (deltaY > 0) {
      const next = -Math.min(deltaY, MAX_DRAG);
      setDragY(next);
      // Light tick as hitch approaches
      if (!hitchFiredRef.current && deltaY >= SWIPE_THRESHOLD * 0.85) {
        hitchFiredRef.current = true;
        vibrate(8);
      }
    } else {
      setDragY(0);
    }
  };

  const onPointerUp = () => {
    if (!isDragging || phase !== "ready") return;
    setIsDragging(false);
    const deltaY = startYRef.current - currentYRef.current;
    if (deltaY >= SWIPE_THRESHOLD) {
      triggerConfirmation();
    } else {
      // Rubber-band settle back
      setSettling(true);
      setDragY(0);
    }
  };

  useEffect(() => {
    if (!settling) return;
    const id = window.setTimeout(() => setSettling(false), 280);
    return () => window.clearTimeout(id);
  }, [settling]);

  const lift =
    phase === "snapping" || phase === "exiting"
      ? -SNAP_DISTANCE
      : isDragging || settling
        ? dragY
        : 0;

  const rawProgress = Math.min(1, Math.max(0, -lift / MAX_DRAG));
  const hitchProgress =
    phase === "snapping" || phase === "exiting"
      ? springProgress(1)
      : springProgress(rawProgress);

  const swipeDarken =
    phase === "snapping" || phase === "exiting" ? 1 : rawProgress;

  // Sheet lifts with the gesture, then flies away as one continuous motion
  const sheetLift =
    phase === "exiting"
      ? "-110%"
      : phase === "snapping"
        ? `${Math.min(0, -SNAP_DISTANCE * 0.42)}px`
        : `${Math.min(0, lift * 0.42)}px`;

  const spaced = trailerNumber.split("").join("\u2009");

  return (
    <div className={`screen review-screen phase-${phase}`}>
      <div
        className="review-underlay"
        style={
          {
            ["--swipe-t"]: swipeDarken,
            transition: isDragging
              ? "none"
              : "background-color 220ms cubic-bezier(0.22, 1, 0.36, 1)",
          } as CSSProperties
        }
      >
        {phase !== "confirmed" && (
          <div
            className={`swipe-prompt ${phase === "ready" && !isDragging ? "is-idle" : ""}`}
            role="button"
            tabIndex={0}
            aria-label="Swipe up to confirm hook"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onClick={() => {
              if (phase !== "ready" || movedRef.current) return;
              triggerConfirmation();
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                triggerConfirmation();
              }
            }}
          >
            <span className="swipe-chevron" aria-hidden>
              <ChevronUpIcon size={26} />
            </span>
            <span
              className="swipe-label"
              style={{ opacity: 1 - swipeDarken * 0.4 }}
            >
              Swipe up to confirm
            </span>
          </div>
        )}

        {phase === "confirmed" && (
          <div className="success-reveal">
            <header className="success-nav">
              <h1>Hook Successful!</h1>
            </header>
            <div className="success-body">
              <div className="success-check">
                <SuccessCheckIcon />
              </div>
              <p className="success-copy">
                Thank you for hooking up your trailer. Safe travels, and please
                remember to unhook at your destination.
              </p>
            </div>
            <div className="success-footer">
              <button className="success-done" type="button" onClick={onDone}>
                Done
              </button>
            </div>
          </div>
        )}
      </div>

      {phase !== "confirmed" && (
        <div
          className={`review-sheet ${phase === "exiting" ? "is-exiting" : ""} ${
            settling ? "is-settling" : ""
          }`}
          style={{
            transform: `translateY(${sheetLift})`,
            transition: isDragging
              ? "none"
              : phase === "exiting"
                ? "transform 380ms cubic-bezier(0.32, 0.72, 0, 1)"
                : settling
                  ? "transform 280ms cubic-bezier(0.34, 1.4, 0.64, 1)"
                  : phase === "snapping"
                    ? "transform 180ms cubic-bezier(0.22, 1.2, 0.36, 1)"
                    : "transform 200ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <header className="nav-bar">
            <button
              className="nav-back"
              type="button"
              aria-label="Back"
              onClick={onBack}
              disabled={phase !== "ready"}
            >
              <BackIcon />
            </button>
            <h1>Hook Trailer</h1>
            <span />
          </header>

          <div className="review-sheet-body">
            <div className="review-card">
              <div className="review-card-top">
                <h2>Hooking Trailer</h2>
                <button
                  className="edit-btn"
                  type="button"
                  aria-label="Edit"
                  onClick={onEdit}
                  disabled={phase !== "ready"}
                >
                  <EditIcon />
                </button>
              </div>
              <p className="entry-sub">No Freight Bill</p>
              <p className="review-trailer">{spaced}</p>
              {dropTrailer && <DropBanner trailerNumber={dropTrailer} />}
              <div className="review-when">
                <span className="review-when-icon" aria-hidden>
                  <CalendarIcon size={20} />
                </span>
                <span>{formatEntryDate(at)}</span>
              </div>
            </div>

            <div className="review-art">
              <div className="review-fade" aria-hidden />
              <TruckIllustration
                progress={hitchProgress}
                snapping={phase === "snapping"}
                className="review-truck"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
