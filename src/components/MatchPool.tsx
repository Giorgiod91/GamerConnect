"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase, type MatchPoolEntry } from "~/lib/supabase";

// ── Constants ────────────────────────────────────────────────────────────────

const GAMES = [
  { id: "cs2", name: "CS2", emoji: "🎯", color: "#f97316", players: "8.2M" },
  { id: "valorant", name: "Valorant", emoji: "⚡", color: "#ff4655", players: "14M" },
  { id: "lol", name: "League of Legends", emoji: "🏆", color: "#c89b3c", players: "11M" },
  { id: "apex", name: "Apex Legends", emoji: "🔥", color: "#fc4f00", players: "6M" },
  { id: "fortnite", name: "Fortnite", emoji: "🌀", color: "#00d4e4", players: "4M" },
  { id: "rocketleague", name: "Rocket League", emoji: "🚀", color: "#0080ff", players: "3M" },
  { id: "overwatch2", name: "Overwatch 2", emoji: "🛡️", color: "#f99e1a", players: "2.8M" },
  { id: "minecraft", name: "Minecraft", emoji: "⛏️", color: "#5d9b2f", players: "1.9M" },
];

const SKILL_LEVELS = [
  { id: "beginner", label: "Beginner", icon: "🟢", desc: "Neu im Spiel" },
  { id: "casual", label: "Casual", icon: "🔵", desc: "Spiel zum Spaß" },
  { id: "advanced", label: "Advanced", icon: "🟣", desc: "Erfahrener Spieler" },
  { id: "pro", label: "Pro / Ranked", icon: "🔴", desc: "Kompetitiver Grind" },
];

const PLAY_STYLES = [
  { id: "casual", label: "Casual", emoji: "😎", desc: "Entspannt zocken" },
  { id: "competitive", label: "Competitive", emoji: "⚔️", desc: "Ranked & Gewinnen" },
  { id: "meetup", label: "Real Meetup", emoji: "🤝", desc: "Im echten Leben treffen" },
];

const AVATAR_COLORS = [
  "#06b6d4", "#10b981", "#8b5cf6", "#f59e0b", "#ef4444", "#ec4899",
];

const GAMER_NAMES = [
  "NeonWolf", "CyberFox", "ShadowByte", "GlitchKing", "PixelRacer",
  "StormHawk", "IronClad", "VoidRunner", "NightBlade", "ArcLight",
  "PhantomX", "CodeBreaker", "QuantumAce", "ThunderLynx", "StarForge",
];

function randomName() {
  const name = GAMER_NAMES[Math.floor(Math.random() * GAMER_NAMES.length)]!;
  return `${name}${Math.floor(Math.random() * 9000) + 1000}`;
}

function randomColor() {
  return AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)]!;
}

type Step = "game" | "prefs" | "searching" | "lobby";

interface Prefs {
  skill: string;
  playStyle: string;
  genderFilter: "all" | "women";
  realMeetup: boolean;
}

// ── Sub-components ───────────────────────────────────────────────────────────

function GameCard({
  game,
  selected,
  onClick,
}: {
  game: (typeof GAMES)[0];
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.04, y: -4 }}
      whileTap={{ scale: 0.96 }}
      className={`relative flex flex-col items-center gap-2 rounded-2xl border p-4 text-center transition-colors ${
        selected
          ? "border-cyan-400 bg-cyan-400/10 shadow-lg shadow-cyan-400/20"
          : "border-white/10 bg-white/5 hover:border-white/20"
      }`}
    >
      {selected && (
        <motion.div
          layoutId="game-selected"
          className="absolute inset-0 rounded-2xl bg-cyan-400/5"
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
        />
      )}
      <span className="text-3xl">{game.emoji}</span>
      <span
        className="font-orbitron text-xs font-bold"
        style={{ color: selected ? game.color : "#94a3b8" }}
      >
        {game.name}
      </span>
      <span className="text-[10px] text-slate-500">{game.players} aktiv</span>
      {selected && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-cyan-400 text-[10px] text-black"
        >
          ✓
        </motion.div>
      )}
    </motion.button>
  );
}

function PlayerCard({
  player,
  onInvite,
}: {
  player: MatchPoolEntry;
  onInvite: (p: MatchPoolEntry) => void;
}) {
  const game = GAMES.find((g) => g.id === player.game);
  const skill = SKILL_LEVELS.find((s) => s.id === player.skill_level);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20, scale: 0.9 }}
      whileHover={{ y: -3 }}
      className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm"
    >
      <div className="flex items-center gap-3">
        {/* Avatar */}
        <div
          className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl text-sm font-bold text-black"
          style={{ backgroundColor: player.avatar_color }}
        >
          {player.username.slice(0, 2).toUpperCase()}
        </div>
        <div>
          <p className="font-orbitron text-sm font-bold text-white">
            {player.username}
          </p>
          <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] text-slate-400">
              {game?.emoji} {game?.name}
            </span>
            <span className="text-[10px] text-slate-600">·</span>
            <span className="text-[11px] text-slate-400">
              {skill?.icon} {skill?.label}
            </span>
            {player.play_style === "meetup" && (
              <span className="rounded-full bg-emerald-500/20 px-1.5 py-0.5 text-[10px] text-emerald-400">
                🤝 Meetup
              </span>
            )}
            {player.real_meetup && (
              <span className="rounded-full bg-violet-500/20 px-1.5 py-0.5 text-[10px] text-violet-400">
                📍 IRL
              </span>
            )}
            {player.gender_filter === "women" && (
              <span className="rounded-full bg-pink-500/20 px-1.5 py-0.5 text-[10px] text-pink-400">
                👩 Women
              </span>
            )}
          </div>
        </div>
      </div>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => onInvite(player)}
        className="flex-shrink-0 rounded-lg border border-cyan-400/40 bg-cyan-400/10 px-3 py-1.5 text-xs font-bold text-cyan-400 transition-colors hover:bg-cyan-400/20"
      >
        Einladen
      </motion.button>
    </motion.div>
  );
}

function RadarAnimation() {
  return (
    <div className="relative mx-auto flex h-32 w-32 items-center justify-center">
      {[1, 2, 3].map((i) => (
        <motion.div
          key={i}
          animate={{ scale: [1, 2.5], opacity: [0.6, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: i * 0.6, ease: "easeOut" }}
          className="absolute h-full w-full rounded-full border border-cyan-400/60"
        />
      ))}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        className="absolute h-full w-full rounded-full border-2 border-dashed border-cyan-400/20"
      />
      <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-cyan-400/20 text-2xl ring-2 ring-cyan-400/40">
        🎮
      </div>
    </div>
  );
}

// ── Main Component ───────────────────────────────────────────────────────────

export default function MatchPool() {
  const [step, setStep] = useState<Step>("game");
  const [selectedGame, setSelectedGame] = useState<string>("");
  const [myGender, setMyGender] = useState<"male" | "female" | "diverse" | "">("");
  const [prefs, setPrefs] = useState<Prefs>({
    skill: "casual",
    playStyle: "casual",
    genderFilter: "all",
    realMeetup: false,
  });
  const [players, setPlayers] = useState<MatchPoolEntry[]>([]);
  const [myId, setMyId] = useState<string>("");
  const [username] = useState(randomName);
  const [avatarColor] = useState(randomColor);
  const [invitedPlayer, setInvitedPlayer] = useState<MatchPoolEntry | null>(null);
  const channelRef = useRef<ReturnType<typeof supabase.channel> | null>(null);

  const leavePool = useCallback(async (id: string) => {
    if (!id) return;
    await supabase.from("match_pool").delete().eq("id", id);
    void channelRef.current?.unsubscribe();
  }, []);

  useEffect(() => {
    return () => {
      if (myId) void leavePool(myId);
    };
  }, [myId, leavePool]);

  async function enterPool() {
    const game = GAMES.find((g) => g.id === selectedGame);
    if (!game) return;

    setStep("searching");

    // Insert into pool
    const { data, error } = await supabase
      .from("match_pool")
      .insert({
        username,
        game: selectedGame,
        skill_level: prefs.skill,
        play_style: prefs.playStyle,
        gender_filter: prefs.genderFilter,
        real_meetup: prefs.realMeetup,
        avatar_color: avatarColor,
      })
      .select()
      .single<MatchPoolEntry>();

    if (error || !data) {
      console.error("Pool join error:", error);
      return;
    }
    setMyId(data.id);

    // Load existing players (same game)
    const { data: existing } = await supabase
      .from("match_pool")
      .select("*")
      .eq("game", selectedGame)
      .neq("id", data.id)
      .order("created_at", { ascending: false })
      .returns<MatchPoolEntry[]>();

    setPlayers(existing ?? []);

    // Subscribe to realtime changes
    const channel = supabase
      .channel(`match_pool_${selectedGame}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "match_pool",
          filter: `game=eq.${selectedGame}`,
        },
        (payload) => {
          const entry = payload.new as MatchPoolEntry;
          if (entry.id !== data.id) {
            setPlayers((prev) => [entry, ...prev]);
          }
        },
      )
      .on(
        "postgres_changes",
        { event: "DELETE", schema: "public", table: "match_pool" },
        (payload) => {
          setPlayers((prev) => prev.filter((p) => p.id !== payload.old.id));
        },
      )
      .subscribe();

    channelRef.current = channel;
  }

  async function handleInvite(player: MatchPoolEntry) {
    setInvitedPlayer(player);
    setStep("lobby");
    await leavePool(myId);
    setMyId("");
  }

  async function handleLeave() {
    await leavePool(myId);
    setMyId("");
    setPlayers([]);
    setInvitedPlayer(null);
    setStep("game");
    setSelectedGame("");
  }

  const currentGame = GAMES.find((g) => g.id === selectedGame);

  return (
    <div className="mx-auto w-full max-w-2xl">
      <AnimatePresence mode="wait">
        {/* ── Step 1: Game Selection ─────────────────────────────────── */}
        {step === "game" && (
          <motion.div
            key="game"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <h2 className="font-orbitron mb-2 text-xl font-bold text-white">
              Wähle dein Spiel
            </h2>
            <p className="mb-6 text-sm text-slate-400">
              Wir finden Mitspieler mit gleichem Skill und Spielstil.
            </p>
            <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {GAMES.map((game) => (
                <GameCard
                  key={game.id}
                  game={game}
                  selected={selectedGame === game.id}
                  onClick={() => setSelectedGame(game.id)}
                />
              ))}
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={!selectedGame}
              onClick={() => setStep("prefs")}
              className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 py-3.5 font-orbitron text-sm font-bold text-black shadow-lg shadow-cyan-500/25 transition-opacity disabled:opacity-30"
            >
              Weiter →
            </motion.button>
          </motion.div>
        )}

        {/* ── Step 2: Preferences ───────────────────────────────────── */}
        {step === "prefs" && (
          <motion.div
            key="prefs"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="text-2xl">{currentGame?.emoji}</span>
              <div>
                <h2 className="font-orbitron text-xl font-bold text-white">
                  Deine Präferenzen
                </h2>
                <p className="text-xs text-slate-400">{currentGame?.name}</p>
              </div>
            </div>

            {/* Skill Level */}
            <div className="mb-5">
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-slate-400">
                Skill Level
              </p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {SKILL_LEVELS.map((s) => (
                  <motion.button
                    key={s.id}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setPrefs((p) => ({ ...p, skill: s.id }))}
                    className={`flex flex-col items-center gap-1 rounded-xl border p-3 text-center transition-colors ${
                      prefs.skill === s.id
                        ? "border-cyan-400/60 bg-cyan-400/10 text-white"
                        : "border-white/10 bg-white/5 text-slate-400 hover:border-white/20"
                    }`}
                  >
                    <span className="text-lg">{s.icon}</span>
                    <span className="font-orbitron text-[11px] font-bold">{s.label}</span>
                    <span className="text-[10px] text-slate-500">{s.desc}</span>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Play Style */}
            <div className="mb-5">
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-slate-400">
                Spielstil
              </p>
              <div className="grid grid-cols-3 gap-2">
                {PLAY_STYLES.map((s) => (
                  <motion.button
                    key={s.id}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setPrefs((p) => ({ ...p, playStyle: s.id }))}
                    className={`flex flex-col items-center gap-1 rounded-xl border p-3 text-center transition-colors ${
                      prefs.playStyle === s.id
                        ? "border-emerald-400/60 bg-emerald-400/10 text-white"
                        : "border-white/10 bg-white/5 text-slate-400 hover:border-white/20"
                    }`}
                  >
                    <span className="text-xl">{s.emoji}</span>
                    <span className="font-orbitron text-[11px] font-bold">{s.label}</span>
                    <span className="text-[10px] text-slate-500">{s.desc}</span>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Gender selection */}
            <div className="mb-5">
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-slate-400">
                Ich bin
              </p>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: "male", label: "Mann", emoji: "👨" },
                    { id: "female", label: "Frau", emoji: "👩" },
                    { id: "diverse", label: "Divers", emoji: "🏳️‍🌈" },
                  ] as const
                ).map((g) => (
                  <motion.button
                    key={g.id}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => {
                      setMyGender(g.id);
                      if (g.id !== "female") {
                        setPrefs((p) => ({ ...p, genderFilter: "all" }));
                      }
                    }}
                    className={`flex flex-col items-center gap-1 rounded-xl border p-3 text-center transition-colors ${
                      myGender === g.id
                        ? "border-pink-400/60 bg-pink-400/10 text-white"
                        : "border-white/10 bg-white/5 text-slate-400 hover:border-white/20"
                    }`}
                  >
                    <span className="text-xl">{g.emoji}</span>
                    <span className="font-orbitron text-[11px] font-bold">{g.label}</span>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Toggles */}
            <div className="mb-6 space-y-3">
              <Toggle
                label="Nur Frauen"
                desc={
                  myGender !== "female"
                    ? "Nur für weibliche Spielerinnen verfügbar"
                    : "Werde nur mit weiblichen Spielerinnen gematcht"
                }
                emoji="👩"
                active={prefs.genderFilter === "women"}
                disabled={myGender !== "female"}
                color="pink"
                onToggle={() =>
                  setPrefs((p) => ({
                    ...p,
                    genderFilter: p.genderFilter === "women" ? "all" : "women",
                  }))
                }
              />
              <Toggle
                label="Real-Life Meetup"
                desc="Auch offline Treffen in deiner Stadt"
                emoji="📍"
                active={prefs.realMeetup}
                color="violet"
                onToggle={() => setPrefs((p) => ({ ...p, realMeetup: !p.realMeetup }))}
              />
            </div>

            <div className="flex gap-3">
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={() => setStep("game")}
                className="flex-1 rounded-xl border border-white/10 py-3.5 text-sm text-slate-400 hover:border-white/20"
              >
                ← Zurück
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={enterPool}
                className="flex-[3] rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 py-3.5 font-orbitron text-sm font-bold text-black shadow-lg shadow-cyan-500/25"
              >
                🎮 Match Pool betreten
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* ── Step 3: Searching ─────────────────────────────────────── */}
        {step === "searching" && (
          <motion.div
            key="searching"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="mb-8 text-center">
              <RadarAnimation />
              <motion.p
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="font-orbitron mt-4 text-sm font-bold text-cyan-400"
              >
                Suche Mitspieler…
              </motion.p>
              <p className="mt-1 text-xs text-slate-500">
                {currentGame?.emoji} {currentGame?.name} ·{" "}
                {SKILL_LEVELS.find((s) => s.id === prefs.skill)?.label}
              </p>
            </div>

            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                Im Pool ({players.length})
              </p>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleLeave}
                className="text-xs text-slate-600 hover:text-red-400"
              >
                Verlassen
              </motion.button>
            </div>

            <div className="space-y-2">
              <AnimatePresence>
                {players.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center py-10 text-center"
                  >
                    <p className="text-sm text-slate-500">
                      Noch keine anderen Spieler… warte kurz.
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      Du bist der Erste im Pool für {currentGame?.name}!
                    </p>
                  </motion.div>
                ) : (
                  players.map((p) => (
                    <PlayerCard key={p.id} player={p} onInvite={handleInvite} />
                  ))
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {/* ── Step 4: Lobby Created ─────────────────────────────────── */}
        {step === "lobby" && invitedPlayer && (
          <motion.div
            key="lobby"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="text-center"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 0.5 }}
              className="mb-4 text-6xl"
            >
              🎉
            </motion.div>
            <h2 className="font-orbitron mb-2 text-2xl font-bold text-white">
              Lobby erstellt!
            </h2>
            <p className="mb-6 text-sm text-slate-400">
              Du hast{" "}
              <span className="font-bold text-cyan-400">
                {invitedPlayer.username}
              </span>{" "}
              eingeladen.
            </p>

            <div className="mb-6 rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
                Lobby Mitglieder
              </p>
              <div className="flex justify-center gap-4">
                {[
                  { name: username, color: avatarColor },
                  { name: invitedPlayer.username, color: invitedPlayer.avatar_color },
                ].map((m) => (
                  <div key={m.name} className="flex flex-col items-center gap-2">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-xl text-sm font-bold text-black"
                      style={{ backgroundColor: m.color }}
                    >
                      {m.name.slice(0, 2).toUpperCase()}
                    </div>
                    <span className="font-orbitron text-xs text-white">{m.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-3">
                <span className="text-emerald-400">✓</span>
                <span className="text-sm text-emerald-300">
                  {currentGame?.emoji} {currentGame?.name} Lobby aktiv
                </span>
              </div>
              {prefs.realMeetup && (
                <div className="flex items-center gap-2 rounded-xl border border-violet-400/20 bg-violet-400/5 p-3">
                  <span className="text-violet-400">📍</span>
                  <span className="text-sm text-violet-300">
                    Real-Life Meetup aktiviert
                  </span>
                </div>
              )}
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleLeave}
              className="mt-6 w-full rounded-xl border border-white/10 py-3 text-sm text-slate-400 hover:border-white/20"
            >
              Neue Suche starten
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Toggle ────────────────────────────────────────────────────────────────────

function Toggle({
  label,
  desc,
  emoji,
  active,
  disabled = false,
  color,
  onToggle,
}: {
  label: string;
  desc: string;
  emoji: string;
  active: boolean;
  disabled?: boolean;
  color: "pink" | "violet";
  onToggle: () => void;
}) {
  const colors = {
    pink: { border: "border-pink-400/40", bg: "bg-pink-400/10", track: "bg-pink-500" },
    violet: { border: "border-violet-400/40", bg: "bg-violet-400/10", track: "bg-violet-500" },
  }[color];

  return (
    <button
      onClick={disabled ? undefined : onToggle}
      className={`flex w-full items-center justify-between rounded-xl border p-3 text-left transition-colors ${
        disabled
          ? "cursor-not-allowed border-white/5 bg-white/[0.02] opacity-40"
          : active
            ? `${colors.border} ${colors.bg}`
            : "border-white/10 bg-white/5"
      }`}
    >
      <div className="flex items-center gap-3">
        <span className="text-lg">{disabled ? "🔒" : emoji}</span>
        <div>
          <p className="text-sm font-semibold text-white">{label}</p>
          <p className="text-[11px] text-slate-500">{desc}</p>
        </div>
      </div>
      <div
        className={`relative h-6 w-11 flex-shrink-0 rounded-full transition-colors ${
          active && !disabled ? colors.track : "bg-white/10"
        }`}
      >
        <motion.div
          animate={{ x: active && !disabled ? 20 : 2 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className="absolute top-1 h-4 w-4 rounded-full bg-white shadow"
        />
      </div>
    </button>
  );
}
