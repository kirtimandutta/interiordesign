function AxisIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden>
      <path d="M8 32 L8 8 L32 8" stroke="#A8763E" strokeWidth="1" />
      <path d="M8 32 L32 32 L32 8" stroke="#A8763E" strokeWidth="1" opacity="0.35" />
      <circle cx="20" cy="20" r="2" fill="#F4E3B1" />
      <path d="M8 20 H32 M20 8 V32" stroke="#7A828A" strokeWidth="0.5" />
    </svg>
  );
}

function LightIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden>
      <path
        d="M20 6 L22.5 16 L33 14 L24.5 20 L33 26 L22.5 24 L20 34 L17.5 24 L7 26 L15.5 20 L7 14 L17.5 16 Z"
        stroke="#A8763E"
        strokeWidth="1"
        fill="none"
      />
      <circle cx="20" cy="20" r="3" stroke="#F4E3B1" strokeWidth="1" />
    </svg>
  );
}

function MaterialIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden>
      <rect x="8" y="10" width="24" height="20" stroke="#A8763E" strokeWidth="1" />
      <path d="M8 18 H32 M16 10 V30" stroke="#A8763E" strokeWidth="1" opacity="0.5" />
      <path d="M8 24 H32" stroke="#7A828A" strokeWidth="0.5" />
    </svg>
  );
}

const COLUMNS = [
  {
    icon: <AxisIcon />,
    label: "AXIS",
    heading: "Spatial Geometry",
    body: "Proportioned volumes calibrated to light, sightlines, and the human scale of living.",
  },
  {
    icon: <LightIcon />,
    label: "LIGHT",
    heading: "Ambient Orchestration",
    body: "Twilight gradients and warm caustics composed as architecture — never as afterthought.",
  },
  {
    icon: <MaterialIcon />,
    label: "MATERIAL",
    heading: "Italian Continuity",
    body: "Teak, marble, and glass in seamless dialogue from façade to intimate interior detail.",
  },
];

export default function StudioBlueprint() {
  return (
    <div id="the-studio" className="relative z-20 mx-auto grid max-w-[1400px] grid-cols-1 border-t border-[rgba(168,118,62,0.12)] md:grid-cols-3">
      {COLUMNS.map((col, i) => (
        <div
          key={col.label}
          className={`px-8 py-16 md:px-12 md:py-20 ${
            i < COLUMNS.length - 1
              ? "border-b border-white/[0.04] md:border-b-0 md:border-r md:border-white/[0.06]"
              : ""
          }`}
        >
          <div className="mb-8">{col.icon}</div>
          <p
            className="font-body text-[11px] font-normal uppercase text-teak"
            style={{ letterSpacing: "3px" }}
          >
            {col.label}
          </p>
          <h3 className="mt-3 font-display text-[26px] font-normal text-marble">
            {col.heading}
          </h3>
          <p className="mt-4 font-body text-[15px] font-light leading-relaxed text-slate-muted">
            {col.body}
          </p>
        </div>
      ))}
    </div>
  );
}
