import { formatEntryDate } from "../data";
import { DropBanner } from "../components/DropBanner";
import { CalendarIcon, EditIcon } from "../components/Icons";
import "./ReviewHook.css";
import "./ReviewCardShot.css";

/** Standalone trailer-details card for the case-study (no phone, no fade). */
export function ReviewCardShot({
  trailerNumber,
  dropTrailer,
  at,
}: {
  trailerNumber: string;
  dropTrailer: string;
  at: Date;
}) {
  const spaced = trailerNumber.split("").join("\u2009");

  return (
    <div className="review-card-shot">
      <div className="review-card">
        <div className="review-card-top">
          <h2>Hooking Trailer</h2>
          <span className="edit-btn" aria-hidden>
            <EditIcon />
          </span>
        </div>
        <p className="entry-sub">No Freight Bill</p>
        <p className="review-trailer">{spaced}</p>
        <DropBanner trailerNumber={dropTrailer} />
        <div className="review-when">
          <span className="review-when-icon" aria-hidden>
            <CalendarIcon size={20} />
          </span>
          <span>{formatEntryDate(at)}</span>
        </div>
      </div>
    </div>
  );
}
