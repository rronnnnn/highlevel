"use client";

import { useState, type ReactNode } from "react";
import styles from "./visuals.module.css";

type ViewSwitchProps = {
  children: ReactNode;
  groupLabel: string;
  labels: [string, string];
  compact?: boolean;
};

export function ViewSwitch({ children, groupLabel, labels, compact = false }: ViewSwitchProps) {
  const [view, setView] = useState(0);

  return (
    <div className={compact ? styles.cardSwitch : styles.stageSwitch} data-view={view}>
      {children}
      <div className={styles.viewControls} role="group" aria-label={groupLabel}>
        {labels.map((label, index) => (
          <button
            type="button"
            key={label}
            aria-pressed={view === index}
            aria-label={compact ? label : undefined}
            onClick={() => setView(index)}
          >
            {compact ? <span aria-hidden="true">{index + 1}</span> : label}
          </button>
        ))}
      </div>
    </div>
  );
}
