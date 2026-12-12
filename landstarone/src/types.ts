export type SyncStatus = "pending" | "synced";

export type HookEvent = {
  id: string;
  kind: "hook" | "drop";
  at: string;
  status: SyncStatus;
};

export type TrailerEntry = {
  id: string;
  trailerNumber: string;
  freightBill: string | null;
  events: HookEvent[];
  /** True when hooked and awaiting drop */
  needsDrop: boolean;
};

export type TrailerOwner = "landstar" | "third-party" | null;

export type HookDraft = {
  trailerNumber: string;
  at: Date | null;
  owner: TrailerOwner;
  acknowledged: boolean;
};

export type Screen =
  | { name: "list" }
  | { name: "new-hook" }
  | { name: "review"; trailerNumber: string; at: Date; dropTrailer?: string };

export const EMPTY_DRAFT: HookDraft = {
  trailerNumber: "",
  at: null,
  owner: null,
  acknowledged: false,
};
