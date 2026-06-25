"use client";

import { TOTAL_TILES } from "@/data/bingo";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

type MissionStatusProps = {
  completedCount: number;
  isHydrated: boolean;
  isComplete: boolean;
};

export function MissionStatus({
  completedCount,
  isHydrated,
  isComplete,
}: MissionStatusProps) {
  const progressPercent = (completedCount / TOTAL_TILES) * 100;

  return (
    <div
      className={cn(
        "terminal-panel space-y-3 rounded-lg border border-primary/40 p-4",
        isComplete && "border-accent/50"
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-xs font-semibold tracking-widest text-primary sm:text-sm">
          MISSION STATUS
        </span>
        <Badge
          variant="outline"
          className={cn(
            "border-primary/50 font-mono text-[10px] uppercase sm:text-xs",
            isComplete && "border-accent/60 text-accent"
          )}
        >
          {isComplete ? "Breach complete" : "Active"}
        </Badge>
      </div>

      <p className="font-mono text-sm text-foreground sm:text-base">
        Security Nodes Bypassed:{" "}
        <span className="text-accent">
          {isHydrated ? completedCount : "–"} / {TOTAL_TILES}
        </span>
      </p>

      <Progress
        value={isHydrated ? progressPercent : 0}
        className="h-1.5 bg-muted"
      />
    </div>
  );
}
