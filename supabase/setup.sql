-- Run this in your Supabase SQL Editor (https://app.supabase.com → SQL Editor)

CREATE TABLE IF NOT EXISTS messages (
  id          uuid        DEFAULT gen_random_uuid() PRIMARY KEY,
  username    text        NOT NULL,
  content     text        NOT NULL CHECK (char_length(content) <= 280),
  created_at  timestamptz DEFAULT now() NOT NULL
);

-- Enable Row Level Security
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Anyone can read messages
CREATE POLICY "read_messages" ON messages
  FOR SELECT USING (true);

-- Anyone can insert messages
CREATE POLICY "insert_messages" ON messages
  FOR INSERT WITH CHECK (true);

-- Enable Realtime on the messages table
ALTER PUBLICATION supabase_realtime ADD TABLE messages;
