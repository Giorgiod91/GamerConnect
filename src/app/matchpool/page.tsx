"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import MatchPool from "~/components/MatchPool";

export default function MatchPoolPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#020617] px-5 py-12 sm:px-8">
      {/* Background grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#06b6d4 1px, transparent 1px), linear-gradient(90deg, #06b6d4 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Glows */}
      <div className="pointer-events-none absolute left-1/4 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-500/8 blur-3xl" />
      <div className="pointer-events-none absolute right-1/4 top-40 h-72 w-72 rounded-full bg-emerald-500/8 blur-3xl" />

      <div className="relative mx-auto max-w-2xl">
        {/* Back link */}
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-slate-500 transition-colors hover:text-cyan-400"
        >
          ← Zurück
        </Link>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-1.5">
            <motion.span
              animate={{ scale: [1, 1.4, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="h-1.5 w-1.5 rounded-full bg-emerald-400"
            />
            <span className="font-orbitron text-xs font-bold tracking-widest text-cyan-400 uppercase">
              Match Pool — Live
            </span>
          </div>

          <h1 className="font-orbitron mb-3 text-3xl font-black text-white sm:text-4xl">
            Finde dein{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              Squad
            </span>
          </h1>
          <p className="mx-auto max-w-md text-sm leading-relaxed text-slate-400">
            Wähle dein Spiel, deinen Skill und werde mit echten Spielern in
            Echtzeit gematcht — für Ranked, Casual oder echte Meetups.
          </p>
        </motion.div>

        {/* Match Pool Component */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm"
        >
          <MatchPool />
        </motion.div>

        {/* Info footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-6 text-center text-xs text-slate-600"
        >
          Kein Account nötig · Realtime via Supabase · Daten werden nach 30 Min
          gelöscht
        </motion.p>
      </div>
    </main>
  );
}
