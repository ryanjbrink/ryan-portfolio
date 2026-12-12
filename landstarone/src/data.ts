import type { TrailerEntry } from "./types";

export const INITIAL_ENTRIES: TrailerEntry[] = [
  {
    id: "1",
    trailerNumber: "0987654",
    freightBill: null,
    needsDrop: true,
    events: [
      {
        id: "1a",
        kind: "hook",
        at: "8/28/21, 5:00 AM",
        status: "pending",
      },
    ],
  },
  {
    id: "2",
    trailerNumber: "1234567",
    freightBill: null,
    needsDrop: false,
    events: [
      {
        id: "2a",
        kind: "hook",
        at: "8/26/21, 5:00 AM",
        status: "synced",
      },
      {
        id: "2b",
        kind: "drop",
        at: "8/25/21, 6:30 AM",
        status: "synced",
      },
    ],
  },
];

export const OWNER_OPTIONS = [
  { value: "landstar" as const, label: "Landstar" },
  { value: "third-party" as const, label: "Third Party" },
];

export function formatHookDate(date: Date): string {
  const m = date.getMonth() + 1;
  const d = date.getDate();
  const y = String(date.getFullYear()).slice(-2);
  let hours = date.getHours();
  const minutes = date.getMinutes();
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  const mins = String(minutes).padStart(2, "0");
  return `${m}/${d}/${y}, ${hours}:${mins}${ampm}`;
}

export function formatEntryDate(date: Date): string {
  const m = date.getMonth() + 1;
  const d = date.getDate();
  const y = String(date.getFullYear()).slice(-2);
  let hours = date.getHours();
  const minutes = date.getMinutes();
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  const mins = String(minutes).padStart(2, "0");
  return `${m}/${d}/${y}, ${hours}:${mins} ${ampm}`;
}
