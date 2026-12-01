import React from "react";
import { cn } from "@/lib/utils";

export type CrossedTapeTheme = "ink-paper" | "paper-ink";

export interface CrossedMarqueePairProps {
  topItems: string[];
  bottomItems: string[];
  theme?: CrossedTapeTheme;
  className?: string;
}

function TapeTrack({
  items,
  direction,
}: {
  items: string[];
  direction: "left" | "right";
}) {
  const repeated = [...items, ...items, ...items];
  return (
    <div className="tape__scrub">
      <div
        className={cn(
          "tape__track",
          direction === "left" ? "tape__track--left" : "tape__track--right"
        )}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="inline-flex shrink-0 items-center">
            {repeated.map((item, idx) => (
              <span
                key={`${copy}-${idx}-${item}`}
                className="inline-flex items-center"
              >
                <span>{item}</span>
                <span aria-hidden="true" className="tape__sep">
                  ✦
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function CrossedMarqueePair({
  topItems,
  bottomItems,
  theme = "ink-paper",
  className,
}: CrossedMarqueePairProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "tapes",
        theme === "ink-paper" ? "tapes--ink-paper" : "tapes--paper-ink",
        className
      )}
    >
      {/* Back ribbon (-2.4deg): black in ink-paper, paper in paper-ink */}
      <div className="tape tape--a">
        <TapeTrack items={topItems} direction="left" />
      </div>
      {/* Front crossing ribbon (+2deg): paper in ink-paper, crimson accent in paper-ink */}
      <div className="tape tape--b">
        <TapeTrack items={bottomItems} direction="right" />
      </div>
    </div>
  );
}
