import { createClient } from "@supabase/supabase-js";
import { env } from "~/env";

export const supabase = createClient(
  env.NEXT_PUBLIC_SUPABASE_URL,
  env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
);

export interface ChatMessage {
  id: string;
  username: string;
  content: string;
  created_at: string;
}

export interface MatchPoolEntry {
  id: string;
  username: string;
  game: string;
  skill_level: string;
  play_style: string;
  gender_filter: string;
  real_meetup: boolean;
  avatar_color: string;
  created_at: string;
}

// SQL to run in Supabase dashboard:
// CREATE TABLE IF NOT EXISTS match_pool (
//   id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
//   username TEXT NOT NULL,
//   game TEXT NOT NULL,
//   skill_level TEXT NOT NULL DEFAULT 'casual',
//   play_style TEXT NOT NULL DEFAULT 'casual',
//   gender_filter TEXT NOT NULL DEFAULT 'all',
//   real_meetup BOOLEAN NOT NULL DEFAULT false,
//   avatar_color TEXT NOT NULL DEFAULT '#06b6d4',
//   created_at TIMESTAMPTZ DEFAULT NOW()
// );
// ALTER TABLE match_pool ENABLE ROW LEVEL SECURITY;
// CREATE POLICY "Allow all" ON match_pool FOR ALL USING (true) WITH CHECK (true);
