import { motion } from 'framer-motion';

/**
 * Signature element of the whole portfolio: a real phone-bezel frame with a
 * small mocked Material/Flutter UI running inside it. Variants let the same
 * component represent the hero device, and each project's "screenshot".
 */
export default function PhoneMockup({ variant = 'hero', tilt = -6, className = '' }) {
  return (
    <div
      className={`relative w-[260px] h-[540px] rounded-[2.4rem] bg-[#0d1526] border-[6px] border-[#1c2740] shadow-device ${className}`}
      style={{ '--tilt': `${tilt}deg` }}
    >
      {/* Notch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-4 bg-[#1c2740] rounded-b-xl z-20" />

      {/* Screen */}
      <div className="absolute inset-2 rounded-[1.9rem] overflow-hidden bg-gradient-to-b from-[#0b1a2e] to-[#0b1220]">
        {/* Status bar */}
        <div className="flex items-center justify-between px-5 pt-3 text-[10px] font-mono text-flutter-sky/80">
          <span>9:41</span>
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-flutter-sky animate-pulseDot" />
            flutter run
          </span>
        </div>

        {variant === 'hero' && <HeroScreen />}
        {variant === 'listing' && <ListingScreen />}
        {variant === 'auth' && <AuthScreen />}
        {variant === 'shop' && <ShopScreen />}
      </div>

      {/* Side buttons */}
      <div className="absolute -left-[7px] top-24 w-[3px] h-10 bg-[#1c2740] rounded-full" />
      <div className="absolute -left-[7px] top-40 w-[3px] h-16 bg-[#1c2740] rounded-full" />
      <div className="absolute -right-[7px] top-32 w-[3px] h-20 bg-[#1c2740] rounded-full" />
    </div>
  );
}

function AppBar({ title }) {
  return (
    <div className="mx-3 mt-3 flex items-center justify-between px-4 py-3 rounded-xl bg-flutter-gradient">
      <span className="font-display font-semibold text-white text-sm">{title}</span>
      <div className="w-6 h-6 rounded-full bg-white/25" />
    </div>
  );
}

function HeroScreen() {
  return (
    <div className="px-3 pt-4">
      <AppBar title="Flutter" />
      <div className="mt-4 space-y-2.5 px-3">
        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.15, duration: 0.5 }}
            className="h-16 rounded-xl bg-white/[0.05] border border-white/5 flex items-center gap-3 px-3"
          >
            <div className="w-9 h-9 rounded-lg bg-flutter/40" />
            <div className="flex-1 space-y-1.5">
              <div className="h-2 w-3/4 rounded bg-white/15" />
              <div className="h-2 w-1/2 rounded bg-white/10" />
            </div>
          </motion.div>
        ))}
      </div>
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.9, type: 'spring' }}
        className="absolute bottom-6 right-6 w-11 h-11 rounded-full bg-amber shadow-glass flex items-center justify-center text-ink text-lg font-bold"
      >
        +
      </motion.div>
    </div>
  );
}

function ListingScreen() {
  return (
    <div className="px-3 pt-4">
      <AppBar title="BikeShow" />
      <div className="mt-4 grid grid-cols-2 gap-2.5 px-3">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="rounded-xl bg-white/[0.05] border border-white/5 overflow-hidden">
            <div className="h-14 bg-gradient-to-br from-flutter-sky/30 to-flutter/20" />
            <div className="p-2 space-y-1.5">
              <div className="h-1.5 w-4/5 rounded bg-white/15" />
              <div className="h-1.5 w-1/2 rounded bg-white/10" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AuthScreen() {
  return (
    <div className="px-6 pt-10 flex flex-col items-center">
      <div className="w-14 h-14 rounded-2xl bg-flutter-gradient mb-6" />
      <div className="w-full h-11 rounded-lg bg-white/[0.05] border border-white/10 mb-3" />
      <div className="w-full h-11 rounded-lg bg-white/[0.05] border border-white/10 mb-6" />
      <div className="w-full h-11 rounded-lg bg-flutter-gradient flex items-center justify-center text-white text-xs font-mono">
        signIn()
      </div>
      <div className="mt-4 text-[10px] font-mono text-ash">Firebase Authentication</div>
    </div>
  );
}

function ShopScreen() {
  return (
    <div className="px-3 pt-4">
      <AppBar title="Shop" />
      <div className="mt-4 space-y-2.5 px-3">
        {[1, 2].map((i) => (
          <div key={i} className="h-20 rounded-xl bg-white/[0.05] border border-white/5 flex items-center gap-3 px-3">
            <div className="w-14 h-14 rounded-lg bg-flutter-sky/25" />
            <div className="flex-1 space-y-1.5">
              <div className="h-2 w-3/4 rounded bg-white/15" />
              <div className="h-2 w-1/3 rounded bg-amber/60" />
            </div>
          </div>
        ))}
      </div>
      <div className="absolute bottom-4 left-3 right-3 h-12 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-around">
        {['🏠', '🔍', '🛒', '👤'].map((e, idx) => (
          <span key={idx} className={`text-sm ${idx === 2 ? 'opacity-100' : 'opacity-40'}`}>{e}</span>
        ))}
      </div>
    </div>
  );
}
