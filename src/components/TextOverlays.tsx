"use client";

interface TextOverlaysProps {
  progress: number;
}

function opacityFor(progress: number, start: number, end: number) {
  if (progress < start || progress > end) return 0;
  const fade = 0.035;
  const enter = Math.min(1, (progress - start) / fade);
  const exit = Math.min(1, (end - progress) / fade);
  return Math.min(enter, exit);
}

export default function TextOverlays({ progress }: TextOverlaysProps) {
  const act1 = opacityFor(progress, 0, 0.25);
  const act2 = opacityFor(progress, 0.38, 0.62);
  const act3 = opacityFor(progress, 0.72, 1);

  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      {/* Section 1 — The Monolith (0%–25%) */}
      <div
        className="absolute bottom-20 left-6 z-10 flex max-w-xl flex-col gap-4 transition-opacity duration-500 md:left-16"
        style={{ opacity: act1 }}
      >
        <p className="section-label">ACT I — THE ARCHITECTURE</p>
        <h2 className="display-heading gradient-text-teak">
          Structure
          <br />
          Becomes Art.
        </h2>
        <p className="body-subtext">
          Monolithic forms meeting manicured minimalist horizons.
        </p>
      </div>

      {/* Section 2 — The Threshold (38%–62%) */}
      <div
        className="absolute top-1/2 left-6 z-10 flex max-w-lg -translate-y-1/2 flex-col gap-5 transition-opacity duration-500 md:left-20"
        style={{ opacity: act2 }}
      >
        <p className="section-label">ACT II — THE TRANSMUTATION</p>
        <h2 className="font-display text-6xl font-normal leading-[0.95] tracking-tight text-marble md:text-[76px]">
          Dissolving
          <br />
          Boundaries.
        </h2>
        <p className="body-subtext">
          When glass transforms from a barrier into an immersive gateway.
        </p>
      </div>

      {/* Section 3 — The Interior (72%–100%) */}
      <div
        className="absolute top-28 right-6 z-10 flex max-w-xl flex-col items-end gap-4 text-right transition-opacity duration-500 md:right-16"
        style={{ opacity: act3 }}
      >
        <p className="section-label">ACT III — THE INTERIOR</p>
        <h2 className="display-heading gradient-text-sanctuary">
          Bespoke
          <br />
          Sanctuary.
        </h2>
        <p className="body-subtext">
          Custom Italian stone finishes bathed in warm architectural glow.
        </p>
        <a
          id="consultation"
          href="#consultation"
          className="interactive-target pointer-events-auto mt-4 inline-block px-12 py-[18px] font-body text-[13px] font-medium uppercase text-[#050608] transition-transform duration-300 ease-out hover:scale-[1.02]"
          style={{
            letterSpacing: "3px",
            background: "linear-gradient(135deg, #A8763E, #D8A268)",
            boxShadow: "0 0 40px rgba(168, 118, 62, 0.3)",
            opacity: progress >= 0.9 ? 1 : 0,
            transition: "opacity 0.5s ease, transform 0.3s ease",
          }}
        >
          DEFINE YOUR INTERIOR →
        </a>
      </div>
    </div>
  );
}
