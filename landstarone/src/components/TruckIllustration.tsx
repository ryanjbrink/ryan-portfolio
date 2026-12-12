import { useEffect, useId, useState, type CSSProperties } from "react";

type Props = {
  /**
   * 0 = cab separated below trailer (ready to hook)
   * 1 = cab snapped into trailer (may slightly overshoot)
   */
  progress?: number;
  /** Spring settle after threshold — enables hitch overshoot transition */
  snapping?: boolean;
  /** Stroke-only black/white for scale comparison overlays */
  variant?: "solid" | "outline";
  /**
   * short = compressed to seat on the hitch (product UI)
   * full = natural trailer aspect so length reads true-to-scale
   */
  length?: "short" | "full";
  className?: string;
};

/** Scale vs Paper 122×236 so trailer stays visible in the phone frame */
const TRUCK_SCALE = 0.82;
/** How far the cab rises from its resting pad into the hitch */
const CAB_TRAVEL_PX = 72;
/** Clearance above the white sheet’s bottom edge (idle) */
const CAB_BOTTOM_PAD_PX = 28;
/** How far the trailer covers the fifth-wheel plate when hooked */
const HITCH_OVERLAP_PX = 52;
const CAB_WIDTH_PX = Math.round(122 * TRUCK_SCALE);
const CAB_HEIGHT_PX = Math.round(236 * TRUCK_SCALE);
/** Natural trailer height at cab width (Paper 122×400) */
const FULL_TRAILER_HEIGHT_PX = Math.round(CAB_WIDTH_PX * (400 / 122));

/** Light — Paper metal (cab charcoal, steel, white glass). */
const TRUCK_LIGHT = {
  cab: "#363A41",
  steel: "#B3BDCB",
  wheel: "#525B6B",
  glass: "#FFFFFF",
  crease: "#B3BDCB",
} as const;

/**
 * Dark — neutral charcoal cab on --ls-card (~#2e3034); steel accents
 * keep the silhouette readable. Outer edge is mid grey so the contour
 * reads on the card without a washed-steel halo or near-black melt.
 * Concrete hex only — no CSS vars on SVG fills.
 */
const TRUCK_DARK = {
  cab: "#141518",
  steel: "#9aa6b6",
  wheel: "#3a404c",
  glass: "#2a3038",
  crease: "#1e232b",
  /** Outer cab/hood contour against the dark card */
  edge: "#4a4e56",
} as const;

type TruckTone = typeof TRUCK_LIGHT | typeof TRUCK_DARK;

function readTruckPalette(): TruckTone {
  if (typeof document === "undefined") return TRUCK_LIGHT;
  return document.documentElement.classList.contains("dark")
    ? TRUCK_DARK
    : TRUCK_LIGHT;
}

/** Re-read when `html.dark` toggles (manual theme — matchMedia is not enough). */
function useTruckPalette(): TruckTone {
  const [tone, setTone] = useState<TruckTone>(readTruckPalette);

  useEffect(() => {
    const sync = () => setTone(readTruckPalette());
    sync();
    const root = document.documentElement;
    const mo = new MutationObserver(sync);
    mo.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);

  return tone;
}

/**
 * Top-down tractor + trailer from Paper Hook/drop.
 * Trailer length is sized so its bottom seats on the hitch when the cab
 * finishes its swipe; cab rests above the sheet edge, then rides up.
 */
export function TruckIllustration({
  progress = 0,
  snapping = false,
  variant = "solid",
  length = "short",
  className,
}: Props) {
  const uid = useId().replace(/:/g, "");
  const outline = variant === "outline";
  const full = length === "full";
  const p = Math.max(0, progress);
  // p=0 → padded above sheet edge; p≈1 → risen into the hitch (slight overshoot ok)
  const cabBottom = CAB_BOTTOM_PAD_PX + Math.min(1.06, p) * CAB_TRAVEL_PX;
  const tone = useTruckPalette();
  const darkMetal = tone === TRUCK_DARK;

  // Solid dark: charcoal + steel (light recipe lifted). Outline: overlay only.
  // Glass is #FFFFFF in light only — dark uses #2a3038 (never white).
  const fillSteel = outline ? "rgba(255,255,255,0.55)" : tone.steel;
  const fillDark = outline ? "rgba(255,255,255,0.55)" : tone.cab;
  const fillWheel = outline ? "none" : tone.wheel;
  const fillGlass = outline ? "none" : tone.glass;
  // Steel plate: darker wheel stroke. Cab/hood outer contour: light steel
  // in light mode; near-black navy edge in dark (not steel — avoids halo).
  // Crease for hood lines (dark #1e232b in dark, steel in light).
  const strokeSteel = outline ? "#111" : tone.wheel;
  const strokeLight = outline
    ? "#111"
    : darkMetal
      ? TRUCK_DARK.edge
      : tone.steel;
  const strokeAccent = outline ? "#111" : tone.crease;
  const strokeMain = outline ? "#111" : undefined;
  const outlineStroke = outline ? 2.75 : undefined;
  /* Dark-only edge weight so charcoal/steel bands separate; light keeps defaults */
  const solidStroke = !outline && darkMetal ? 1.25 : undefined;
  const accentStroke = outline ? 2 : darkMetal ? 1.5 : undefined;

  return (
    <div
      className={[
        "truck-stage",
        className ?? "",
        snapping ? "is-snapping" : "",
        outline ? "is-outline" : "",
        full ? "is-full-length" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      style={
        {
          "--cab-w": `${CAB_WIDTH_PX}px`,
          "--cab-h": `${CAB_HEIGHT_PX}px`,
          "--hitch-overlap": `${HITCH_OVERLAP_PX}px`,
          "--cab-travel": `${CAB_TRAVEL_PX}px`,
          "--cab-pad": `${CAB_BOTTOM_PAD_PX}px`,
          "--full-trailer-h": `${FULL_TRAILER_HEIGHT_PX}px`,
        } as CSSProperties
      }
      aria-hidden
    >
      <div className="truck-trailer">
        <svg
          viewBox="0 0 122 400"
          width="100%"
          height="100%"
          preserveAspectRatio={full ? "xMidYMax meet" : "none"}
        >
          <defs>
            <linearGradient id={`trailerGrad-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="color-mix(in srgb, var(--ls-blue) 65%, #fff)" />
              <stop offset="40%" stopColor="var(--ls-blue)" />
              <stop offset="100%" stopColor="var(--ls-blue-deep)" />
            </linearGradient>
            <linearGradient id={`trailerEdge-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0)" />
              <stop offset="70%" stopColor="rgba(255,255,255,0)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.28)" />
            </linearGradient>
          </defs>
          {outline ? (
            <rect
              x="2"
              y="2"
              width="118"
              height="396"
              rx="2"
              fill="rgba(255,255,255,0.55)"
              stroke="#111"
              strokeWidth="3.5"
            />
          ) : (
            <>
              <rect
                x="0"
                y="0"
                width="122"
                height="400"
                rx="2"
                fill={`url(#trailerGrad-${uid})`}
              />
              <rect
                x="0"
                y="0"
                width="122"
                height="400"
                rx="2"
                fill={`url(#trailerEdge-${uid})`}
              />
            </>
          )}
        </svg>
      </div>

      <div
        className="truck-cab"
        style={{
          bottom: cabBottom,
          transition: snapping
            ? "bottom 220ms cubic-bezier(0.22, 1.35, 0.36, 1)"
            : undefined,
        }}
      >
        <svg viewBox="0 0 122 236" width="100%" height="100%" preserveAspectRatio="xMidYMin meet">
          <g transform="matrix(1 0 0 1 15.5 0)">
            <g transform="matrix(0 1 -1 0 65.897 0)">
              <path
                d="M98.791 0H0V40.793H98.791V0Z"
                fillRule="evenodd"
                fill={fillSteel}
                stroke={strokeSteel}
                strokeWidth={outlineStroke ?? solidStroke}
              />
            </g>
            {[
              [91, 3.111],
              [20.397, 3.111],
              [20.397, 54.452],
              [91, 54.452],
              [80.017, 3.111],
              [9.414, 3.111],
              [9.414, 54.452],
              [80.017, 54.452],
            ].map(([x, y], i) => (
              <path
                key={i}
                transform={`matrix(0 1 -1 0 ${x} ${y})`}
                d="M3 0H40.561A3 3 0 0 1 43.561 3V6.414A3 3 0 0 1 40.561 9.414H3A3 3 0 0 1 0 6.414V3A3 3 0 0 1 3 0Z"
                fillRule="evenodd"
                fill={fillWheel}
                stroke={strokeMain}
                strokeWidth={outlineStroke}
              />
            ))}
          </g>

          <g transform="matrix(0 1 -1 0 122 112)">
            <path
              d="M0 11.731H11.625L16.275 17.205H46.5L49.6 12.513V0H54.25L55.8 3.128V7.821L52.7 9.385V12.513H105.4C120.125 13.295 124 31.282 124 31.282V89.154C121.675 107.923 105.4 109.487 105.4 109.487H52.7V112.615L55.8 114.179V118.872L54.25 122H49.6V109.487L46.5 104.795H16.275L11.625 110.269H0V11.731Z"
              fillRule="evenodd"
              fill={fillDark}
              stroke={strokeLight}
              strokeWidth={outlineStroke ?? solidStroke}
            />
          </g>

          <g transform="matrix(0 1 -1 0 111 72)">
            <path
              d="M0 0H59.588C59.588 0 94.412 50 59.588 100H0V85.156H12.382V17.969H0V0Z"
              fillRule="evenodd"
              fill={fillDark}
              stroke={strokeLight}
              strokeWidth={outlineStroke ?? solidStroke}
            />
          </g>

          <path
            transform="matrix(0 1 -1 0 107 214)"
            d="M0 0C0 0 18.72 6.4 17.971 16C17.971 16 11.992 12.277 8.986 9.6C6.002 6.943 0 0 0 0Z"
            fill={fillGlass}
            stroke={strokeMain}
            strokeWidth={outlineStroke}
          />
          <path
            transform="matrix(0 1 1 0 15 214)"
            d="M0 0C0 0 18.72 6.4 17.971 16C17.971 16 11.992 12.277 8.986 9.6C6.002 6.943 0 0 0 0Z"
            fill={fillGlass}
            stroke={strokeMain}
            strokeWidth={outlineStroke}
          />
          <path
            transform="matrix(0 1 -1 0 97 159)"
            d="M0.813 0C0.813 0 6.5 7.043 6.5 14.87V57.13C6.5 64.957 6.5 64.957 0 72C0 72 13 69.652 13 57.13V14.87C13 14.87 13 3.13 0.813 0Z"
            fill={fillGlass}
            stroke={strokeMain}
            strokeWidth={outlineStroke}
          />
          <g transform="matrix(0 1 -1 0 92 177)">
            <path
              d="M0 0L51 11.5"
              fill="none"
              stroke={strokeAccent}
              strokeWidth={accentStroke}
              strokeLinecap="round"
            />
          </g>
          <g transform="matrix(0 -1 -1 0 41.5 228)">
            <path
              d="M0 0L51 11.5"
              fill="none"
              stroke={strokeAccent}
              strokeWidth={accentStroke}
              strokeLinecap="round"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}
