"use client";

import { useEffect, useState } from "react";

const CONFETTI_STYLE = {
  position: "fixed",
  inset: 0,
  pointerEvents: "none",
  zIndex: 50,
};

export default function ConfettiBurst() {
  const [ConfettiComponent, setConfettiComponent] = useState(null);
  const [viewport, setViewport] = useState({ width: 0, height: 0 });
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (isComplete) {
      return undefined;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsComplete(true);
      return undefined;
    }

    let isCancelled = false;
    let rafId = 0;

    function updateViewport() {
      rafId = 0;
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;
      setViewport((prev) =>
        prev.width === nextWidth && prev.height === nextHeight
          ? prev
          : { width: nextWidth, height: nextHeight },
      );
    }

    function handleResize() {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateViewport);
      }
    }

    updateViewport();
    window.addEventListener("resize", handleResize, { passive: true });

    const scheduleIdle =
      window.requestIdleCallback ??
      ((callback) => window.setTimeout(callback, 1));
    const cancelIdle =
      window.cancelIdleCallback ?? ((id) => window.clearTimeout(id));

    const idleId = scheduleIdle(
      () => {
        import("react-confetti")
          .then((mod) => {
            if (!isCancelled) {
              setConfettiComponent(() => mod.default);
            }
          })
          .catch(() => {
            if (!isCancelled) {
              setIsComplete(true);
            }
          });
      },
      { timeout: 1000 },
    );

    return () => {
      isCancelled = true;
      cancelIdle(idleId);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("resize", handleResize);
    };
  }, [isComplete]);

  if (
    isComplete ||
    !ConfettiComponent ||
    viewport.width === 0 ||
    viewport.height === 0
  ) {
    return null;
  }

  const numberOfPieces = viewport.width < 640 ? 150 : 300;

  return (
    <ConfettiComponent
      width={viewport.width}
      height={viewport.height}
      numberOfPieces={numberOfPieces}
      recycle={false}
      gravity={0.18}
      style={CONFETTI_STYLE}
      aria-hidden="true"
      onConfettiComplete={(confettiInstance) => {
        confettiInstance?.stop();
        setIsComplete(true);
      }}
    />
  );
}
