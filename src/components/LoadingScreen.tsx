"use client";

interface LoadingScreenProps {
  progress: number;
  ready: boolean;
  onDismissed: () => void;
}

export default function LoadingScreen({
  progress,
  ready,
  onDismissed,
}: LoadingScreenProps) {
  const pct = Math.min(100, Math.round(progress * 100));

  return (
    <div
      className={`fixed inset-0 z-[999] flex flex-col items-center justify-center gap-6 bg-[#050608] transition-opacity duration-700 ${
        ready ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      onTransitionEnd={(e) => {
        if (e.propertyName === "opacity" && ready) onDismissed();
      }}
      aria-hidden={ready}
      role="status"
      aria-live="polite"
    >
      <p className="font-body text-lg font-light uppercase tracking-[0.5em] text-[#EAEAEA]">
        SPACEFY
      </p>

      <div className="relative h-[1px] w-48 overflow-hidden bg-white/10">
        <div
          className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#A8763E] to-[#F4E3B1] transition-all duration-300 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>

      <p className="font-body text-[11px] tabular-nums text-slate-muted">
        {pct}%
      </p>
    </div>
  );
}
