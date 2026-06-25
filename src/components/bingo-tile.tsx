"use client";

import { useRef } from "react";
import { ShieldOff } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { BingoTile } from "@/data/bingo";
import { fireTileConfetti } from "@/lib/confetti";
import { cn } from "@/lib/utils";

type BingoTileCardProps = {
  tile: BingoTile;
  completed: boolean;
  disabled?: boolean;
  onToggle: (id: number) => boolean;
};

export function BingoTileCard({
  tile,
  completed,
  disabled = false,
  onToggle,
}: BingoTileCardProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleClick = () => {
    if (disabled) return;

    const justCompleted = onToggle(tile.id);

    if (justCompleted && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      fireTileConfetti({
        x: (rect.left + rect.width / 2) / window.innerWidth,
        y: (rect.top + rect.height / 2) / window.innerHeight,
      });
    }
  };

  return (
    <div className="perspective-[1000px] aspect-square w-full">
      <button
        ref={buttonRef}
        type="button"
        onClick={handleClick}
        disabled={disabled}
        aria-pressed={completed}
        aria-disabled={disabled}
        aria-label={`Node ${tile.id}: ${tile.challenge}. ${completed ? "Completed" : "Locked"}`}
        className={cn(
          "group relative h-full w-full transform-style-3d transition-transform duration-500 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          completed && "rotate-y-180",
          disabled && "cursor-not-allowed"
        )}
      >
        {/* Front — hacking challenge */}
        <div
          className={cn(
            "absolute inset-0 flex backface-hidden flex-col items-center justify-center rounded-lg border border-primary/60 bg-card p-2 text-center shadow-[0_0_12px_oklch(0.6726_0.2904_341.4084/0.35)] transition-shadow sm:p-3",
            !disabled && "group-hover:shadow-[0_0_20px_oklch(0.6726_0.2904_341.4084/0.55)]",
            completed && "border-accent/70"
          )}
        >
          <span className="absolute left-1.5 top-1.5 font-mono text-[8px] text-muted-foreground sm:left-2 sm:top-2 sm:text-[10px]">
            N{String(tile.id).padStart(2, "0")}
          </span>
          {completed && (
            <Badge
              variant="secondary"
              className="absolute right-1 top-1 border border-accent/40 bg-accent/20 px-1 py-0 text-[8px] text-accent sm:right-1.5 sm:top-1.5 sm:text-[10px]"
            >
              <ShieldOff className="mr-0.5 size-2.5 sm:size-3" aria-hidden />
              OK
            </Badge>
          )}
          <span className="text-[10px] font-medium leading-tight text-card-foreground sm:text-xs md:text-sm">
            {tile.challenge}
          </span>
        </div>

        {/* Back — challenge completed */}
        <div className="absolute inset-0 flex rotate-y-180 backface-hidden flex-col items-center justify-center rounded-lg border border-accent/70 bg-muted p-2 text-center shadow-[0_0_16px_oklch(0.8903_0.1739_171.2690/0.4)] sm:p-3">
          <span className="text-[10px] font-medium leading-tight text-accent sm:text-xs md:text-sm">
            Challenge completed
          </span>
        </div>
      </button>
    </div>
  );
}
