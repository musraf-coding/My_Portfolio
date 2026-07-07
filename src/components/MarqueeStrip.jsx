const items = [
  'FLUTTER DEVELOPER',
  'CROSS-PLATFORM MOBILE',
  'DART · PROVIDER · FIREBASE',
  'CLEAN ARCHITECTURE',
  'FULL STACK CAPABLE',
];

export default function MarqueeStrip() {
  const track = [...items, ...items];
  return (
    <div className="overflow-hidden bg-flutter-gradient py-3">
      <div className="flex whitespace-nowrap animate-[marquee_22s_linear_infinite]">
        {[...track, ...track].map((item, i) => (
          <span key={i} className="font-mono text-xs font-semibold text-white tracking-[0.2em] px-8 shrink-0">
            {item} <span className="opacity-40">✦</span>
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
