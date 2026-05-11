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

// ── Hero Slideshow ─────────────────────────────────────────────────────────

const SLIDE_DURATION = 3800; // ms per slide

// Slide 1: Match Found
function SlideMatchFound() {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest">
        <motion.span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#4ade80]"
          animate={{ scale: [1, 1.6, 1] }} transition={{ repeat: Infinity, duration: 1.4 }} />
        <span className="font-bold text-emerald-300">Match Found · 2.1s</span>
        <span className="ml-auto text-slate-600">47 metrics</span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {([
          { name: "NeonWolf4821", rank: "◆ DIAMOND", game: "🎯 CS2", kd: "1.84", wr: "68%", color: "#06b6d4" },
          { name: "PhantomX9933", rank: "◆ DIAMOND", game: "🎯 CS2", kd: "1.91", wr: "71%", color: "#8b5cf6" },
        ] as { name: string; rank: string; game: string; kd: string; wr: string; color: string }[]).map((p) => (
          <div key={p.name} className="rounded-xl border border-white/8 bg-white/[0.03] p-3 text-center">
            <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl text-sm font-black text-black"
              style={{ backgroundColor: p.color }}>
              {p.name.slice(0, 2).toUpperCase()}
            </div>
            <p className="font-display text-[11px] font-bold text-white">{p.name}</p>
            <p className="mt-0.5 text-[9px]" style={{ color: p.color }}>{p.rank}</p>
            <p className="mt-1 text-[9px] text-slate-500">{p.game}</p>
            <div className="mt-2 grid grid-cols-2 gap-1 text-[9px]">
              <div className="rounded-md bg-white/5 p-1"><span className="text-slate-600">K/D</span><br /><span className="font-bold text-white">{p.kd}</span></div>
              <div className="rounded-md bg-white/5 p-1"><span className="text-slate-600">WR</span><br /><span className="font-bold text-white">{p.wr}</span></div>
            </div>
          </div>
        ))}
      </div>
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[10px]">
          <span className="text-slate-500">Compatibility</span>
          <span className="font-bold text-emerald-400">97%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-white/8">
          <motion.div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-400"
            initial={{ width: 0 }} animate={{ width: "97%" }}
            transition={{ delay: 0.3, duration: 1.2, ease: [0.22, 1, 0.36, 1] }} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <button className="rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 py-2.5 text-[11px] font-black text-black shadow-lg shadow-emerald-500/30">
          ✓ Accept
        </button>
        <button className="rounded-xl border border-white/10 bg-white/5 py-2.5 text-[11px] font-bold text-slate-400">
          ✕ Skip
        </button>
      </div>
    </div>
  );
}

// Slide 2: Match Pool
function SlideMatchPool() {
  const players = [
    { name: "NeonWolf4821", game: "CS2",      emoji: "🎯", skill: "Advanced", color: "#06b6d4" },
    { name: "StormHawk99",  game: "Valorant",  emoji: "⚡", skill: "Casual",   color: "#10b981" },
    { name: "PhantomX9933", game: "LoL",       emoji: "🏆", skill: "Pro",      color: "#8b5cf6" },
  ];
  const filters = ["🎯 CS2", "⚡ Val", "🏆 LoL", "🔥 Apex"];
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-[10px]">
        <div className="flex items-center gap-1.5">
          <motion.span className="h-2 w-2 rounded-full bg-cyan-400"
            animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1.6 }} />
          <span className="font-bold uppercase tracking-widest text-cyan-300">Match Pool</span>
        </div>
        <span className="text-slate-500">4,218 online</span>
      </div>
      <div className="flex gap-1.5">
        {filters.map((f, i) => (
          <span key={f} className={`rounded-lg px-2 py-1 text-[10px] font-bold ${i === 0 ? "border border-cyan-400/30 bg-cyan-400/15 text-cyan-300" : "border border-white/8 bg-white/[0.03] text-slate-600"}`}>
            {f}
          </span>
        ))}
      </div>
      <div className="space-y-2">
        {players.map((p, i) => (
          <motion.div key={p.name}
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.12, duration: 0.45 }}
            className="flex items-center justify-between rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2.5"
          >
            <div className="flex items-center gap-2.5">
              <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[10px] font-black text-black"
                style={{ backgroundColor: p.color }}>
                {p.name.slice(0, 2).toUpperCase()}
                <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full border-2 border-[#0d1117] bg-emerald-400" />
              </div>
              <div>
                <p className="font-display text-[11px] font-bold text-white">{p.name}</p>
                <p className="text-[9px] text-slate-500">{p.emoji} {p.game} · <span style={{ color: p.color }}>{p.skill}</span></p>
              </div>
            </div>
            <button className="rounded-lg border border-cyan-400/25 bg-cyan-400/8 px-2.5 py-1 text-[10px] font-bold text-cyan-400">
              Invite
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// Slide 3: Tournament Live
function SlideTournament() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-[10px]">
        <div className="flex items-center gap-1.5">
          <span className="rounded-full bg-red-500/20 px-2 py-0.5 font-black text-red-400 uppercase tracking-widest">
            🔴 LIVE
          </span>
          <span className="font-bold text-violet-300 uppercase tracking-widest">CS2 Champions Cup</span>
        </div>
        <span className="text-slate-600">2,840 watching</span>
      </div>

      <div className="overflow-hidden rounded-xl border border-violet-500/20 bg-violet-500/5">
        <div className="border-b border-white/5 px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest text-slate-600">
          Semifinals · Round 3/5
        </div>
        <div className="flex items-center gap-3 px-3 py-4">
          <div className="flex flex-1 flex-col items-center gap-1">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/20 text-xl font-black text-cyan-300">NW</div>
            <p className="text-[10px] font-bold text-white">NeonWolf</p>
            <p className="text-[9px] text-cyan-400">◆ Diamond</p>
          </div>
          <div className="text-center">
            <div className="flex items-baseline gap-2">
              <motion.span className="font-display text-3xl font-black text-white"
                animate={{ opacity: [1, 0.6, 1] }} transition={{ repeat: Infinity, duration: 2.5 }}>
                16
              </motion.span>
              <span className="text-slate-600">:</span>
              <span className="font-display text-3xl font-black text-slate-400">14</span>
            </div>
            <p className="mt-0.5 text-[9px] text-slate-600">Best of 5</p>
          </div>
          <div className="flex flex-1 flex-col items-center gap-1">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-400/20 text-xl font-black text-violet-300">SH</div>
            <p className="text-[10px] font-bold text-white">StormHawk</p>
            <p className="text-[9px] text-violet-400">◆ Diamond</p>
          </div>
        </div>
      </div>

      <div className="space-y-1.5">
        {[
          { label: "Map 1 · Mirage", w: "16", l: "8", done: true },
          { label: "Map 2 · Inferno", w: "14", l: "16", done: true },
          { label: "Map 3 · Nuke", w: "16", l: "14", done: true },
        ].map((m) => (
          <div key={m.label} className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.02] px-3 py-1.5 text-[10px]">
            <span className="text-slate-500">{m.label}</span>
            <span className="font-bold text-white">{m.w} : {m.l}</span>
          </div>
        ))}
      </div>

      <button className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-violet-400 py-2.5 text-[11px] font-black text-white shadow-lg shadow-violet-500/30">
        🎬 Watch Stream
      </button>
    </div>
  );
}

// Slide 4: IRL Geo Meetup
function SlideGeoMeetup() {
  const events = [
    { name: "Berlin LAN Party",    dist: "2.3km", spots: 12, color: "#f97316", dot: "bg-orange-400" },
    { name: "Valorant Open Cup",   dist: "5.1km", spots: 4,  color: "#06b6d4", dot: "bg-cyan-400"   },
    { name: "Casual FPS Meetup",   dist: "8.4km", spots: 28, color: "#10b981", dot: "bg-emerald-400" },
  ];
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-[10px]">
        <div className="flex items-center gap-1.5">
          <motion.span className="h-2 w-2 rounded-full bg-orange-400"
            animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 2 }} />
          <span className="font-bold uppercase tracking-widest text-orange-300">Geo Radar · Berlin</span>
        </div>
        <span className="text-slate-600">3 events nearby</span>
      </div>

      {/* Radar ring visual */}
      <div className="relative flex h-28 w-full items-center justify-center overflow-hidden rounded-xl border border-white/8 bg-[#020617]">
        {[1, 2, 3].map((r) => (
          <div key={r} className="absolute rounded-full border border-orange-400/15"
            style={{ width: r * 64, height: r * 64 }} />
        ))}
        <motion.div className="absolute inset-0 rounded-xl"
          animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
          style={{ background: "conic-gradient(from 0deg, transparent 70%, rgba(249,115,22,0.18) 88%, transparent 100%)" }} />
        <span className="relative z-10 h-2 w-2 rounded-full bg-orange-400 shadow-[0_0_12px_#f97316]" />
        {events.map((e, i) => {
          const angles = [38, 130, 230];
          const radii  = [40, 55, 48];
          const x = Math.cos((angles[i]! * Math.PI) / 180) * radii[i]!;
          const y = Math.sin((angles[i]! * Math.PI) / 180) * radii[i]!;
          return (
            <motion.span key={e.name}
              className={`absolute h-2 w-2 rounded-full ${e.dot} shadow-lg`}
              style={{ transform: `translate(${x}px, ${y}px)` }}
              animate={{ scale: [1, 1.8, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ repeat: Infinity, duration: 2, delay: i * 0.5 }} />
          );
        })}
      </div>

      <div className="space-y-2">
        {events.map((e) => (
          <div key={e.name} className="flex items-center justify-between rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2.5">
            <div className="flex items-center gap-2.5">
              <span className={`h-2 w-2 rounded-full ${e.dot}`} />
              <div>
                <p className="font-display text-[11px] font-bold text-white">{e.name}</p>
                <p className="text-[9px] text-slate-500">{e.spots} spots left</p>
              </div>
            </div>
            <span className="text-[10px] font-bold" style={{ color: e.color }}>{e.dist} →</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const SLIDES = [
  { id: "match",      label: "⚡ Match",      accent: "#4ade80", component: <SlideMatchFound /> },
  { id: "pool",       label: "🎮 Pool",       accent: "#22d3ee", component: <SlideMatchPool  /> },
  { id: "tournament", label: "🏆 Tournament", accent: "#a78bfa", component: <SlideTournament /> },
  { id: "geo",        label: "📍 Meetup",     accent: "#f97316", component: <SlideGeoMeetup  /> },
] as const;

function HeroSlideshow({ onBeta }: { onBeta: () => void }) {
  const [idx, setIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = (startIdx: number) => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setProgress(0);
    const startTime = Date.now();
    intervalRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const p = Math.min(elapsed / SLIDE_DURATION, 1);
      setProgress(p);
      if (p >= 1) {
        setIdx((i) => (i + 1) % SLIDES.length);
        startTimer((startIdx + 1) % SLIDES.length);
      }
    }, 30);
  };

  useEffect(() => {
    startTimer(idx);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const goTo = (i: number) => {
    setIdx(i);
    startTimer(i);
  };

  const slide = SLIDES[idx]!;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="glass-panel relative mx-auto w-full max-w-lg overflow-hidden rounded-[2rem] p-4 sm:p-5"
    >
      {/* Ambient glow — color follows active slide */}
      <motion.div aria-hidden
        className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full blur-3xl"
        animate={{ backgroundColor: `${slide.accent}25` }}
        transition={{ duration: 0.8 }}
      />
      <motion.div aria-hidden
        className="pointer-events-none absolute -bottom-6 left-4 h-32 w-32 rounded-full blur-2xl"
        animate={{ backgroundColor: `${slide.accent}18` }}
        transition={{ duration: 0.8 }}
      />

      <div className="relative z-10 overflow-hidden rounded-3xl border border-white/12 bg-slate-900/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">

        {/* Slide tab bar */}
        <div className="flex border-b border-white/6">
          {SLIDES.map((s, i) => (
            <button
              key={s.id}
              onClick={() => goTo(i)}
              className={`flex-1 py-2.5 text-[9px] font-bold uppercase tracking-wider transition-colors ${
                i === idx ? "text-white" : "text-slate-600 hover:text-slate-400"
              }`}
              style={i === idx ? { color: slide.accent } : {}}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Progress bar under tabs */}
        <div className="h-px w-full bg-white/5">
          <motion.div
            className="h-full"
            style={{ width: `${progress * 100}%`, backgroundColor: slide.accent }}
            transition={{ duration: 0 }}
          />
        </div>

        {/* Slide content with cinematic transition */}
        <div className="min-h-[320px] p-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 36, scale: 1.04, filter: "blur(12px)" }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -24, scale: 0.93, filter: "blur(10px)" }}
              transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            >
              {slide.component}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer CTAs */}
        <div className="flex gap-2 border-t border-white/6 p-3">
          <Link
            href="/matchpool"
            className="flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2.5 text-[11px] font-black text-black shadow-md transition hover:brightness-110"
            style={{ background: `linear-gradient(135deg, ${slide.accent}, ${slide.accent}aa)` }}
          >
            🎮 Try Match Pool
          </Link>
          <button
            onClick={onBeta}
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-[11px] font-bold text-slate-400 transition hover:bg-white/10"
          >
            Join Beta
          </button>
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

          <HeroSlideshow onBeta={() => setBetaOpen(true)} />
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
