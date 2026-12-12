import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { formatEntryDate, INITIAL_ENTRIES } from "./data";
import {
  EMPTY_DRAFT,
  type HookDraft,
  type Screen,
  type TrailerEntry,
  type TrailerOwner,
} from "./types";
import { DualPhones } from "./screens/DualPhones";
import { ErrorStates } from "./screens/ErrorStates";
import { HookDropList } from "./screens/HookDropList";
import { LoadSearch } from "./screens/LoadSearch";
import { NewHook, type Panel } from "./screens/NewHook";
import { PendingSync } from "./screens/PendingSync";
import { ReviewCardShot } from "./screens/ReviewCardShot";
import { ReviewHook, type Phase } from "./screens/ReviewHook";
import { SmartConnection, SmartScan } from "./screens/SmartScan";
import { TpmMap } from "./screens/TpmMap";

const SHOT_MESSAGE = "landstarone-shot";

/** Map live app state → case-study simulator step ids. */
function deriveProgressShot(
  screen: Screen | { name: "special"; kind: string },
  draft: HookDraft,
  panel: Panel,
  phase: Phase,
): string {
  if (screen.name === "list") return "list";
  if (screen.name === "review") {
    return phase === "ready" ? "review" : "success";
  }
  if (screen.name !== "new-hook") return "list";

  if (panel === "owner") return "legal";
  const trailer = draft.trailerNumber.trim();
  if (!trailer) return "type";
  if (panel === "keypad" || panel === "letters") return "type";
  return "legal";
}

function postProgressShot(shot: string) {
  const message = { type: SHOT_MESSAGE, shot };
  try {
    window.parent.postMessage(message, "*");
  } catch {
    /* ignore */
  }
}

type FrameMode = "phone" | "panel" | "dual" | "card";

type ShotBoot = {
  screen: Screen | { name: "special"; kind: string };
  draft: HookDraft;
  success?: boolean;
  frame: FrameMode;
  /** Open a NewHook sheet on boot (case-study framing). */
  initialPanel?: "none" | "keypad" | "letters" | "calendar" | "time" | "owner";
};

const SHOT_AT = new Date(2022, 3, 3, 10, 0);

function draftOf(
  trailerNumber: string,
  owner: TrailerOwner = "landstar",
  acknowledged = true,
): HookDraft {
  return {
    trailerNumber,
    at: SHOT_AT,
    owner,
    acknowledged,
  };
}

/** Case-study framing: ?shot=list|type|new-hook|legal|review|success|loads|tpm|errors|smart-hook|… */
function bootFromUrl(): ShotBoot {
  const params = new URLSearchParams(location.search);
  const shot = params.get("shot") || "list";

  switch (shot) {
    case "type":
      return {
        screen: { name: "new-hook" },
        draft: draftOf("", null, false),
        frame: "phone",
      };
    case "new-hook":
      return {
        screen: { name: "new-hook" },
        draft: draftOf("1234567"),
        frame: "phone",
      };
    case "legal":
    case "owner":
      return {
        screen: { name: "new-hook" },
        /* Numeric trailer → owner picker (not Landstar-format ack). Sheet open. */
        draft: draftOf("1234567", null, false),
        frame: "phone",
        initialPanel: "owner",
      };
    case "calendar":
    case "datetime":
      return {
        screen: { name: "new-hook" },
        draft: draftOf("1234567"),
        frame: "phone",
        initialPanel: "calendar",
      };
    case "review":
    case "review-scale":
    case "decisions":
      return {
        screen: {
          name: "review",
          trailerNumber: "1234567",
          at: SHOT_AT,
          dropTrailer: "0987654",
        },
        draft: draftOf("1234567"),
        frame: "phone",
      };
    case "drop":
    case "review-card":
      return {
        screen: { name: "special", kind: "review-card" },
        draft: draftOf("1234567"),
        frame: "card",
      };
    case "success":
      return {
        screen: {
          name: "review",
          trailerNumber: "1234567",
          at: SHOT_AT,
          dropTrailer: "0987654",
        },
        draft: draftOf("1234567"),
        success: true,
        frame: "phone",
      };
    case "loads":
    case "problem":
      return {
        screen: { name: "special", kind: "loads" },
        draft: EMPTY_DRAFT,
        frame: "phone",
      };
    case "tpm":
      return {
        screen: { name: "special", kind: "tpm" },
        draft: EMPTY_DRAFT,
        frame: "panel",
      };
    case "error-duplicate":
      return {
        screen: { name: "special", kind: "error-duplicate" },
        draft: EMPTY_DRAFT,
        frame: "phone",
      };
    case "error-sync":
    case "pending-sync":
      return {
        screen: { name: "special", kind: "pending-sync" },
        draft: EMPTY_DRAFT,
        frame: "phone",
      };
    case "errors":
      return {
        screen: { name: "special", kind: "errors" },
        draft: EMPTY_DRAFT,
        frame: "dual",
      };
    case "smart-scan":
      return {
        screen: { name: "special", kind: "smart-scan" },
        draft: EMPTY_DRAFT,
        frame: "phone",
      };
    case "connection":
      return {
        screen: { name: "special", kind: "connection" },
        draft: EMPTY_DRAFT,
        frame: "phone",
      };
    case "smart-hook":
      return {
        screen: { name: "special", kind: "smart-hook" },
        draft: EMPTY_DRAFT,
        frame: "phone",
      };
    case "context":
    case "list":
    default:
      return { screen: { name: "list" }, draft: EMPTY_DRAFT, frame: "phone" };
  }
}

export default function App() {
  const boot = useMemo(() => bootFromUrl(), []);
  const params = useMemo(() => new URLSearchParams(location.search), []);
  const embed = params.get("embed") === "1";
  const align = params.get("align");
  const fade = params.get("fade");
  const crop = params.get("crop");

  if (embed) document.documentElement.classList.add("embed");
  if (params.get("theme") === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
  if (boot.frame === "panel") document.documentElement.classList.add("panel-shot");
  if (boot.frame === "dual") document.documentElement.classList.add("dual-shot");
  if (boot.frame === "card") document.documentElement.classList.add("card-shot");
  if (align === "left" || align === "right") {
    document.documentElement.classList.add(`align-${align}`);
  }
  if (
    fade === "bottom" ||
    fade === "top" ||
    fade === "sink" ||
    fade === "picker"
  ) {
    document.documentElement.classList.add(`fade-${fade}`);
  }
  if (crop === "bottom" || crop === "top") {
    document.documentElement.classList.add(`crop-${crop}`);
  }
  if (params.get("fill") === "1") {
    document.documentElement.classList.add("phone-fill");
  }

  const [entries, setEntries] = useState<TrailerEntry[]>(INITIAL_ENTRIES);
  const [screen, setScreen] = useState<Screen | { name: "special"; kind: string }>(
    boot.screen,
  );
  const [draft, setDraft] = useState<HookDraft>(boot.draft);
  const [hookPanel, setHookPanel] = useState<Panel>(() => {
    if (boot.initialPanel) return boot.initialPanel;
    if (boot.screen.name === "new-hook" && !boot.draft.trailerNumber) return "keypad";
    return "none";
  });
  const [reviewPhase, setReviewPhase] = useState<Phase>(
    boot.success ? "confirmed" : "ready",
  );

  const onHookPanelChange = useCallback((panel: Panel) => {
    setHookPanel(panel);
  }, []);
  const onReviewPhaseChange = useCallback((phase: Phase) => {
    setReviewPhase(phase);
  }, []);

  useEffect(() => {
    if (!embed) return;
    postProgressShot(deriveProgressShot(screen, draft, hookPanel, reviewPhase));
  }, [embed, screen, draft, hookPanel, reviewPhase]);

  const activeTrailer = useMemo(
    () => entries.find((e) => e.needsDrop)?.trailerNumber,
    [entries],
  );

  function completeHook(trailerNumber: string, at: Date) {
    const when = formatEntryDate(at);
    setEntries((prev) => {
      const dropped = prev.map((entry) => {
        if (!entry.needsDrop) return entry;
        return {
          ...entry,
          needsDrop: false,
          events: [
            ...entry.events,
            {
              id: `${entry.id}-drop-${Date.now()}`,
              kind: "drop" as const,
              at: when,
              status: "pending" as const,
            },
          ],
        };
      });

      return [
        {
          id: `hook-${Date.now()}`,
          trailerNumber,
          freightBill: null,
          needsDrop: true,
          events: [
            {
              id: `hook-ev-${Date.now()}`,
              kind: "hook",
              at: when,
              status: "pending" as const,
            },
          ],
        },
        ...dropped,
      ];
    });
  }

  function dropTrailer(entry: TrailerEntry) {
    const when = formatEntryDate(new Date());
    setEntries((prev) =>
      prev.map((e) =>
        e.id === entry.id
          ? {
              ...e,
              needsDrop: false,
              events: [
                ...e.events,
                {
                  id: `${e.id}-drop-${Date.now()}`,
                  kind: "drop" as const,
                  at: when,
                  status: "pending" as const,
                },
              ],
            }
          : e,
      ),
    );
  }

  let content: ReactNode;

  if (screen.name === "special") {
    switch (screen.kind) {
      case "loads":
        content = <LoadSearch />;
        break;
      case "tpm":
        content = <TpmMap />;
        break;
      case "error-duplicate":
        content = <ErrorStates variant="duplicate" />;
        break;
      case "error-sync":
      case "pending-sync":
        content = <PendingSync />;
        break;
      case "errors":
        content = (
          <DualPhones
            leftLabel="Same trailer"
            rightLabel="Pending sync"
            left={<ErrorStates variant="duplicate" />}
            right={<PendingSync />}
          />
        );
        break;
      case "smart-scan":
        content = <SmartScan />;
        break;
      case "connection":
        content = <SmartConnection />;
        break;
      case "smart-hook":
        content = <SmartConnection />;
        break;
      case "review-card":
        content = (
          <ReviewCardShot
            trailerNumber="1234567"
            dropTrailer="0987654"
            at={SHOT_AT}
          />
        );
        break;
      default:
        content = <LoadSearch />;
    }
  } else {
    switch (screen.name) {
      case "list":
        content = (
          <HookDropList
            entries={entries}
            onNewHook={() => {
              setDraft(EMPTY_DRAFT);
              setHookPanel("keypad");
              setReviewPhase("ready");
              setScreen({ name: "new-hook" });
            }}
            onDropTrailer={dropTrailer}
          />
        );
        break;
      case "new-hook":
        content = (
          <NewHook
            activeTrailer={activeTrailer}
            draft={draft}
            initialPanel={boot.initialPanel}
            onDraftChange={setDraft}
            onPanelChange={onHookPanelChange}
            onBack={() => {
              setDraft(EMPTY_DRAFT);
              setHookPanel("none");
              setScreen({ name: "list" });
            }}
            onReview={({ trailerNumber, at }) => {
              setReviewPhase("ready");
              setScreen({
                name: "review",
                trailerNumber,
                at,
                dropTrailer: activeTrailer,
              });
            }}
          />
        );
        break;
      case "review":
        content = (
          <ReviewHook
            trailerNumber={screen.trailerNumber}
            at={screen.at}
            dropTrailer={screen.dropTrailer}
            initialPhase={boot.success ? "confirmed" : "ready"}
            onPhaseChange={onReviewPhaseChange}
            onBack={() => setScreen({ name: "new-hook" })}
            onEdit={() => setScreen({ name: "new-hook" })}
            onConfirm={() => {
              completeHook(screen.trailerNumber, screen.at);
              setDraft(EMPTY_DRAFT);
            }}
            onDone={() => {
              setReviewPhase("ready");
              setScreen({ name: "list" });
            }}
          />
        );
        break;
    }
  }

  if (boot.frame === "panel" || boot.frame === "dual" || boot.frame === "card") {
    return (
      <div className={`shot-stage shot-stage--${boot.frame}`}>
        {content}
      </div>
    );
  }

  return (
    <div className="phone-stage">
      <div className="phone-bezel" aria-hidden={false}>
        <div className="phone-island" aria-hidden />
        <div className="app-shell">{content}</div>
        <div className="phone-home" aria-hidden />
      </div>
    </div>
  );
}
