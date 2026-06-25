import confetti from "canvas-confetti";

const CYBERPUNK_COLORS = ["#ff2d95", "#00f5d4", "#7b2ff7", "#f9f871", "#ffffff"];

export function fireTileConfetti(origin: { x: number; y: number }) {
  confetti({
    particleCount: 40,
    spread: 60,
    startVelocity: 28,
    origin,
    colors: CYBERPUNK_COLORS,
    ticks: 120,
    gravity: 1.1,
    scalar: 0.9,
    disableForReducedMotion: true,
  });
}

export function fireGrandFinale() {
  const duration = 3000;
  const end = Date.now() + duration;

  const frame = () => {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 80,
      origin: { x: 0, y: 0.6 },
      colors: CYBERPUNK_COLORS,
      disableForReducedMotion: true,
    });
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 80,
      origin: { x: 1, y: 0.6 },
      colors: CYBERPUNK_COLORS,
      disableForReducedMotion: true,
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  };

  confetti({
    particleCount: 120,
    spread: 100,
    origin: { y: 0.5 },
    colors: CYBERPUNK_COLORS,
    disableForReducedMotion: true,
  });

  frame();
}
