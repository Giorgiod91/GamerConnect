"use client";

import { motion, type Variants, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import MatchPoolTeaser from "~/components/MatchPoolTeaser";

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

// ── Neural Core visual panel ───────────────────────────────────────────────

function NeuralCorePanel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="glass-panel relative mx-auto w-full max-w-lg overflow-hidden rounded-[2rem] p-4 sm:p-6"
    >
      {/* Inner glow orbs */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 rounded-full bg-cyan-400/20 blur-3xl"
        animate={{ x: [0, 14, -8, 0], y: [0, -12, 14, 0] }}
        transition={{ repeat: Infinity, duration: 9, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -bottom-6 left-4 h-28 w-28 rounded-full bg-violet-400/15 blur-2xl"
        animate={{ x: [0, -10, 16, 0], y: [0, 12, -10, 0] }}
        transition={{ repeat: Infinity, duration: 11, ease: "easeInOut" }}
      />

      <div className="relative z-10 overflow-hidden rounded-3xl border border-white/12 bg-slate-900/85 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between text-xs uppercase tracking-widest">
          <p className="font-display text-cyan-200">GC Neural Core</p>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/12 px-3 py-1 text-emerald-300">
            <span className="dot-live" />
            Live
          </span>
        </div>

        {/* Controller SVG with scan line */}
        <div className="relative overflow-hidden rounded-2xl bg-slate-950/60 py-2">
          <div className="scan-line" />
          <motion.svg
            viewBox="0 0 640 320"
            className="w-full"
            animate={{ y: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 5.5, ease: "easeInOut" }}
          >
            <defs>
              <linearGradient id="ctrlFill" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#e2e8f0" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.35" />
              </linearGradient>
              <linearGradient id="glowLine" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%"   stopColor="#22d3ee" />
                <stop offset="40%"  stopColor="#a78bfa" />
                <stop offset="100%" stopColor="#4ade80" />
              </linearGradient>
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <path
              d="M123 101c31-16 74-25 130-25h134c56 0 99 9 130 25 27 14 46 38 52 67l13 62c8 37-14 73-51 84-27 8-58-2-74-24l-31-41H214l-31 41c-16 22-47 32-74 24-37-11-59-47-51-84l13-62c6-29 25-53 52-67Z"
              fill="url(#ctrlFill)"
            />
            <rect x="210" y="150" width="48" height="14" rx="5" fill="#0f172a" />
            <rect x="226" y="134" width="14" height="48" rx="5" fill="#0f172a" />
            <circle cx="408" cy="140" r="12" fill="#0f172a" />
            <circle cx="436" cy="164" r="12" fill="#0f172a" />
            <circle cx="436" cy="116" r="12" fill="#0f172a" />
            <circle cx="464" cy="140" r="12" fill="#0f172a" />
            <circle cx="284" cy="202" r="26" fill="#111827" />
            <circle cx="364" cy="202" r="26" fill="#111827" />

            <motion.path
              d="M196 224h248"
              stroke="url(#glowLine)"
              strokeWidth={5}
              strokeLinecap="round"
              filter="url(#glow)"
              initial={{ pathLength: 0.05, opacity: 0.4 }}
              animate={{ pathLength: [0.05, 1, 0.25], opacity: [0.3, 1, 0.4] }}
              transition={{ repeat: Infinity, duration: 4.2, ease: "easeInOut" }}
            />
          </motion.svg>
        </div>

        {/* Stats row */}
        <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
          {[["Latency", "12ms"], ["Status", "AI ON"], ["Squad", "4 / 5"]].map(([label, value]) => (
            <div key={label} className="rounded-xl border border-white/10 bg-white/5 px-3 py-2.5">
              <p className="mb-0.5 text-[10px] text-slate-500">{label}</p>
              <p className="font-display tracking-wider text-white">{value}</p>
            </div>
          ))}
        </div>

        {/* Match status */}
        <motion.div
          className="mt-3 flex items-center gap-2 rounded-xl border border-cyan-400/20 bg-cyan-400/8 px-3.5 py-2.5 text-xs text-cyan-200"
          animate={{ opacity: [0.65, 1, 0.65] }}
          transition={{ repeat: Infinity, duration: 2.8 }}
        >
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
          Matching · Duo accepted in 2.1s · 47 metrics analyzed
        </motion.div>

        {/* Floating metric pills */}
        <div className="mt-3 flex flex-wrap gap-2 text-[10px]">
          {["Synergy 94%", "Skill Δ 0.2", "Timezone ✓", "Lang EN"].map((m) => (
            <span key={m} className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-slate-400">
              {m}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ── Page ───────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#020617] text-white">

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

          <Link href="#" className="btn-primary text-sm">
            Join Beta →
          </Link>
        </header>

        {/* ─────────── Hero ─────────── */}
        <section className="mx-auto grid min-h-[calc(100vh-80px)] w-full max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-7 inline-flex w-fit items-center gap-2.5 rounded-full border border-white/12 bg-white/6 px-4 py-2 text-xs tracking-[0.26em] text-slate-300 uppercase backdrop-blur-xl"
            >
              <span className="dot-live" />
              AI Gaming Platform · Now in Beta
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1 }}
              className="font-display max-w-xl text-5xl leading-[1.04] sm:text-6xl lg:text-7xl"
            >
              Find Your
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
              <Link href="#" className="btn-primary">
                Start AI Match →
              </Link>
              <Link href="#" className="btn-secondary">
                ▶ Watch Demo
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
                <Link href="#" className="btn-primary px-8 py-4 text-base">
                  Start for Free →
                </Link>
                <Link href="#" className="btn-secondary px-8 py-4 text-base">
                  Talk to Sales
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
