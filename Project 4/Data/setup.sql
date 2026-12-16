-- Table setup
create table public.games(
  id            bigint generated always as identity primary key,    -- The database generates the id
  name          text not null,                                      -- Text, required
  genre         text not null,                                      -- Text, required
  developer     text not null,                                      -- Text, required
  playtime      integer not null check (playtime > -1),             -- A whole number, required, non-negative
  tags          text[] not null default '{}',                       -- A list of text, can be empty
  created_at    timestamptz not null default now()                  -- Automatically filled in
);

-- Row-Level Security
alter table public.games enable row level security;

-- Key Management
revoke all on public.games from anon, authenticated;
grant select, insert, update, delete on public.games to service_role;

-- Database Starting Data
insert into public.games (name, genre, developer, playtime, tags) values
  ('A Dance of Fire and Ice',   'Rhythm',         '7th Beat Games',      313,    array['Music', 'Difficult']),
  ('Celeste',                   'Platformer',     'Maddy Makes Games',   1034,   array['Indie', 'Story']),
  ('Pizza Tower',               'Platformer',     'Tour De Pizza',       124,    array['Fun', 'Replayable']),
  ('The Witness',               'Puzzle',         'Thekla, Inc.',        52,     array['Open World']),
  ('Deltarune',                 'RPG',            'tobyfox',             80,     array['Memorable', 'Episodic']),
  ('Tekken 8',                  'Fighting',       'Bandai Namco',        830,    array['Multiplayer', 'Difficult', '3D']),
  ('Melvor Idle',               'Idle',           'Games by Malcs',      990,    array['Casual']),
  ('Pokemon Legends: Z-A',      'RPG',            'Game Freak',          235,    array['Action', 'Open World']),
  ('Hollow Knight',             'Metroidvania',   'Team Cherry',         123,    array['Souls-like', 'Difficult']),
  ('Deadlock',                  'Shooter',        'Valve',               0,      array['MOBA', 'Third-person', 'Hero Shooter']);

-- Check Data
select * from public.games order by id;