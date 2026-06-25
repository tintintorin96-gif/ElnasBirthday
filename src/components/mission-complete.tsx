"use client";

import { FINAL_GIFT_MESSAGE, TOTAL_TILES } from "@/data/bingo";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

const DECRYPTION_MS = 2800;
const TYPEWRITER_MS = 38;
const SESSION_KEY = "elna-mission-seen";

type Phase = "decrypting" | "typewriter" | "done";

function getInitialPhase(): Phase {
  if (
    typeof window !== "undefined" &&
    sessionStorage.getItem(SESSION_KEY) === "true"
  ) {
    return "done";
  }
  return "decrypting";
}

type MissionCompleteProps = {
  visible: boolean;
  onReset: () => void;
};

export function MissionComplete({ visible, onReset }: MissionCompleteProps) {
  const alreadySeen =
    typeof window !== "undefined" &&
    sessionStorage.getItem(SESSION_KEY) === "true";

  const [phase, setPhase] = useState<Phase>(getInitialPhase);
  const [progress, setProgress] = useState(alreadySeen ? 100 : 0);
  const [typedTitle, setTypedTitle] = useState(
    alreadySeen ? FINAL_GIFT_MESSAGE.title : ""
  );
  const [typedSubtitle, setTypedSubtitle] = useState(
    alreadySeen ? FINAL_GIFT_MESSAGE.subtitle : ""
  );

  useEffect(() => {
    if (!visible || phase !== "decrypting") return;

    const start = Date.now();
    let frame = 0;

    const tick = () => {
      const elapsed = Date.now() - start;
      const next = Math.min(100, Math.round((elapsed / DECRYPTION_MS) * 100));
      setProgress(next);

      if (elapsed < DECRYPTION_MS) {
        frame = requestAnimationFrame(tick);
      } else {
        setPhase("typewriter");
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [visible, phase]);

  useEffect(() => {
    if (phase !== "typewriter") return;

    const title = FINAL_GIFT_MESSAGE.title;
    const subtitle = FINAL_GIFT_MESSAGE.subtitle;
    let titleIndex = 0;
    let subtitleIndex = 0;
    let onTitle = true;

    const interval = setInterval(() => {
      if (onTitle) {
        titleIndex += 1;
        setTypedTitle(title.slice(0, titleIndex));

        if (titleIndex >= title.length) {
          onTitle = false;
        }
        return;
      }

      subtitleIndex += 1;
      setTypedSubtitle(subtitle.slice(0, subtitleIndex));

      if (subtitleIndex >= subtitle.length) {
        clearInterval(interval);
        setPhase("done");
        sessionStorage.setItem(SESSION_KEY, "true");
      }
    }, TYPEWRITER_MS);

    return () => clearInterval(interval);
  }, [phase]);

  if (!visible) return null;

  return (
    <div className="mission-complete-overlay animate-in fade-in duration-500">
      {phase === "decrypting" && (
        <div className="terminal-panel w-full max-w-md rounded-lg border border-accent/50 p-5 shadow-[0_0_40px_oklch(0.8903_0.1739_171.2690/0.25)] sm:p-6">
          <p className="font-mono text-sm text-accent sm:text-base">
            Decrypting...
            <span className="terminal-cursor ml-0.5 inline-block">_</span>
          </p>

          <div className="mt-4 font-mono text-xs text-muted-foreground sm:text-sm">
            <span className="text-primary">
              {"█".repeat(Math.round((progress / 100) * TOTAL_TILES))}
            </span>
            <span className="text-muted-foreground/40">
              {"░".repeat(TOTAL_TILES - Math.round((progress / 100) * TOTAL_TILES))}
            </span>
            <span className="ml-2 text-accent">{progress}%</span>
          </div>

          <p
            className={cn(
              "mt-6 font-mono text-base font-bold tracking-widest text-accent transition-opacity duration-500 sm:text-lg",
              progress >= 100 ? "opacity-100" : "opacity-0"
            )}
          >
            ACCESS GRANTED
          </p>
        </div>
      )}

      {(phase === "typewriter" || phase === "done") && (
        <div
          className={cn(
            "mission-reveal relative w-full max-w-md rounded-lg border border-accent/60 bg-card/95 p-6 text-center shadow-[0_0_48px_oklch(0.8903_0.1739_171.2690/0.35)] sm:p-8",
            "animate-in fade-in zoom-in-95 duration-700"
          )}
        >
          <button
            type="button"
            onClick={onReset}
            className="absolute top-2 right-2 font-mono text-[9px] text-muted-foreground/50 transition-colors hover:text-muted-foreground"
            aria-label="Återställ mission"
          >
            reset
          </button>
          <h2 className="neon-heading font-mono text-2xl font-bold text-primary sm:text-3xl">
            {typedTitle}
            {phase === "typewriter" && !typedSubtitle && (
              <span className="terminal-cursor ml-0.5 inline-block text-accent">
                _
              </span>
            )}
          </h2>

          <p className="mt-4 font-sans text-lg leading-relaxed text-foreground sm:text-xl">
            {typedSubtitle}
            {phase === "typewriter" &&
              typedTitle.length >= FINAL_GIFT_MESSAGE.title.length && (
                <span className="terminal-cursor ml-0.5 inline-block text-accent">
                  _
                </span>
              )}
          </p>
        </div>
      )}
    </div>
  );
}
