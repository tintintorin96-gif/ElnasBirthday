"use client";

import { BINGO_TILES } from "@/data/bingo";
import { useBingoProgress } from "@/hooks/use-bingo-progress";
import { fireGrandFinale } from "@/lib/confetti";
import { useEffect, useRef } from "react";

import { BingoTileCard } from "@/components/bingo-tile";
import { MissionComplete } from "@/components/mission-complete";
import { MissionStatus } from "@/components/mission-status";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function BingoBoard() {
  const {
    completedIds,
    completedCount,
    isComplete,
    isHydrated,
    toggleTile,
    resetProgress,
  } = useBingoProgress();

  const hasFiredFinale = useRef(false);

  useEffect(() => {
    if (isComplete && isHydrated && !hasFiredFinale.current) {
      hasFiredFinale.current = true;
      fireGrandFinale();
    }

    if (!isComplete) {
      hasFiredFinale.current = false;
    }
  }, [isComplete, isHydrated]);

  const handleReset = () => {
    if (
      window.confirm(
        "Återställ missionen? Alla bypassade noder och framsteg raderas."
      )
    ) {
      sessionStorage.removeItem("elna-mission-seen");
      resetProgress();
    }
  };

  const missionLocked = isComplete && isHydrated;

  return (
    <div className="relative mx-auto flex w-full max-w-lg flex-col gap-6 px-4 py-8 sm:max-w-xl sm:px-6">
      <header className="terminal-panel space-y-3 rounded-lg border border-primary/30 p-5 text-center">
        <p className="font-mono text-[10px] tracking-[0.3em] text-muted-foreground uppercase sm:text-xs">
          Classified Operation // Birthday Protocol
        </p>
        <h1 className="neon-heading text-4xl font-bold tracking-tight text-primary sm:text-5xl">
          Elna 29 år!
        </h1>
        <p className="font-mono text-xs text-muted-foreground sm:text-sm">
          Bypass all security nodes to decrypt the final payload
        </p>
      </header>

      <MissionStatus
        completedCount={completedCount}
        isHydrated={isHydrated}
        isComplete={missionLocked}
      />

      <div className="relative min-h-[280px]">
        <div
          className={cn(
            "transition-all duration-700 ease-out",
            missionLocked && "pointer-events-none scale-[0.97] opacity-35 blur-[0.5px]"
          )}
        >
          <p className="mb-3 font-mono text-[10px] tracking-widest text-muted-foreground uppercase sm:text-xs">
            Security Node Grid
          </p>
          <div className="grid grid-cols-4 gap-2 sm:gap-3">
            {BINGO_TILES.map((tile) => (
              <BingoTileCard
                key={tile.id}
                tile={tile}
                completed={completedIds.has(tile.id)}
                disabled={missionLocked}
                onToggle={toggleTile}
              />
            ))}
          </div>
        </div>

        {missionLocked && (
          <div className="absolute inset-0 flex items-start justify-center pt-2 sm:pt-4">
            <MissionComplete visible onReset={handleReset} />
          </div>
        )}
      </div>

      {!missionLocked && (
        <div className="flex justify-center pt-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleReset}
            className="text-xs text-muted-foreground hover:text-foreground"
          >
            Återställ mission
          </Button>
        </div>
      )}
    </div>
  );
}
