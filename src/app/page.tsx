"use client";

import { motion, type Variants, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import MatchPoolTeaser from "~/components/MatchPoolTeaser";

// ── Beta Signup Modal ──────────────────────────────────────────────────────

function BetaModal({ onClose }: { onClose: () => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSent(true);
  };

  return (
    <motion.div
      key="overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.96 }}
        transition={{ type: "spring", stiffness: 280, damping: 26 }}
        className="w-full max-w-md overflow-hidden rounded-2xl border border-white/12 bg-[#0d1117] p-8 shadow-2xl shadow-black/60"
        onClick={(e) => e.stopPropagation()}
      >
        {sent ? (
          <div className="py-4 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-400/15 text-2xl"
            >
              ✓
            </motion.div>
            <p className="font-display text-xl text-white">You&apos;re on the list!</p>
            <p className="mt-2 text-sm text-slate-400">We&apos;ll notify you at <span className="text-cyan-400">{email}</span> when your access is ready.</p>
            <button
              onClick={onClose}
              className="mt-6 w-full rounded-xl bg-white/5 py-2.5 text-sm text-slate-300 transition hover:bg-white/10"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <div className="mb-1 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
                <span className="text-xs tracking-[0.2em] text-cyan-400 uppercase">Early Access</span>
              </div>
              <h2 className="font-display text-2xl text-white">Join the Beta</h2>
              <p className="mt-1.5 text-sm text-slate-400">Get early access to GamerConnect — free, forever.</p>
            </div>
            <form onSubmit={submit} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs text-slate-500">Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="NeonWolf4821"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-slate-600 outline-none transition focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/30"
                  required
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs text-slate-500">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-slate-600 outline-none transition focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/30"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 py-3 text-sm font-bold text-black shadow-lg shadow-cyan-500/25 transition hover:brightness-110"
              >
                Request Access →
              </button>
            </form>
            <p className="mt-4 text-center text-xs text-slate-600">No spam. No credit card. Cancel anytime.</p>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}

// ── Rotating hero text ─────────────────────────────────────────────────────

function RotatingText({ words }: { words: string[] }) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % words.length), 2800);
    return () => clearInterval(t);
  }, [words.length]);

  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={idx}
        initial={{ opacity: 0, y: 36, filter: "blur(10px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        exit={{ opacity: 0, y: -36, filter: "blur(10px)" }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="block bg-gradient-to-r from-cyan-300 via-sky-100 to-emerald-300 bg-clip-text text-transparent"
      >
        {words[idx]}
      </motion.span>
    </AnimatePresence>
  );
}

// ── Animated counter ───────────────────────────────────────────────────────

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && !started.current) {
          started.current = true;
          const t0 = Date.now();
          const dur = 1800;
          const tick = () => {
            const p = Math.min((Date.now() - t0) / dur, 1);
            setVal(Math.round((1 - (1 - p) ** 3) * to));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [to]);

  return (
    <span ref={ref}>
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}

// ── SVG Icons ──────────────────────────────────────────────────────────────

function IconNeural() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-6 w-6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636-.707.707M21 12h-1M4 12H3m3.343-5.657-.707-.707m2.828 9.9a5 5 0 1 1 7.072 0l-.548.547A3.374 3.374 0 0 0 14 18.469V19a2 2 0 1 1-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
  );
}
function IconLocation() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-6 w-6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
    </svg>
  );
}
function IconChart() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-6 w-6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
    </svg>
  );
}
function IconUsers() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-6 w-6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
    </svg>
  );
}
function IconTrophy() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-6 w-6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 0 1 3 3h-15a3 3 0 0 1 3-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 0 1-.982-3.172M9.497 14.25a7.454 7.454 0 0 0 .981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 0 0 7.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 0 0 2.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 0 1 2.916.52 6.003 6.003 0 0 1-5.395 4.972m0 0a6.726 6.726 0 0 1-2.749 1.35m0 0a6.772 6.772 0 0 1-3.044 0" />
    </svg>
  );
}
function IconChat() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-6 w-6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.172 48.172 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
    </svg>
  );
}

// ── Data ───────────────────────────────────────────────────────────────────

const HERO_WORDS = ["Gaming Squad.", "IRL Meetup.", "Tournament Win.", "Next-Level Play."];

const STATS = [
  { to: 42000, suffix: "+", label: "Active Players" },
  { to: 1900,  suffix: "+", label: "Local Events" },
  { to: 12,    suffix: "ms", label: "Match Speed" },
  { to: 98,    suffix: "%",  label: "Match Quality" },
];

const FEATURES = [
  {
    icon: <IconNeural />,
    title: "Neural Matching",
    desc: "47 behavioral metrics analyzed in real-time to find ideal teammates in under 200ms.",
    badge: "12ms avg",
    accent: "cyan",
  },
  {
    icon: <IconLocation />,
    title: "Geo Meetups",
    desc: "Real-time radar for gaming events, LAN parties, and IRL meetups in your local area.",
    badge: "Live",
    accent: "emerald",
  },
  {
    icon: <IconChart />,
    title: "Skill Graph",
    desc: "Adaptive performance tracking across 200+ titles with ML-powered improvement insights.",
    badge: "200+ Games",
    accent: "violet",
  },
  {
    icon: <IconUsers />,
    title: "Squad Builder",
    desc: "AI-curated team compositions based on playstyle synergy, timezone, and skill tier.",
    badge: "AI",
    accent: "orange",
  },
  {
    icon: <IconTrophy />,
    title: "Tournament Hub",
    desc: "Automated brackets, prize pool management, and spectator streams for your events.",
    badge: "New",
    accent: "pink",
  },
  {
    icon: <IconChat />,
    title: "Real-time Chat",
    desc: "End-to-end encrypted, ultra-low-latency voice and text with in-game overlay support.",
    badge: "8ms",
    accent: "blue",
  },
];

const ACCENT: Record<string, { icon: string; badge: string }> = {
  cyan:   { icon: "text-cyan-400",   badge: "bg-cyan-400/10 text-cyan-300 border border-cyan-400/20" },
  emerald:{ icon: "text-emerald-400",badge: "bg-emerald-400/10 text-emerald-300 border border-emerald-400/20" },
  violet: { icon: "text-violet-400", badge: "bg-violet-400/10 text-violet-300 border border-violet-400/20" },
  orange: { icon: "text-orange-400", badge: "bg-orange-400/10 text-orange-300 border border-orange-400/20" },
  pink:   { icon: "text-pink-400",   badge: "bg-pink-400/10 text-pink-300 border border-pink-400/20" },
  blue:   { icon: "text-blue-400",   badge: "bg-blue-400/10 text-blue-300 border border-blue-400/20" },
};

const STEPS = [
  { n: "01", title: "Create Profile", desc: "AI-powered skill assessment across 200+ games builds your unique gaming fingerprint." },
  { n: "02", title: "Neural Analysis", desc: "47 behavioral metrics processed in real-time to find your perfect compatibility match." },
  { n: "03", title: "Connect & Play",  desc: "Instantly join squads, discover IRL events, and dominate the competition." },
];

// ── Animation variants ─────────────────────────────────────────────────────

const stagger: Variants = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.1 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};


// ── Neural Core Panel ─────────────────────────────────────────────────────

function NeuralCorePanel() {
  const [phase, setPhase] = useState<"scanning" | "found">("scanning");

  useEffect(() => {
    const t = setInterval(
      () => setPhase((p) => (p === "scanning" ? "found" : "scanning")),
      4200,
    );
    return () => clearInterval(t);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="glass-panel relative mx-auto w-full max-w-lg overflow-hidden rounded-[2rem] p-4 sm:p-6"
    >
      {/* Ambient glow orbs */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-8 -top-8 h-44 w-44 rounded-full bg-cyan-400/25 blur-3xl"
        animate={{ x: [0, 16, -10, 0], y: [0, -14, 16, 0] }}
        transition={{ repeat: Infinity, duration: 9, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -bottom-8 left-4 h-36 w-36 rounded-full bg-violet-400/20 blur-2xl"
        animate={{ x: [0, -12, 18, 0], y: [0, 14, -12, 0] }}
        transition={{ repeat: Infinity, duration: 11, ease: "easeInOut" }}
      />

      {/* Pulse rings */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden>
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border border-cyan-400/15"
            style={{ width: 160 + i * 70, height: 160 + i * 70 }}
            animate={{ scale: [0.85, 1.55], opacity: [0.35, 0] }}
            transition={{ repeat: Infinity, duration: 3.2, delay: i * 1.05, ease: "easeOut" }}
          />
        ))}
      </div>

      <div className="relative z-10 overflow-hidden rounded-3xl border border-white/12 bg-slate-900/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/6 px-5 py-3 text-[11px] uppercase tracking-widest">
          <div className="flex items-center gap-2">
            <motion.div
              className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]"
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ repeat: Infinity, duration: 1.8 }}
            />
            <span className="font-display text-cyan-200">GC Neural Core</span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/12 px-3 py-1 text-emerald-300">
            <span className="dot-live" />
            Live
          </span>
        </div>

        {/* Controller visual */}
        <div className="relative overflow-hidden bg-slate-950/60 px-5 py-4">
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent"
            animate={{ top: ["10%", "90%", "10%"] }}
            transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut" }}
          />
          <motion.svg
            viewBox="0 0 640 300"
            className="w-full drop-shadow-[0_0_24px_rgba(34,211,238,0.18)]"
            animate={{ y: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 5.5, ease: "easeInOut" }}
          >
            <defs>
              <linearGradient id="ctrlFill" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#e2e8f0" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#64748b" stopOpacity="0.30" />
              </linearGradient>
              <linearGradient id="glowLine" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%"   stopColor="#22d3ee" />
                <stop offset="40%"  stopColor="#a78bfa" />
                <stop offset="100%" stopColor="#4ade80" />
              </linearGradient>
              <linearGradient id="rimGlow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor="#22d3ee" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#4ade80" stopOpacity="0.1" />
              </linearGradient>
              <filter id="neonGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter id="softGlow" x="-10%" y="-10%" width="120%" height="120%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Controller body */}
            <path
              d="M123 96c31-16 74-24 130-24h134c56 0 99 8 130 24 28 15 47 39 53 68l13 62c8 37-14 73-51 84-27 8-58-2-74-24l-31-41H214l-31 41c-16 22-47 32-74 24-37-11-59-47-51-84l13-62c6-29 25-53 53-68Z"
              fill="url(#ctrlFill)"
              stroke="url(#rimGlow)"
              strokeWidth={1.5}
            />
            {/* D-pad */}
            <rect x="208" y="148" width="48" height="13" rx="5" fill="#0f172a" />
            <rect x="224" y="132" width="14" height="48" rx="5" fill="#0f172a" />
            {/* Face buttons */}
            <circle cx="408" cy="137" r="11" fill="#0f172a" />
            <circle cx="435" cy="161" r="11" fill="#0f172a" />
            <circle cx="435" cy="113" r="11" fill="#0f172a" />
            <circle cx="462" cy="137" r="11" fill="#0f172a" />
            {/* Button color dots */}
            <circle cx="408" cy="137" r="5" fill="#22d3ee" opacity="0.7" />
            <circle cx="435" cy="161" r="5" fill="#4ade80" opacity="0.7" />
            <circle cx="435" cy="113" r="5" fill="#f97316" opacity="0.7" />
            <circle cx="462" cy="137" r="5" fill="#a78bfa" opacity="0.7" />
            {/* Analog sticks */}
            <circle cx="284" cy="196" r="26" fill="#111827" />
            <motion.circle
              cx="284" cy="196" r="14" fill="#1e293b"
              animate={{ cx: [284, 289, 278, 284], cy: [196, 191, 202, 196] }}
              transition={{ repeat: Infinity, duration: 3.8, ease: "easeInOut" }}
            />
            <circle cx="364" cy="196" r="26" fill="#111827" />
            <motion.circle
              cx="364" cy="196" r="14" fill="#1e293b"
              animate={{ cx: [364, 358, 370, 364], cy: [196, 202, 190, 196] }}
              transition={{ repeat: Infinity, duration: 4.4, ease: "easeInOut" }}
            />
            {/* Neon glow strip */}
            <motion.path
              d="M196 218h248"
              stroke="url(#glowLine)" strokeWidth={5} strokeLinecap="round"
              filter="url(#neonGlow)"
              initial={{ pathLength: 0.05, opacity: 0.4 }}
              animate={{ pathLength: [0.05, 1, 0.25], opacity: [0.3, 1, 0.4] }}
              transition={{ repeat: Infinity, duration: 4.2, ease: "easeInOut" }}
            />
            {/* Shoulder glow hints */}
            <motion.rect x="140" y="72" width="60" height="10" rx="5"
              fill="#22d3ee" opacity="0"
              animate={{ opacity: [0, 0.5, 0] }}
              transition={{ repeat: Infinity, duration: 2.6, delay: 0.8 }}
              filter="url(#softGlow)"
            />
            <motion.rect x="440" y="72" width="60" height="10" rx="5"
              fill="#a78bfa" opacity="0"
              animate={{ opacity: [0, 0.5, 0] }}
              transition={{ repeat: Infinity, duration: 2.6, delay: 1.6 }}
              filter="url(#softGlow)"
            />
          </motion.svg>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-2 px-5 pb-1 pt-4 text-xs">
          {[
            { label: "Latency", value: "12ms",  color: "text-cyan-400",    border: "border-cyan-400/20" },
            { label: "Status",  value: "AI ON", color: "text-emerald-400", border: "border-emerald-400/20" },
            { label: "Squad",   value: "4 / 5", color: "text-violet-400",  border: "border-violet-400/20" },
          ].map(({ label, value, color, border }) => (
            <div key={label} className={`rounded-xl border ${border} bg-white/5 px-3 py-2.5`}>
              <p className="mb-0.5 text-[10px] text-slate-500">{label}</p>
              <p className={`font-display text-sm tracking-wider ${color}`}>{value}</p>
            </div>
          ))}
        </div>

        {/* Match status */}
        <div className="px-5 pb-5 pt-3">
          <AnimatePresence mode="wait">
            {phase === "scanning" ? (
              <motion.div
                key="scanning"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35 }}
                className="flex items-center gap-2 rounded-xl border border-cyan-400/20 bg-cyan-400/8 px-3.5 py-2.5 text-xs text-cyan-200"
              >
                <motion.span
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]"
                  animate={{ scale: [1, 1.6, 1], opacity: [1, 0.5, 1] }}
                  transition={{ repeat: Infinity, duration: 1.3 }}
                />
                Scanning · 47 metrics · 4,218 players in pool
              </motion.div>
            ) : (
              <motion.div
                key="found"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-2.5 text-xs text-emerald-300"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_8px_#4ade80]" />
                ✓ Match Found · NeonWolf4821 · 97% Compatibility
              </motion.div>
            )}
          </AnimatePresence>
          <div className="mt-3 flex flex-wrap gap-2 text-[10px]">
            {["Synergy 94%", "Skill Δ 0.2", "Timezone ✓", "Lang EN"].map((m) => (
              <span key={m} className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-slate-400">
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ── Esports ticker ─────────────────────────────────────────────────────────

const TICKER_ITEMS = [
  { icon: "🎯", text: "CS2 Premier Season Active" },
  { icon: "⚡", text: "Valorant Champions Tour 2025" },
  { icon: "🏆", text: "LoL Worlds Registration Open" },
  { icon: "🔥", text: "Apex Global Series Finals" },
  { icon: "🎮", text: "42,318 Players Online Now" },
  { icon: "🌀", text: "Fortnite Chapter 6 Season 3" },
  { icon: "🚀", text: "RLCS Spring Split" },
  { icon: "💎", text: "Women-Only Lobbies Now Live" },
  { icon: "📍", text: "Berlin LAN Event · May 22" },
];

function TickerBar() {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div className="relative overflow-hidden border-b border-white/6 bg-white/[0.015] py-2.5">
      <div className="ticker-track">
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex flex-shrink-0 items-center gap-2 px-6 text-[11px]">
            <span>{item.icon}</span>
            <span className="font-semibold uppercase tracking-widest text-slate-400">{item.text}</span>
            <span className="text-white/15">◆</span>
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#020617] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#020617] to-transparent" />
    </div>
  );
}

// ── Floating rank badges ────────────────────────────────────────────────────

const RANK_BADGES = [
  { text: "◆ DIAMOND", color: "#22d3ee", x: "6%",  y: "20%", delay: 0,   dur: 8  },
  { text: "★ MVP",     color: "#fbbf24", x: "85%", y: "12%", delay: 1.4, dur: 10 },
  { text: "ACE!",      color: "#f97316", x: "90%", y: "50%", delay: 0.7, dur: 9  },
  { text: "GG EZ",     color: "#4ade80", x: "3%",  y: "70%", delay: 2.1, dur: 11 },
  { text: "CLUTCH",    color: "#a78bfa", x: "78%", y: "76%", delay: 1.8, dur: 7  },
  { text: "TOP 1%",    color: "#ff4655", x: "12%", y: "84%", delay: 0.4, dur: 12 },
];

// ── Page ───────────────────────────────────────────────────────────────────

export default function HomePage() {
  const [betaOpen, setBetaOpen] = useState(false);

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#020617] text-white">
      <AnimatePresence>
        {betaOpen && <BetaModal onClose={() => setBetaOpen(false)} />}
      </AnimatePresence>

      {/* ── Animated background ── */}
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
        <div className="bg-grid absolute inset-0" />
        <motion.div
          className="absolute -left-72 -top-40 h-[800px] w-[800px] rounded-full bg-cyan-500/15 blur-[160px]"
          animate={{ x: [0, 90, -50, 0], y: [0, -70, 80, 0] }}
          transition={{ repeat: Infinity, duration: 24, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -right-56 top-1/3 h-[600px] w-[700px] rounded-full bg-violet-500/12 blur-[140px]"
          animate={{ x: [0, -70, 45, 0], y: [0, 55, -45, 0] }}
          transition={{ repeat: Infinity, duration: 30, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 left-1/4 h-[500px] w-[1000px] rounded-full bg-emerald-500/10 blur-[150px]"
          animate={{ scaleX: [1, 1.5, 0.7, 1], scaleY: [1, 0.6, 1.3, 1] }}
          transition={{ repeat: Infinity, duration: 22, ease: "easeInOut" }}
        />
      </div>

      {/* ── All content ── */}
      <div className="relative z-10">

        {/* ─────────── Navbar ─────────── */}
        <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 pt-7 sm:px-8">
          <Link
            href="#"
            className="font-display text-lg tracking-[0.22em] text-cyan-100 uppercase transition-colors hover:text-white"
          >
            GamerConnect
          </Link>

          <nav className="hidden items-center gap-7 text-sm text-slate-400 md:flex">
            {["Product", "API", "Pricing", "Docs"].map((item) => (
              <Link key={item} href="#" className="transition-colors hover:text-white">
                {item}
              </Link>
            ))}
          </nav>

          <button onClick={() => setBetaOpen(true)} className="btn-primary text-sm">
            Join Beta →
          </button>
        </header>

        {/* ─────────── Ticker ─────────── */}
        <TickerBar />

        {/* ─────────── Hero ─────────── */}
        <section className="relative mx-auto grid min-h-[calc(100vh-80px)] w-full max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
          {/* Floating rank badges */}
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            {RANK_BADGES.map((badge) => (
              <motion.div
                key={badge.text}
                className="absolute rounded-full border bg-white/[0.02] px-2.5 py-1 font-display text-[9px] font-bold tracking-widest backdrop-blur-sm"
                style={{ color: badge.color, borderColor: `${badge.color}25`, left: badge.x, top: badge.y }}
                animate={{ y: [0, -30, 0], opacity: [0.12, 0.38, 0.12] }}
                transition={{ duration: badge.dur, delay: badge.delay, repeat: Infinity, ease: "easeInOut" }}
              >
                {badge.text}
              </motion.div>
            ))}
          </div>
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-7 inline-flex w-fit items-center gap-2.5 rounded-full border border-white/12 bg-white/6 px-4 py-2 text-xs tracking-[0.26em] text-slate-300 uppercase backdrop-blur-xl"
            >
              <span className="dot-live" />
              <span>AI Gaming Platform</span>
              <span className="text-white/20">·</span>
              <span className="font-bold normal-case tracking-normal text-emerald-400">42,318 online</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1 }}
              className="font-display max-w-xl text-5xl leading-[1.04] sm:text-6xl lg:text-7xl"
            >
              <span className="glitch-text" data-text="Find Your">Find Your</span>
              <span className="mt-2 block min-h-[1.2em]">
                <RotatingText words={HERO_WORDS} />
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22 }}
              className="mt-6 max-w-md text-base leading-relaxed text-slate-400 sm:text-lg"
            >
              GamerConnect&apos;s neural AI matches you with perfect teammates, local events, and gaming communities — in seconds, not hours.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.36 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <button onClick={() => setBetaOpen(true)} className="btn-primary">
                Join Beta →
              </button>
              <Link href="/matchpool" className="btn-secondary">
                🎮 Try Match Pool
              </Link>
            </motion.div>

            {/* Inline stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55, duration: 0.7 }}
              className="mt-10 flex flex-wrap items-center gap-6"
            >
              {[
                ["42K+", "players matched"],
                ["1.9K", "IRL events"],
                ["12ms", "avg latency"],
              ].map(([val, label]) => (
                <div key={val} className="flex items-baseline gap-2">
                  <span className="font-display text-2xl text-white">{val}</span>
                  <span className="text-xs text-slate-500">{label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          <NeuralCorePanel />
        </section>

        {/* ─────────── Stats Band ─────────── */}
        <section className="border-y border-white/6 bg-white/[0.02] py-14 backdrop-blur-sm">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
              className="grid grid-cols-2 gap-8 sm:grid-cols-4"
            >
              {STATS.map(({ to, suffix, label }) => (
                <motion.div key={label} variants={fadeUp} className="text-center">
                  <p className="font-display text-4xl text-white sm:text-5xl">
                    <Counter to={to} suffix={suffix} />
                  </p>
                  <p className="mt-2 text-sm text-slate-500">{label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ─────────── Features ─────────── */}
        <section className="mx-auto w-full max-w-7xl px-5 py-28 sm:px-8">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="mb-16"
          >
            <motion.p variants={fadeUp} className="mb-3 text-xs tracking-[0.24em] text-cyan-400 uppercase">
              Platform Features
            </motion.p>
            <motion.h2 variants={fadeUp} className="font-display max-w-lg text-3xl text-white sm:text-4xl">
              Everything your squad needs,{" "}
              <span className="text-gradient-animate">powered by AI.</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              One platform for finding teammates, organizing events, and dominating every game you play.
            </motion.p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {FEATURES.map((f, i) => {
              const c = ACCENT[f.accent]!;
              return (
                <motion.div
                  key={f.title}
                  variants={fadeUp}
                  custom={i}
                  className="feature-card group cursor-default"
                >
                  {/* Icon box */}
                  <div className={`mb-5 inline-flex rounded-xl border border-white/10 bg-white/5 p-3 ${c.icon}`}>
                    {f.icon}
                  </div>

                  {/* Title + badge row */}
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <h3 className="font-display text-sm tracking-wider text-white uppercase">{f.title}</h3>
                    <span className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-semibold tracking-wider ${c.badge}`}>
                      {f.badge}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-sm leading-relaxed text-slate-400">{f.desc}</p>

                  {/* Hover arrow */}
                  <p className={`mt-5 flex items-center gap-1 text-xs ${c.icon} opacity-0 transition-opacity duration-200 group-hover:opacity-100`}>
                    Learn more →
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </section>

        {/* ─────────── How it works ─────────── */}
        <section className="border-t border-white/6 py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              className="mb-16 text-center"
            >
              <motion.p variants={fadeUp} className="mb-3 text-xs tracking-[0.24em] text-cyan-400 uppercase">
                How it works
              </motion.p>
              <motion.h2 variants={fadeUp} className="font-display text-3xl text-white sm:text-4xl">
                Three steps to your perfect squad.
              </motion.h2>
              <motion.p variants={fadeUp} className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-slate-400">
                No browsing, no guessing. Our AI handles everything so you can focus on the game.
              </motion.p>
            </motion.div>

            <div className="relative mt-16 grid gap-10 sm:grid-cols-3">
              {/* Connector line (desktop only) */}
              <div className="step-connector hidden sm:block" aria-hidden />

              {STEPS.map((step, i) => (
                <motion.div
                  key={step.n}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ delay: i * 0.18, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="relative text-center"
                >
                  <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-white/12 bg-white/6 backdrop-blur-sm">
                    <span className="font-display text-xl text-gradient-animate">{step.n}</span>
                  </div>
                  <h3 className="font-display mb-3 text-sm tracking-wider text-white uppercase">{step.title}</h3>
                  <p className="mx-auto max-w-xs text-sm leading-relaxed text-slate-400">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ─────────── Testimonials ─────────── */}
        <section className="border-t border-white/6 py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
              className="mb-14 text-center"
            >
              <p className="mb-3 text-xs tracking-[0.24em] text-cyan-400 uppercase">Community</p>
              <h2 className="font-display text-3xl text-white sm:text-4xl">Gamers love GamerConnect.</h2>
            </motion.div>

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="grid gap-4 sm:grid-cols-3"
            >
              {[
                { name: "Alex K.", role: "Ranked Competitor", quote: "Found my duo in 8 seconds. The AI actually understands playstyle compatibility — not just rank." },
                { name: "Sarah M.", role: "Casual Gamer", quote: "Met my entire IRL gaming crew through GC. We do weekly LAN parties now. Never thought that was possible through an app." },
                { name: "Marcus T.", role: "Tournament Organizer", quote: "Automated bracket generation alone saved us 3 hours per event. The spectator stream integration is insane." },
              ].map((t, i) => (
                <motion.div key={t.name} variants={fadeUp} custom={i} className="glass-card">
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400/30 to-violet-400/30 text-sm font-bold text-white">
                      {t.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{t.name}</p>
                      <p className="text-xs text-slate-500">{t.role}</p>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-300">&quot;{t.quote}&quot;</p>
                  <div className="mt-4 flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <span key={s} className="text-amber-400 text-sm">★</span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ─────────── Match Pool Teaser ─────────── */}
        <MatchPoolTeaser />

        {/* ─────────── CTA ─────────── */}
        <section className="py-28">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="gradient-border relative overflow-hidden rounded-3xl p-12 text-center"
            >
              {/* Inner glow */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-3xl"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(34,211,238,0.07) 0%, rgba(167,139,250,0.05) 40%, transparent 70%)",
                }}
              />

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 }}
                className="relative mb-3 text-xs tracking-[0.26em] text-cyan-400 uppercase"
              >
                Early Access · Free Forever
              </motion.p>

              <motion.h2
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.22 }}
                className="relative font-display text-4xl text-white sm:text-5xl"
              >
                Ready to find your{" "}
                <span className="text-gradient-animate">perfect squad?</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="relative mx-auto mt-5 max-w-md text-sm leading-relaxed text-slate-400"
              >
                Join 42,000+ gamers already on GamerConnect. Sign up in 30 seconds. No credit card required.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="relative mt-9 flex flex-wrap items-center justify-center gap-4"
              >
                <button onClick={() => setBetaOpen(true)} className="btn-primary px-8 py-4 text-base">
                  Join Beta for Free →
                </button>
                <Link href="/matchpool" className="btn-secondary px-8 py-4 text-base">
                  🎮 Try Match Pool
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ─────────── Footer ─────────── */}
        <footer className="border-t border-white/6 py-10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 text-sm text-slate-600 sm:flex-row sm:px-8">
            <span className="font-display text-xs tracking-[0.2em] text-slate-500 uppercase">GamerConnect</span>
            <p className="text-xs">© 2025 GamerConnect. All rights reserved.</p>
            <nav className="flex gap-5 text-xs">
              {["Privacy", "Terms", "Contact"].map((l) => (
                <Link key={l} href="#" className="transition-colors hover:text-slate-400">
                  {l}
                </Link>
              ))}
            </nav>
          </div>
        </footer>

      </div>
    </main>
  );
}
