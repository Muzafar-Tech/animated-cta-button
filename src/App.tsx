import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { Icon } from "@iconify/react";
import { useState } from "react";
import type { MouseEvent } from "react";
import logo from "./assets/muzafar-tech-logo-navbar.png";

function useMagnetic(strength = 0.3) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 150, damping: 12, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 150, damping: 12, mass: 0.4 });

  function onMouseMove(e: MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * strength);
    y.set((e.clientY - rect.top - rect.height / 2) * strength);
  }
  function onMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return { x: sx, y: sy, onMouseMove, onMouseLeave };
}

function LogoBadge() {
  return (
    <div className="relative mx-auto mb-8 w-fit cursor-pointer">
      <motion.div
        className="absolute inset-0 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        style={{
          background:
            "conic-gradient(from 0deg, transparent, rgba(192,132,252,0.6), transparent 60%)",
          filter: "blur(8px)",
        }}
      />
      <motion.div
        animate={{ opacity: [0.3, 0.7, 0.3], scale: [1, 1.06, 1] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 rounded-full bg-purple-500/25 blur-2xl"
      />
      <motion.img
        src={logo}
        alt="Muzafar Tech"
        initial={{ opacity: 0, scale: 0.7, y: -20 }}
        animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
        transition={{
          opacity: { duration: 0.6 },
          scale: { duration: 0.6, type: "spring", stiffness: 120 },
          y: { duration: 3.4, repeat: Infinity, ease: "easeInOut", delay: 0.6 },
        }}
        whileHover={{ scale: 1.08, rotate: -4 }}
        className="relative z-10 mx-auto w-28 drop-shadow-[0_0_35px_rgba(168,85,247,0.5)] md:w-32"
      />
    </div>
  );
}

function SectionLabel({ n, title }: { n: string; title: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mb-3 flex items-center gap-2"
    >
      <span className="flex h-5 w-5 items-center justify-center rounded-full border border-purple-400/40 text-[10px] font-semibold text-purple-300">
        {n}
      </span>
      <span className="text-xs uppercase tracking-[0.2em] text-white/40">
        {title}
      </span>
    </motion.div>
  );
}

// =============================================================================
// BUTTON 1 — "Get a Free Quote"
// Function: contact/lead action. Idle -> loading -> success, pill morphs to
// a circle, animated shimmer sweep runs across the gradient the whole time.
// =============================================================================
type QuoteStatus = "idle" | "loading" | "done";

function QuoteButton() {
  const [status, setStatus] = useState<QuoteStatus>("idle");
  const mag = useMagnetic(0.2);

  function handleClick() {
    if (status !== "idle") return;
    setStatus("loading");
    setTimeout(() => setStatus("done"), 1500);
    setTimeout(() => setStatus("idle"), 3000);
  }

  return (
    <motion.button
      onMouseMove={mag.onMouseMove}
      onMouseLeave={mag.onMouseLeave}
      style={{ x: mag.x, y: mag.y }}
      onClick={handleClick}
      whileTap={{ scale: 0.95 }}
      animate={{ width: status === "idle" ? 232 : 56 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="relative flex h-14 cursor-pointer items-center justify-center overflow-hidden rounded-full font-medium text-white shadow-[0_0_35px_rgba(168,85,247,0.35)]"
    >
      {/* animated shimmer gradient */}
      <motion.span
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(90deg, #7e22ce, #d946ef, #7e22ce, #d946ef)",
          backgroundSize: "300% 100%",
        }}
        animate={{ backgroundPositionX: ["0%", "150%"] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
      />

      <span className="relative z-10 flex items-center gap-2">
        <AnimatePresence mode="wait">
          {status === "idle" && (
            <motion.span
              key="idle"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="flex items-center gap-2"
            >
              <Icon icon="mdi:send-outline" width={17} />
              Get a Free Quote
            </motion.span>
          )}
          {status === "loading" && (
            <motion.span
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, rotate: 360 }}
              exit={{ opacity: 0 }}
              transition={{
                rotate: { repeat: Infinity, duration: 0.8, ease: "linear" },
              }}
            >
              <Icon icon="mdi:loading" width={20} />
            </motion.span>
          )}
          {status === "done" && (
            <motion.span
              key="done"
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 16 }}
            >
              <Icon icon="mdi:check-bold" width={20} />
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </motion.button>
  );
}

// =============================================================================
// BUTTON 2 — "View My Work"
// Function: portfolio/brand intro action. On click, the button performs a
// shared-layout "magic move" — it morphs in place into a welcome panel
// instead of opening a separate modal. Click the X to morph back.
// =============================================================================
function WelcomeButton() {
  const [open, setOpen] = useState(false);
  const mag = useMagnetic(open ? 0 : 0.18);

  return (
    <motion.div
      layout
      onMouseMove={open ? undefined : mag.onMouseMove}
      onMouseLeave={open ? undefined : mag.onMouseLeave}
      style={{ x: mag.x, y: mag.y }}
      className="relative h-14 w-[19rem]"
    >
      <motion.button
        layout
        onClick={() => setOpen(true)}
        whileTap={{ scale: 0.96 }}
        animate={{ opacity: open ? 0 : 1 }}
        style={{ pointerEvents: open ? "none" : "auto" }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        className="absolute inset-0 flex cursor-pointer items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 font-medium text-white backdrop-blur-md"
      >
        <Icon
          icon="mdi:rocket-launch-outline"
          width={18}
          className="text-purple-300"
        />
        View My Work
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            layout
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="absolute inset-0 flex items-center gap-3 rounded-full border border-purple-400/40 bg-gradient-to-r from-purple-600 to-fuchsia-600 px-5 shadow-[0_0_35px_rgba(168,85,247,0.5)]"
          >
            <motion.div
              initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              transition={{ delay: 0.1, type: "spring", stiffness: 260 }}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black/25"
            >
              <img src={logo} alt="" className="h-5 w-5 object-contain" />
            </motion.div>

            <motion.span
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.18 }}
              className="flex-1 text-sm font-semibold leading-tight text-white"
            >
              Welcome to Muzafar Tech
              <span className="block text-xs font-normal text-white/80">
                Design &amp; Code
              </span>
            </motion.span>

            <button
              onClick={() => setOpen(false)}
              className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-black/25 text-white transition-colors hover:bg-black/40"
            >
              <Icon icon="mdi:close" width={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// =============================================================================
// BUTTON 3 — "Follow for more"
// Function: social growth action. Icon morphs (plus -> check), a burst of
// particles fires outward, the label swaps, and the follower count animates
// up — four feedback signals firing together on one click.
// =============================================================================
function FollowButton() {
  const [following, setFollowing] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const mag = useMagnetic(0.22);

  const baseCount = 1283;
  const count = following ? baseCount + 1 : baseCount;
  const particles = Array.from({ length: 8 });

  function toggle() {
    setFollowing((f) => !f);
    setBurstKey((k) => k + 1);
  }

  return (
    <motion.button
      onMouseMove={mag.onMouseMove}
      onMouseLeave={mag.onMouseLeave}
      style={{ x: mag.x, y: mag.y }}
      onClick={toggle}
      whileTap={{ scale: 0.95 }}
      className={`relative flex h-14 w-56 cursor-pointer items-center justify-center gap-2 overflow-visible rounded-full border font-medium transition-colors duration-300 ${
        following
          ? "border-purple-400/50 bg-purple-500/15 text-purple-200"
          : "border-white/15 bg-white/5 text-white"
      }`}
    >
      {/* particle burst, replays every toggle via the key */}
      <AnimatePresence>
        {following && (
          <motion.span
            key={burstKey}
            className="pointer-events-none absolute inset-0"
          >
            {particles.map((_, i) => {
              const angle = (i / particles.length) * Math.PI * 2;
              return (
                <motion.span
                  key={i}
                  initial={{ opacity: 1, x: 0, y: 0, scale: 0.5 }}
                  animate={{
                    opacity: 0,
                    x: Math.cos(angle) * 48,
                    y: Math.sin(angle) * 48,
                    scale: 1,
                  }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-full bg-purple-300"
                />
              );
            })}
          </motion.span>
        )}
      </AnimatePresence>

      <motion.span
        key={following ? "check" : "plus"}
        initial={{ scale: 0.4, rotate: -90, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 15 }}
      >
        <Icon
          icon={following ? "mdi:check-bold" : "mdi:account-plus-outline"}
          width={18}
        />
      </motion.span>

      <span>{following ? "Following" : "Follow for more"}</span>

      <AnimatePresence mode="popLayout">
        <motion.span
          key={count}
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -8, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="text-xs text-white/50"
        >
          {count.toLocaleString()}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}

// =============================================================================
// App — three buttons stacked vertically, each with its own function,
// its own animation language, and a short label explaining what it proves
// (useful for narrating the reel while recording).
// =============================================================================
export default function App() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center gap-14 overflow-hidden bg-black px-6 py-20">
      <div className="pointer-events-none absolute left-1/2 top-16 h-72 w-72 -translate-x-1/2 rounded-full bg-purple-600/20 blur-[110px]" />

      <div className="relative z-10 text-center">
        <LogoBadge />
        <p className="mb-1 text-sm uppercase tracking-[0.3em] text-purple-400">
          Micro-interactions
        </p>
        <h1 className="text-2xl font-semibold text-white md:text-3xl">
          Every Button Has a Job. And a Feeling.
        </h1>
      </div>

      <div className="relative z-10 flex flex-col items-center gap-10">
        <div className="flex flex-col items-center">
          <SectionLabel n="1" title="Lead Action · Loading → Success" />
          <QuoteButton />
        </div>

        <div className="flex flex-col items-center">
          <SectionLabel n="2" title="Brand Reveal · Shared-Layout Morph" />
          <WelcomeButton />
        </div>

        <div className="flex flex-col items-center">
          <SectionLabel n="3" title="Social Growth · Particle Burst + Count" />
          <FollowButton />
        </div>
      </div>
    </div>
  );
}
