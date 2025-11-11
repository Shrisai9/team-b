-- Create players table
CREATE TABLE players (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  jersey_number INTEGER NOT NULL,
  position VARCHAR(50) NOT NULL,
  matches INTEGER DEFAULT 0,
  goals INTEGER DEFAULT 0,
  assists INTEGER DEFAULT 0,
  cards_yellow INTEGER DEFAULT 0,
  cards_red INTEGER DEFAULT 0,
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create fixtures table
CREATE TABLE fixtures (
  id SERIAL PRIMARY KEY,
  opponent VARCHAR(255) NOT NULL,
  date DATE NOT NULL,
  location VARCHAR(255) NOT NULL,
  tournament VARCHAR(255),
  status VARCHAR(50) DEFAULT 'upcoming', -- upcoming, completed
  final_score VARCHAR(20), -- e.g., "2-1"
  goal_scorers TEXT, -- JSON string or comma-separated
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create contacts table
CREATE TABLE contacts (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  mobile VARCHAR(20) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE players ENABLE ROW LEVEL SECURITY;
ALTER TABLE fixtures ENABLE ROW LEVEL SECURITY;
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

-- Create policies (adjust as needed for your auth setup)
-- For now, allow all operations for authenticated users
CREATE POLICY "Allow all operations for authenticated users on players" ON players
FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Allow all operations for authenticated users on fixtures" ON fixtures
FOR ALL USING (auth.role() = 'authenticated');

-- For contacts, allow insert for everyone, select/update/delete for authenticated
CREATE POLICY "Allow insert for everyone on contacts" ON contacts
FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow all operations for authenticated users on contacts" ON contacts
FOR ALL USING (auth.role() = 'authenticated');
