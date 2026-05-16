CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  plan TEXT DEFAULT 'free',
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE chat_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  mode TEXT NOT NULL,
  role TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE mood_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  mood INTEGER CHECK (mood BETWEEN 1 AND 10),
  sleep_hours NUMERIC,
  stress_level INTEGER CHECK (stress_level BETWEEN 1 AND 10),
  work_stress INTEGER CHECK (work_stress BETWEEN 1 AND 10),
  notes TEXT,
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE relationship_checkins (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  partner_name TEXT,
  connection_score INTEGER CHECK (connection_score BETWEEN 1 AND 10),
  trust_score INTEGER CHECK (trust_score BETWEEN 1 AND 10),
  needs TEXT,
  appreciation TEXT,
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  provider TEXT,
  provider_customer_id TEXT,
  status TEXT,
  plan TEXT,
  renews_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT now()
);
