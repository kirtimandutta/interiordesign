"use client";

interface ScrollProgressProps {
  progress: number;
}

export default function ScrollProgress({ progress }: ScrollProgressProps) {
  return (
    <div
      className="pointer-events-none fixed top-0 left-0 z-[100] h-px"
      style={{
        width: `${Math.min(100, progress * 100)}%`,
        background: "linear-gradient(90deg, #A8763E, #F4E3B1)",
      }}
      aria-hidden
    />
  );
}
