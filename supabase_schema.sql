-- Create profiles table
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  nickname TEXT NOT NULL,
  avatar_url TEXT,
  total_points INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS for profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public profiles are viewable by everyone." ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users can insert their own profile." ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update own profile." ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Create matches table
CREATE TYPE match_status AS ENUM ('upcoming', 'in_progress', 'finished');

CREATE TABLE public.matches (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  home_team TEXT NOT NULL,
  away_team TEXT NOT NULL,
  home_score INTEGER,
  away_score INTEGER,
  start_time TIMESTAMP WITH TIME ZONE NOT NULL,
  status match_status DEFAULT 'upcoming',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS for matches
ALTER TABLE public.matches ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Matches are viewable by everyone." ON public.matches FOR SELECT USING (true);
-- Only admins should insert/update matches, so no public insert/update policies

-- Create groups table
CREATE TABLE public.groups (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  invite_code TEXT UNIQUE NOT NULL,
  created_by UUID REFERENCES public.profiles(id) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS for groups
ALTER TABLE public.groups ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Groups are viewable by members." ON public.groups FOR SELECT USING (
  auth.uid() IN (SELECT user_id FROM public.group_members WHERE group_id = id)
);
CREATE POLICY "Anyone can create a group." ON public.groups FOR INSERT WITH CHECK (auth.uid() = created_by);

-- Create group_members table
CREATE TABLE public.group_members (
  group_id UUID REFERENCES public.groups(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  joined_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  PRIMARY KEY (group_id, user_id)
);

-- Enable RLS for group_members
ALTER TABLE public.group_members ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Group members viewable by members." ON public.group_members FOR SELECT USING (
  auth.uid() IN (SELECT user_id FROM public.group_members WHERE group_id = public.group_members.group_id)
);
CREATE POLICY "Users can join groups." ON public.group_members FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Create predictions table
CREATE TABLE public.predictions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) NOT NULL,
  match_id UUID REFERENCES public.matches(id) NOT NULL,
  predicted_home_score INTEGER NOT NULL,
  predicted_away_score INTEGER NOT NULL,
  points_earned INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  UNIQUE (user_id, match_id) -- One prediction per user per match
);

-- Enable RLS for predictions
ALTER TABLE public.predictions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own predictions." ON public.predictions FOR SELECT USING (auth.uid() = user_id);
-- Allow users to view others' predictions ONLY IF the match has started
CREATE POLICY "Users can view others predictions if match started." ON public.predictions FOR SELECT USING (
  (SELECT status FROM public.matches WHERE id = match_id) != 'upcoming'
);
CREATE POLICY "Users can insert their own predictions." ON public.predictions FOR INSERT WITH CHECK (
  auth.uid() = user_id AND 
  (SELECT status FROM public.matches WHERE id = match_id) = 'upcoming'
);
CREATE POLICY "Users can update their own predictions before match starts." ON public.predictions FOR UPDATE USING (
  auth.uid() = user_id AND 
  (SELECT status FROM public.matches WHERE id = match_id) = 'upcoming'
);

-- Create a trigger to automatically create a profile after signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, nickname)
  VALUES (new.id, split_part(new.email, '@', 1));
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
