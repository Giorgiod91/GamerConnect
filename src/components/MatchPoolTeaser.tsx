"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const MOCK_PLAYERS = [
  {
    name: "NeonWolf4821",
    game: "CS2",
    emoji: "🎯",
    skill: "Advanced",
    skillIcon: "🟣",
    style: "Competitive",
    color: "#06b6d4",
    tags: ["⚔️ Ranked", "🇩🇪 DE"],
    online: true,
  },
  {
    name: "StormHawk2244",
    game: "Valorant",
    emoji: "⚡",
    skill: "Casual",
    skillIcon: "🔵",
    style: "Casual",
    color: "#10b981",
    tags: ["😎 Casual", "🤝 Meetup"],
    online: true,
    women: true,
  },
  {
    name: "PhantomX9933",
    game: "League of Legends",
    emoji: "🏆",
    skill: "Pro",
    skillIcon: "🔴",
    style: "Competitive",
    color: "#8b5cf6",
    tags: ["⚔️ Ranked", "📍 IRL"],
    online: true,
  },
];

const GAME_PILLS = [
  { emoji: "🎯", name: "CS2", color: "#f97316" },
  { emoji: "⚡", name: "Valorant", color: "#ff4655" },
  { emoji: "🏆", name: "LoL", color: "#c89b3c" },
  { emoji: "🔥", name: "Apex", color: "#fc4f00" },
  { emoji: "🌀", name: "Fortnite", color: "#00d4e4" },
  { emoji: "🚀", name: "Rocket League", color: "#0080ff" },
];

export default function MatchPoolTeaser() {
  return (
    <section className="relative overflow-hidden border-t border-white/5 px-5 py-28 sm:px-8">
      {/* Glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-[700px] -translate-x-1/2 rounded-full bg-cyan-500/5 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-1.5">
              <motion.span
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="h-1.5 w-1.5 rounded-full bg-cyan-400"
              />
              <span className="font-orbitron text-xs font-bold tracking-widest text-cyan-400 uppercase">
                Neu: Match Pool
              </span>
            </div>

            <h2 className="font-orbitron mb-4 text-3xl font-black leading-tight text-white sm:text-4xl">
              Finde Spieler,{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                die wirklich passen.
              </span>
            </h2>
            <p className="mb-6 max-w-md text-base leading-relaxed text-slate-400">
              Werde nach Spiel, Skill und Spielstil gematcht — in Sekunden. Für
              Ranked-Grinder, Casual-Zocker und echte Meetups in deiner Stadt.
            </p>

            {/* Feature list */}
            <ul className="mb-8 space-y-3">
              {[
                { icon: "🎮", text: "8+ Spiele: CS2, Valorant, LoL & mehr" },
                { icon: "⚡", text: "Echtzeit-Matching via Supabase Realtime" },
                { icon: "👩", text: "Women-Only Lobbies auf Wunsch" },
                { icon: "📍", text: "Real-Life Meetups in deiner Stadt" },
                { icon: "🏆", text: "Skill-Filter: Beginner bis Pro" },
              ].map((f) => (
                <li key={f.text} className="flex items-start gap-3 text-sm text-slate-300">
                  <span className="mt-0.5 flex-shrink-0 text-base">{f.icon}</span>
                  {f.text}
                </li>
              ))}
            </ul>

            {/* Game pills */}
            <div className="mb-8 flex flex-wrap gap-2">
              {GAME_PILLS.map((g) => (
                <span
                  key={g.name}
                  className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300"
                  style={{ borderColor: `${g.color}30` }}
                >
                  <span>{g.emoji}</span>
                  {g.name}
                </span>
              ))}
            </div>

            <Link href="/matchpool">
              <motion.div
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-6 py-3.5 font-orbitron text-sm font-bold text-black shadow-lg shadow-cyan-500/25"
              >
                🎮 Match Pool betreten
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </motion.div>
            </Link>
          </motion.div>

          {/* Right: Mock Player Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {/* Searching header mock */}
            <div className="mb-4 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
              <div className="flex items-center gap-2">
                <motion.div
                  animate={{ scale: [1, 1.4, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="h-2 w-2 rounded-full bg-emerald-400"
                />
                <span className="font-orbitron text-xs font-bold text-emerald-400">
                  3 Spieler gefunden
                </span>
              </div>
              <span className="text-xs text-slate-500">CS2 · Advanced</span>
            </div>

            {/* Player cards */}
            <div className="space-y-3">
              {MOCK_PLAYERS.map((p, i) => (
                <motion.div
                  key={p.name}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.12 }}
                  whileHover={{ x: -4, transition: { duration: 0.2 } }}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="relative flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl text-sm font-bold text-black"
                      style={{ backgroundColor: p.color }}
                    >
                      {p.name.slice(0, 2).toUpperCase()}
                      {p.online && (
                        <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#020617] bg-emerald-400" />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <p className="font-orbitron text-sm font-bold text-white">
                          {p.name}
                        </p>
                        {p.women && (
                          <span className="rounded-full bg-pink-500/20 px-1.5 py-0.5 text-[10px] text-pink-400">
                            👩
                          </span>
                        )}
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] text-slate-400">
                          {p.emoji} {p.game}
                        </span>
                        <span className="text-[10px] text-slate-600">·</span>
                        <span className="text-[11px] text-slate-400">
                          {p.skillIcon} {p.skill}
                        </span>
                        {p.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-full bg-white/10 px-1.5 py-0.5 text-[10px] text-slate-400"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-shrink-0 rounded-lg border border-cyan-400/40 bg-cyan-400/10 px-3 py-1.5 text-xs font-bold text-cyan-400"
                  >
                    Einladen
                  </motion.button>
                </motion.div>
              ))}
            </div>

            {/* Decorative glow behind cards */}
            <div className="pointer-events-none absolute -bottom-8 -right-8 h-48 w-48 rounded-full bg-cyan-500/10 blur-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
