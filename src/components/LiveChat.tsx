"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { REALTIME_SUBSCRIBE_STATES } from "@supabase/supabase-js";
import { supabase, type ChatMessage } from "~/lib/supabase";

const GAMER_PREFIXES = ["Neon", "Shadow", "Cyber", "Dark", "Ghost", "Storm", "Iron", "Void", "Blaze", "Frost"];
const GAMER_SUFFIXES = ["Wolf", "Blade", "Raven", "Hawk", "Fox", "Knight", "Viper", "Phantom", "Titan", "Reaper"];

function randomGamerTag() {
  const p = GAMER_PREFIXES[Math.floor(Math.random() * GAMER_PREFIXES.length)]!;
  const s = GAMER_SUFFIXES[Math.floor(Math.random() * GAMER_SUFFIXES.length)]!;
  return `${p}${s}${Math.floor(Math.random() * 99 + 1)}`;
}

function getOrCreateUsername(): string {
  if (typeof window === "undefined") return "Player";
  const stored = localStorage.getItem("gc_username");
  if (stored) return stored;
  const tag = randomGamerTag();
  localStorage.setItem("gc_username", tag);
  return tag;
}

function timeAgo(iso: string): string {
  const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  return `${Math.floor(diff / 3600)}h ago`;
}

export default function LiveChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [username] = useState(getOrCreateUsername);
  const [sending, setSending] = useState(false);
  const [onlineCount, setOnlineCount] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Load recent messages and subscribe to realtime
  useEffect(() => {
    if (!open) return;

    setError(null);

    // Fetch last 50 messages
    void supabase
      .from("messages")
      .select("*")
      .order("created_at", { ascending: true })
      .limit(50)
      .then(({ data, error: fetchError }) => {
        if (fetchError) {
          setError("Could not load messages.");
          return;
        }
        setMessages((data as ChatMessage[]) ?? []);
      });

    // Realtime subscription
    const channel = supabase
      .channel("public:messages")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "messages" },
        (payload) => {
          setMessages((prev) => [...prev, payload.new as ChatMessage]);
        },
      )
      .on("presence", { event: "sync" }, () => {
        const state = channel.presenceState();
        setOnlineCount(Object.keys(state).length);
      })
      .subscribe((status) => {
        if (status === REALTIME_SUBSCRIBE_STATES.SUBSCRIBED) {
          void channel.track({ username });
        }
      });

    return () => {
      void supabase.removeChannel(channel);
    };
  }, [open, username]);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (open) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open]);

  // Focus input when opened
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 300);
  }, [open]);

  async function sendMessage() {
    const text = input.trim();
    if (!text || sending) return;
    setSending(true);
    setInput("");

    const { error: insertError } = await supabase
      .from("messages")
      .insert({ username, content: text });

    if (insertError) {
      setError("Failed to send. Try again.");
      setInput(text);
    }
    setSending(false);
  }

  function handleKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void sendMessage();
    }
  }

  return (
    <>
      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-24 right-5 z-50 flex w-[340px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900/95 shadow-[0_32px_80px_rgba(0,0,0,0.7),0_0_60px_rgba(34,211,238,0.06)] backdrop-blur-2xl sm:right-8"
            style={{ maxHeight: "480px" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/8 bg-slate-950/60 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="dot-live" />
                <span className="font-display text-xs tracking-widest text-cyan-200 uppercase">
                  Global Chat
                </span>
              </div>
              <div className="flex items-center gap-3">
                {onlineCount > 0 && (
                  <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 text-[10px] text-emerald-300">
                    {onlineCount} online
                  </span>
                )}
                <button
                  onClick={() => setOpen(false)}
                  className="text-slate-500 transition-colors hover:text-white"
                  aria-label="Close chat"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Your tag */}
            <div className="border-b border-white/5 bg-slate-950/40 px-4 py-2">
              <span className="text-[10px] text-slate-500">
                Chatting as{" "}
                <span className="font-semibold text-cyan-400">{username}</span>
              </span>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3" style={{ minHeight: 0, maxHeight: "280px" }}>
              {error && (
                <p className="rounded-lg border border-red-400/20 bg-red-400/8 px-3 py-2 text-xs text-red-300">
                  {error}
                </p>
              )}
              {messages.length === 0 && !error && (
                <p className="py-8 text-center text-xs text-slate-600">
                  No messages yet. Say hi!
                </p>
              )}
              {messages.map((msg) => {
                const isOwn = msg.username === username;
                return (
                  <div key={msg.id} className={`flex flex-col gap-0.5 ${isOwn ? "items-end" : "items-start"}`}>
                    <div className="flex items-baseline gap-2">
                      {!isOwn && (
                        <span className="text-[10px] font-semibold text-violet-400">{msg.username}</span>
                      )}
                      <span className="text-[9px] text-slate-600">{timeAgo(msg.created_at)}</span>
                      {isOwn && (
                        <span className="text-[10px] font-semibold text-cyan-400">{msg.username}</span>
                      )}
                    </div>
                    <div
                      className={`max-w-[85%] rounded-xl px-3 py-2 text-xs leading-relaxed ${
                        isOwn
                          ? "rounded-tr-sm bg-cyan-500/20 text-cyan-100 border border-cyan-500/20"
                          : "rounded-tl-sm bg-white/6 text-slate-200 border border-white/8"
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                );
              })}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="border-t border-white/8 p-3">
              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 focus-within:border-cyan-400/40 focus-within:bg-white/7 transition-colors">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKey}
                  placeholder="Type a message..."
                  maxLength={280}
                  className="min-w-0 flex-1 bg-transparent text-xs text-white placeholder-slate-600 outline-none"
                />
                <button
                  onClick={() => void sendMessage()}
                  disabled={!input.trim() || sending}
                  className="shrink-0 rounded-lg bg-cyan-500/80 px-3 py-1.5 text-[10px] font-bold tracking-wider text-slate-900 transition-all hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-30 uppercase"
                >
                  Send
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle button */}
      <motion.button
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-cyan-400/30 bg-gradient-to-br from-cyan-500 to-cyan-600 shadow-[0_8px_32px_rgba(34,211,238,0.4)] transition-shadow hover:shadow-[0_8px_48px_rgba(34,211,238,0.6)] sm:right-8"
        aria-label={open ? "Close chat" : "Open chat"}
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.svg
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              viewBox="0 0 24 24"
              fill="none"
              stroke="#020617"
              strokeWidth={2.5}
              className="h-6 w-6"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </motion.svg>
          ) : (
            <motion.svg
              key="chat"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              viewBox="0 0 24 24"
              fill="none"
              stroke="#020617"
              strokeWidth={2}
              className="h-6 w-6"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.172 48.172 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
            </motion.svg>
          )}
        </AnimatePresence>
      </motion.button>
    </>
  );
}
