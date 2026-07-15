-- schema.sql
-- Alefaso io script io indray mandeha ao amin'ny Neon SQL editor
-- (na alefaso amin'ny "npm run migrate" avy any amin'ny backend)

CREATE TABLE IF NOT EXISTS profile (
  id SERIAL PRIMARY KEY,
  full_name TEXT NOT NULL DEFAULT 'Anarana Feno',
  title TEXT NOT NULL DEFAULT 'Développeur Informatique',
  bio TEXT NOT NULL DEFAULT 'Soraty eto ny mombamomba anao fohy.',
  email TEXT NOT NULL DEFAULT 'rasamimananafreddy@gmail.com',
  phone TEXT DEFAULT '',
  location TEXT DEFAULT 'Antananarivo, Madagasikara',
  photo_url TEXT DEFAULT '',
  cv_url TEXT DEFAULT '',
  github_url TEXT DEFAULT '',
  linkedin_url TEXT DEFAULT '',
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS projects (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  technologies TEXT DEFAULT '',       -- ohatra: "React, Node.js, PostgreSQL"
  image_url TEXT DEFAULT '',          -- sary demo
  video_url TEXT DEFAULT '',          -- rohy video demo (Youtube, Drive, sns)
  demo_url TEXT DEFAULT '',           -- rohy an'ilay projet velona
  github_url TEXT DEFAULT '',         -- rohy code source
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS messages (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  is_read BOOLEAN DEFAULT false
);

-- Asio andalana (row) iray default ho an'ny profile raha mbola tsy misy
INSERT INTO profile (full_name, title, bio, email)
SELECT 'Anarana Feno', 'Développeur Informatique', 'Soraty eto ny mombamomba anao fohy.', 'rasamimananafreddy@gmail.com'
WHERE NOT EXISTS (SELECT 1 FROM profile);
