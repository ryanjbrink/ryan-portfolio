import { useEffect, useRef } from "react";

type Props = {
  hour: number;
  minute: number;
  ampm: "AM" | "PM";
  onHour: (h: number) => void;
  onMinute: (m: number) => void;
  onAmpm: (v: "AM" | "PM") => void;
};

const HOURS = Array.from({ length: 12 }, (_, i) => i + 1);
const MINUTES = [0, 15, 30, 45];
const AMPM = ["AM", "PM"] as const;
const ITEM_H = 44;

function vibrateTick() {
  if (typeof navigator !== "undefined" && "vibrate" in navigator) {
    try {
      navigator.vibrate(6);
    } catch {
      /* ignore */
    }
  }
}

function WheelColumn<T extends string | number>({
  items,
  value,
  onChange,
  format = String,
  ariaLabel,
}: {
  items: readonly T[];
  value: T;
  onChange: (v: T) => void;
  format?: (v: T) => string;
  ariaLabel: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const index = Math.max(0, items.indexOf(value));
  const dragging = useRef(false);
  const startY = useRef(0);
  const startScroll = useRef(0);
  const moved = useRef(false);
  const ignoreSync = useRef(false);
  const lastTick = useRef(index);

  useEffect(() => {
    const el = ref.current;
    if (!el || ignoreSync.current || dragging.current) return;
    el.scrollTop = index * ITEM_H;
    lastTick.current = index;
  }, [index]);

  function commitFromScroll() {
    const el = ref.current;
    if (!el) return;
    const i = Math.round(el.scrollTop / ITEM_H);
    const clamped = Math.min(items.length - 1, Math.max(0, i));
    el.scrollTo({ top: clamped * ITEM_H, behavior: "smooth" });
    const next = items[clamped];
    if (next !== undefined && next !== value) {
      if (clamped !== lastTick.current) {
        lastTick.current = clamped;
        vibrateTick();
      }
      ignoreSync.current = true;
      onChange(next);
      queueMicrotask(() => {
        ignoreSync.current = false;
      });
    } else if (clamped !== lastTick.current) {
      lastTick.current = clamped;
      vibrateTick();
    }
  }

  function onPointerDown(e: React.PointerEvent) {
    const el = ref.current;
    if (!el) return;
    dragging.current = true;
    moved.current = false;
    startY.current = e.clientY;
    startScroll.current = el.scrollTop;
    el.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: React.PointerEvent) {
    if (!dragging.current) return;
    const el = ref.current;
    if (!el) return;
    const dy = startY.current - e.clientY;
    if (Math.abs(dy) > 3) moved.current = true;
    el.scrollTop = startScroll.current + dy;
    // Live tick as each row crosses the center
    const i = Math.round(el.scrollTop / ITEM_H);
    const clamped = Math.min(items.length - 1, Math.max(0, i));
    if (clamped !== lastTick.current) {
      lastTick.current = clamped;
      vibrateTick();
    }
  }

  function onPointerUp() {
    if (!dragging.current) return;
    dragging.current = false;
    commitFromScroll();
  }

  function onWheel(e: React.WheelEvent) {
    e.preventDefault();
    const el = ref.current;
    if (!el) return;
    el.scrollTop += e.deltaY;
    const i = Math.round(el.scrollTop / ITEM_H);
    const clamped = Math.min(items.length - 1, Math.max(0, i));
    if (clamped !== lastTick.current) {
      lastTick.current = clamped;
      vibrateTick();
    }
    window.clearTimeout((el as HTMLDivElement & { _snap?: number })._snap);
    (el as HTMLDivElement & { _snap?: number })._snap = window.setTimeout(
      commitFromScroll,
      60,
    );
  }

  return (
    <div className="time-wheel-col" aria-label={ariaLabel} role="listbox">
      <div
        className="time-wheel-scroll"
        ref={ref}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onWheel={onWheel}
      >
        <div className="time-wheel-spacer" aria-hidden />
        {items.map((item) => (
          <button
            key={String(item)}
            type="button"
            role="option"
            aria-selected={item === value}
            className={`time-wheel-item ${item === value ? "is-active" : ""}`}
            onClick={() => {
              if (moved.current) return;
              ignoreSync.current = true;
              lastTick.current = items.indexOf(item);
              vibrateTick();
              onChange(item);
              ref.current?.scrollTo({
                top: items.indexOf(item) * ITEM_H,
                behavior: "smooth",
              });
              queueMicrotask(() => {
                ignoreSync.current = false;
              });
            }}
          >
            {format(item)}
          </button>
        ))}
        <div className="time-wheel-spacer" aria-hidden />
      </div>
    </div>
  );
}

export function TimeWheel({
  hour,
  minute,
  ampm,
  onHour,
  onMinute,
  onAmpm,
}: Props) {
  return (
    <div className="time-wheel" role="group" aria-label="Time">
      <div className="time-wheel-highlight" aria-hidden />
      <WheelColumn
        items={HOURS}
        value={hour}
        onChange={onHour}
        ariaLabel="Hour"
      />
      <span className="time-wheel-colon" aria-hidden>
        :
      </span>
      <WheelColumn
        items={MINUTES}
        value={minute}
        onChange={onMinute}
        format={(m) => String(m).padStart(2, "0")}
        ariaLabel="Minute"
      />
      <WheelColumn
        items={AMPM}
        value={ampm}
        onChange={onAmpm}
        ariaLabel="AM or PM"
      />
    </div>
  );
}
