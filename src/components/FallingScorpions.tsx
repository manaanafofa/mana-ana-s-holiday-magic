import { useMemo } from "react";

const Scorpion = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 110" className={className} fill="currentColor" aria-hidden>
    <g stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" fill="none">
      <path d="M41 40 L28 34 L22 38" /><path d="M40 46 L26 46 L20 52" />
      <path d="M40 52 L27 57 L23 64" /><path d="M42 57 L31 66 L29 73" />
      <path d="M59 40 L72 34 L78 38" /><path d="M60 46 L74 46 L80 52" />
      <path d="M60 52 L73 57 L77 64" /><path d="M58 57 L69 66 L71 73" />
    </g>
    <g stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none">
      <path d="M44 33 Q34 26 30 16" /><path d="M56 33 Q66 26 70 16" />
    </g>
    <path d="M22 14 Q24 2 34 6 Q30 9 29 13 Q35 13 34 18 Q26 22 22 14Z" />
    <path d="M78 14 Q76 2 66 6 Q70 9 71 13 Q65 13 66 18 Q74 22 78 14Z" />
    <ellipse cx="50" cy="47" rx="11" ry="16" />
    <circle cx="50" cy="66" r="6" /><circle cx="50" cy="76" r="5.4" />
    <circle cx="52" cy="85" r="5" /><circle cx="58" cy="92" r="4.6" />
    <circle cx="66" cy="93" r="4.3" /><circle cx="73" cy="88" r="4" />
    <path d="M75 84 Q80 76 74 72 Q76 78 71 82 Z" />
  </svg>
);

const tones = ["text-christmas-gold", "text-christmas-red", "text-christmas-violet"];

const FallingScorpions = ({ count = 18 }: { count?: number }) => {
  const items = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        left: Math.random() * 96,
        size: 28 + Math.random() * 40,
        duration: 11 + Math.random() * 12,
        delay: -Math.random() * 22,
        sway: 10 + Math.random() * 50,
        spin: (Math.random() > 0.5 ? 1 : -1) * (90 + Math.random() * 270),
        tone: tones[Math.floor(Math.random() * tones.length)],
        opacity: 0.3 + Math.random() * 0.4,
      })),
    [count]
  );

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
      {items.map((s, i) => (
        <div
          key={i}
          className="absolute top-0 animate-scorpion-fall"
          style={{
            left: `${s.left}%`,
            width: s.size,
            opacity: s.opacity,
            ["--fall-duration" as string]: `${s.duration}s`,
            ["--fall-delay" as string]: `${s.delay}s`,
            ["--sway" as string]: `${s.sway}px`,
            ["--spin" as string]: `${s.spin}deg`,
          }}
        >
          <Scorpion className={`h-auto w-full drop-shadow-lg ${s.tone}`} />
        </div>
      ))}
    </div>
  );
};

export default FallingScorpions;
