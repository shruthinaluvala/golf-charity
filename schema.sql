-- Supabase Postgres Schema for Golf Charity Platform

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. Charities Table
create table public.charities (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  description text,
  image_url text,
  website_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Insert some dummy charities
insert into public.charities (name, description, image_url) values
  ('First Tee', 'Impacting the lives of young people by providing educational programs that build character through golf.', 'https://images.unsplash.com/photo-1593111774240-d529f12cf416?auto=format&fit=crop&q=80&w=400'),
  ('Golfers Against Cancer', 'Raising funds for cancer research through the golfing community.', 'https://images.unsplash.com/photo-1535139262971-c5184570f812?auto=format&fit=crop&q=80&w=400');

-- 2. User Profiles Table (Extends Supabase Auth)
create table public.profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  email text not null,
  role text default 'user' check (role in ('user', 'admin')),
  stripe_customer_id text,
  stripe_subscription_id text,
  subscription_status text default 'inactive', -- active, inactive, past_due
  subscription_plan text, -- monthly, yearly
  selected_charity_id uuid references public.charities(id),
  charity_percentage numeric default 10.0 check (charity_percentage >= 10.0),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Note: In a real environment, you'd set up a trigger on auth.users to auto-insert a profile

-- 3. Scores Table (Stableford 1-45)
create table public.scores (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade,
  score integer not null check (score >= 1 and score <= 45),
  played_at date not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. Draws Table
create table public.draws (
  id uuid default uuid_generate_v4() primary key,
  month text not null, -- e.g. "March"
  year integer not null,
  winning_numbers integer[] not null, -- Array of 5 numbers
  total_pool numeric default 0,
  jackpot_rolled_over numeric default 0,
  status text default 'pending' check (status in ('pending', 'published')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 5. Winners Table
create table public.winners (
  id uuid default uuid_generate_v4() primary key,
  draw_id uuid references public.draws(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  match_type integer not null check (match_type in (3, 4, 5)),
  prize_amount numeric not null,
  proof_url text, -- Storage link
  status text default 'pending' check (status in ('pending', 'approved', 'paid', 'rejected')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS (Row Level Security) Policies
alter table public.profiles enable row level security;
alter table public.scores enable row level security;
alter table public.charities enable row level security;
alter table public.draws enable row level security;
alter table public.winners enable row level security;

-- Profiles: Users can select their own profile, Admins can select all
create policy "Users can view own profile" 
on public.profiles for select using (auth.uid() = id);

create policy "Users can update own profile" 
on public.profiles for update using (auth.uid() = id);

-- Scores: Users can insert and read their own
create policy "Users can manage own scores" 
on public.scores for all using (auth.uid() = user_id);

-- Charities: Everyone can read
create policy "Anyone can read charities"
on public.charities for select using (true);

-- Draws: Everyone can read published
create policy "Anyone can read published draws"
on public.draws for select using (status = 'published');

-- Winners: Winners can see their own, everyone can see approved?
create policy "Users can view own wins"
on public.winners for select using (auth.uid() = user_id);
create policy "Users can view approved winners"
on public.winners for select using (status = 'paid' or status = 'approved');
