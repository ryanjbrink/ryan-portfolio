import type { ReactNode } from "react";
import "./DualPhones.css";

type Props = {
  left: ReactNode;
  right: ReactNode;
  leftLabel?: string;
  rightLabel?: string;
};

export function DualPhones({ left, right, leftLabel, rightLabel }: Props) {
  return (
    <div className="dual-stage">
      <figure className="dual-phone">
        {leftLabel ? <figcaption>{leftLabel}</figcaption> : null}
        <div className="dual-bezel">
          <div className="dual-island" aria-hidden />
          <div className="dual-shell">{left}</div>
          <div className="dual-home" aria-hidden />
        </div>
      </figure>
      <figure className="dual-phone">
        {rightLabel ? <figcaption>{rightLabel}</figcaption> : null}
        <div className="dual-bezel">
          <div className="dual-island" aria-hidden />
          <div className="dual-shell">{right}</div>
          <div className="dual-home" aria-hidden />
        </div>
      </figure>
    </div>
  );
}
