import { Smartphone, CloudUpload, Box, MapPin, Code2 } from "lucide-react";

// DEPinDot card art: a phone sends work to the cloud coordinator,
// which fans tasks out to edge nodes.
export function DepinArt() {
  return (
    <div className="art art-depin" aria-hidden="true">
      <svg viewBox="0 0 220 170" preserveAspectRatio="none" className="art-svg">
        <g fill="none" strokeWidth="1.3" strokeDasharray="3 4">
          <path d="M60 82 H 92 V 40 H 104" stroke="#facc15" strokeOpacity=".8" />
          <path d="M132 50 C 175 60, 190 90, 180 110" stroke="#a3e635" strokeOpacity=".8" />
          <path d="M122 62 V 88 H 98" stroke="#a3e635" strokeOpacity=".8" />
          <path d="M122 62 V 88 H 146" stroke="#a3e635" strokeOpacity=".8" />
          <path d="M146 100 V 130" stroke="#a3e635" strokeOpacity=".7" />
          <path d="M98 100 C 98 130, 120 140, 140 142" stroke="#facc15" strokeOpacity=".6" />
        </g>
        <circle cx="122" cy="40" r="26" fill="#a3e635" opacity=".14" />
      </svg>
      <span className="art-ico art-phone"><Smartphone size={34} strokeWidth={1.4} /></span>
      <span className="art-ico art-cloud"><CloudUpload size={40} strokeWidth={1.4} /></span>
      <span className="art-ico art-box b1"><Box size={18} strokeWidth={1.5} /></span>
      <span className="art-ico art-box b2"><Box size={18} strokeWidth={1.5} /></span>
      <span className="art-ico art-box b3"><Box size={18} strokeWidth={1.5} /></span>
    </div>
  );
}

// Deterministic "street map" for the BakerStack card
const streets = Array.from({ length: 26 }, (_, i) => {
  const r = (n: number) => { const v = Math.sin(i * 91.7 + n * 13.3) * 9999; return v - Math.floor(v); };
  const horizontal = i % 2 === 0;
  const p = r(1) * 170;
  const tilt = (r(2) - 0.5) * 50;
  return horizontal ? `M0 ${p} L 220 ${p + tilt}` : `M${p * 1.3} 0 L ${p * 1.3 + tilt} 170`;
});

export function BakerArt() {
  return (
    <div className="art art-baker" aria-hidden="true">
      <svg viewBox="0 0 220 170" preserveAspectRatio="none" className="art-svg">
        <rect width="220" height="170" fill="#0e161d" />
        <g stroke="#2f4a5a" strokeWidth=".7" opacity=".7">{streets.map((d, i) => <path key={i} d={d} />)}</g>
        <path d="M0 120 C 60 100, 90 140, 220 95" stroke="#3b6378" strokeWidth="2.2" fill="none" opacity=".5" />
        <g fill="none" stroke="#d9f99d" strokeWidth="1.3" strokeDasharray="3 4" opacity=".85">
          <path d="M82 56 L 128 80" />
          <path d="M128 80 L 58 124" />
          <path d="M128 80 L 176 72" />
        </g>
        <circle cx="128" cy="80" r="16" fill="#a3e635" opacity=".12" />
      </svg>
      <span className="art-pin" style={{ left: "37%", top: "33%" }}><MapPin size={22} /></span>
      <span className="art-pin" style={{ left: "58%", top: "47%" }}><MapPin size={22} /></span>
      <span className="art-pin" style={{ left: "26%", top: "73%" }}><MapPin size={22} /></span>
      <span className="art-pin" style={{ left: "80%", top: "42%" }}><MapPin size={22} /></span>
    </div>
  );
}

// Tech radar: concentric rings, a code glyph at the centre and
// green (build), blue (exploring) and purple (curious) blips.
const blips = [
  { a: 20, r: 38, c: "g" }, { a: 140, r: 38, c: "g" }, { a: 250, r: 38, c: "g" },
  { a: 70, r: 62, c: "b" }, { a: 200, r: 62, c: "b" }, { a: 320, r: 62, c: "g" },
  { a: 110, r: 86, c: "b" }, { a: 30, r: 86, c: "p" }, { a: 290, r: 86, c: "b" }, { a: 180, r: 86, c: "g" },
];

export function TechRadar() {
  return (
    <div className="radar" aria-hidden="true">
      <svg viewBox="0 0 200 200">
        <defs>
          <radialGradient id="rd-glow"><stop offset="0" stopColor="#a3e635" stopOpacity=".25" /><stop offset="1" stopColor="#a3e635" stopOpacity="0" /></radialGradient>
        </defs>
        <circle cx="100" cy="100" r="98" fill="url(#rd-glow)" opacity=".5" />
        {[96, 86, 62, 38].map((r, i) => (
          <circle key={r} cx="100" cy="100" r={r} fill="none" stroke={i === 0 ? "#60a5fa" : "#a3e635"} strokeOpacity={i === 0 ? ".25" : ".22"} strokeDasharray={i === 1 ? "2 5" : undefined} />
        ))}
        <circle cx="100" cy="100" r="20" fill="#0f1a0d" stroke="#a3e635" strokeWidth="1.6" />
        {blips.map((b, i) => {
          const x = 100 + b.r * Math.cos((b.a * Math.PI) / 180);
          const y = 100 + b.r * Math.sin((b.a * Math.PI) / 180);
          const fill = b.c === "g" ? "#a3e635" : b.c === "b" ? "#60a5fa" : "#a78bfa";
          return <g key={i}><circle cx={x} cy={y} r="6" fill={fill} opacity=".18" /><circle cx={x} cy={y} r="3" fill={fill} /></g>;
        })}
      </svg>
      <span className="radar-core"><Code2 size={22} strokeWidth={2} /></span>
    </div>
  );
}
