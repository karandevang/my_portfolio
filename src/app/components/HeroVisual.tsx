import { Server, Network, Cloud, Brain, ShieldCheck } from "lucide-react";

// Hero illustration: a glowing core stack inside an orbital dome, with five
// capability nodes wired to it. Pure SVG + HTML, no images.

const nodes = [
  { id: "scalable", label: ["Scalable", "Systems"], Icon: Server, x: 50, y: 13 },
  { id: "distributed", label: ["Distributed", "Architecture"], Icon: Network, x: 20, y: 40 },
  { id: "edge", label: ["Edge", "Computing"], Icon: Cloud, x: 84, y: 40 },
  { id: "ai", label: ["AI &", "Emerging Tech"], Icon: Brain, x: 29, y: 74 },
  { id: "infra", label: ["Reliable", "Infrastructure"], Icon: ShieldCheck, x: 76, y: 76 },
];

// Deterministic star field
const stars = Array.from({ length: 70 }, (_, i) => {
  const a = Math.sin(i * 12.9898) * 43758.5453;
  const b = Math.sin(i * 78.233) * 12345.6789;
  return { x: (a - Math.floor(a)) * 600, y: (b - Math.floor(b)) * 300, r: i % 7 === 0 ? 1.1 : 0.6, o: 0.25 + ((i * 37) % 50) / 100 };
});

function Layer({ y, glow = false }: { y: number; glow?: boolean }) {
  // One isometric slab of the core stack, centred on x=300
  const w = 62, h = 30, d = 16;
  const top = `${300},${y - h} ${300 + w},${y} ${300},${y + h} ${300 - w},${y}`;
  const left = `${300 - w},${y} ${300},${y + h} ${300},${y + h + d} ${300 - w},${y + d}`;
  const right = `${300 + w},${y} ${300},${y + h} ${300},${y + h + d} ${300 + w},${y + d}`;
  return (
    <g>
      <polygon points={left} fill="url(#hv-side-l)" stroke="#a3e635" strokeOpacity=".35" strokeWidth=".8" />
      <polygon points={right} fill="url(#hv-side-r)" stroke="#a3e635" strokeOpacity=".35" strokeWidth=".8" />
      <polygon points={top} fill={glow ? "url(#hv-top-glow)" : "url(#hv-top)"} stroke="#c4f26b" strokeOpacity={glow ? ".95" : ".5"} strokeWidth="1" />
    </g>
  );
}

export function HeroVisual() {
  return (
    <div className="hv" aria-hidden="true">
      <svg className="hv-svg" viewBox="0 0 600 470" preserveAspectRatio="xMidYMid meet">
        <defs>
          <radialGradient id="hv-glow" cx="50%" cy="45%" r="50%">
            <stop offset="0" stopColor="#a3e635" stopOpacity=".22" />
            <stop offset=".45" stopColor="#4d7c0f" stopOpacity=".08" />
            <stop offset="1" stopColor="#0b0d10" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="hv-horizon" cx="50%" cy="100%" r="60%">
            <stop offset="0" stopColor="#65a30d" stopOpacity=".35" />
            <stop offset="1" stopColor="#0b0d10" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hv-top" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#1f3a17" />
            <stop offset="1" stopColor="#0f1d12" />
          </linearGradient>
          <linearGradient id="hv-top-glow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#d9ff7a" />
            <stop offset=".5" stopColor="#a3e635" />
            <stop offset="1" stopColor="#4d7c0f" />
          </linearGradient>
          <linearGradient id="hv-side-l" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1a2a1c" />
            <stop offset="1" stopColor="#0c140f" />
          </linearGradient>
          <linearGradient id="hv-side-r" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#132018" />
            <stop offset="1" stopColor="#0a110c" />
          </linearGradient>
          <filter id="hv-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" /></filter>
        </defs>

        {/* sky */}
        {stars.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#cfe8d0" opacity={s.o} />)}
        <ellipse cx="300" cy="215" rx="300" ry="230" fill="url(#hv-glow)" />
        {/* dome */}
        <path d="M18 400 C 30 140, 170 18, 300 18 S 570 140, 582 400" fill="none" stroke="#a3e635" strokeOpacity=".16" strokeWidth="1" />
        <path d="M60 400 C 75 175, 185 62, 300 62 S 525 175, 540 400" fill="none" stroke="#7dd3fc" strokeOpacity=".07" strokeWidth="1" />
        {/* orbits */}
        <ellipse cx="300" cy="225" rx="255" ry="92" fill="none" stroke="#a3e635" strokeOpacity=".28" strokeWidth="1" />
        <ellipse cx="300" cy="235" rx="200" ry="150" fill="none" stroke="#a3e635" strokeOpacity=".14" strokeWidth="1" strokeDasharray="3 6" />
        <ellipse cx="300" cy="225" rx="150" ry="52" fill="none" stroke="#a3e635" strokeOpacity=".35" strokeWidth="1" />
        {[[48, 225], [552, 225], [118, 288], [482, 162], [300, 133], [300, 317], [175, 197], [425, 255]].map(([x, y], i) => (
          <g key={i}><circle cx={x} cy={y} r="5" fill="#a3e635" opacity=".25" filter="url(#hv-blur)" /><circle cx={x} cy={y} r="2.2" fill="#c4f26b" /></g>
        ))}

        {/* circuit wires from core to nodes */}
        <g stroke="#a3e635" strokeOpacity=".55" strokeWidth="1.1" fill="none">
          <path d="M300 168 V 95" />
          <path d="M238 214 H 175 L 150 190 H 155" />
          <path d="M362 214 H 430 L 455 190 H 470" />
          <path d="M262 262 L 215 300 H 205" />
          <path d="M338 262 L 385 300 H 420" />
          <path d="M300 285 V 330 H 250" strokeOpacity=".3" />
          <path d="M300 285 V 330 H 350" strokeOpacity=".3" />
        </g>
        {[[300, 168], [238, 214], [362, 214], [262, 262], [338, 262]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.6" fill="#d9ff7a" />)}

        {/* core stack */}
        <ellipse cx="300" cy="250" rx="110" ry="45" fill="#a3e635" opacity=".18" filter="url(#hv-blur)" />
        <Layer y={262} />
        <Layer y={236} />
        <Layer y={210} />
        <Layer y={184} glow />
        <polygon points="300,150 330,166 300,182 270,166" fill="#ecffc2" opacity=".55" filter="url(#hv-blur)" />
        <path d="M300 120 V 150" stroke="#d9ff7a" strokeWidth="1.4" strokeOpacity=".8" />

        {/* horizon + mountains */}
        <ellipse cx="300" cy="470" rx="330" ry="120" fill="url(#hv-horizon)" />
        <path d="M0 470 L0 420 L60 398 L110 410 L170 384 L235 404 L300 392 L360 408 L430 386 L500 402 L560 392 L600 404 L600 470 Z" fill="#0d1512" />
        <path d="M0 470 L0 440 L80 424 L150 436 L230 420 L320 434 L400 422 L480 436 L600 426 L600 470 Z" fill="#0a100e" />
      </svg>

      {nodes.map(({ id, label, Icon, x, y }) => (
        <div key={id} className="hv-node" style={{ left: `${x}%`, top: `${y}%` }}>
          <Icon size={22} strokeWidth={1.6} />
          <span>{label[0]}<br />{label[1]}</span>
        </div>
      ))}
    </div>
  );
}
