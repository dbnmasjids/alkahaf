-- Fix security vulnerability: Restrict write operations to authenticated users only
-- Keep public read access for content consumption

-- Drop all existing overly permissive policies
DROP POLICY IF EXISTS "Allow public delete on articles" ON public.articles;
DROP POLICY IF EXISTS "Allow public insert on articles" ON public.articles;
DROP POLICY IF EXISTS "Allow public read access on articles" ON public.articles;

DROP POLICY IF EXISTS "Anyone can delete speakers" ON public.speakers;
DROP POLICY IF EXISTS "Anyone can insert speakers" ON public.speakers;
DROP POLICY IF EXISTS "Anyone can update speakers" ON public.speakers;
DROP POLICY IF EXISTS "Speakers are viewable by everyone" ON public.speakers;

DROP POLICY IF EXISTS "Allow public delete on welfare_projects" ON public.welfare_projects;
DROP POLICY IF EXISTS "Allow public insert on welfare_projects" ON public.welfare_projects;
DROP POLICY IF EXISTS "Allow public read access on welfare_projects" ON public.welfare_projects;

DROP POLICY IF EXISTS "Allow public delete on notices" ON public.notices;
DROP POLICY IF EXISTS "Allow public insert on notices" ON public.notices;
DROP POLICY IF EXISTS "Allow public read access on notices" ON public.notices;
DROP POLICY IF EXISTS "Allow public update on notices" ON public.notices;

DROP POLICY IF EXISTS "Allow public delete on publications" ON public.publications;
DROP POLICY IF EXISTS "Allow public insert on publications" ON public.publications;
DROP POLICY IF EXISTS "Allow public read access on publications" ON public.publications;

DROP POLICY IF EXISTS "Allow public delete on audio_tracks" ON public.audio_tracks;
DROP POLICY IF EXISTS "Allow public insert on audio_tracks" ON public.audio_tracks;
DROP POLICY IF EXISTS "Allow public read access on audio_tracks" ON public.audio_tracks;

-- Create secure policies: Public read access, authenticated-only write access

-- Articles table policies
CREATE POLICY "Public can read articles" ON public.articles
  FOR SELECT USING (true);

CREATE POLICY "Authenticated users can insert articles" ON public.articles
  FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "Authenticated users can update articles" ON public.articles
  FOR UPDATE TO authenticated USING (true);

CREATE POLICY "Authenticated users can delete articles" ON public.articles
  FOR DELETE TO authenticated USING (true);

-- Speakers table policies
CREATE POLICY "Public can read speakers" ON public.speakers
  FOR SELECT USING (true);

CREATE POLICY "Authenticated users can insert speakers" ON public.speakers
  FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "Authenticated users can update speakers" ON public.speakers
  FOR UPDATE TO authenticated USING (true);

CREATE POLICY "Authenticated users can delete speakers" ON public.speakers
  FOR DELETE TO authenticated USING (true);

-- Welfare projects table policies
CREATE POLICY "Public can read welfare projects" ON public.welfare_projects
  FOR SELECT USING (true);

CREATE POLICY "Authenticated users can insert welfare projects" ON public.welfare_projects
  FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "Authenticated users can update welfare projects" ON public.welfare_projects
  FOR UPDATE TO authenticated USING (true);

CREATE POLICY "Authenticated users can delete welfare projects" ON public.welfare_projects
  FOR DELETE TO authenticated USING (true);

-- Notices table policies
CREATE POLICY "Public can read notices" ON public.notices
  FOR SELECT USING (true);

CREATE POLICY "Authenticated users can insert notices" ON public.notices
  FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "Authenticated users can update notices" ON public.notices
  FOR UPDATE TO authenticated USING (true);

CREATE POLICY "Authenticated users can delete notices" ON public.notices
  FOR DELETE TO authenticated USING (true);

-- Publications table policies
CREATE POLICY "Public can read publications" ON public.publications
  FOR SELECT USING (true);

CREATE POLICY "Authenticated users can insert publications" ON public.publications
  FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "Authenticated users can update publications" ON public.publications
  FOR UPDATE TO authenticated USING (true);

CREATE POLICY "Authenticated users can delete publications" ON public.publications
  FOR DELETE TO authenticated USING (true);

-- Audio tracks table policies
CREATE POLICY "Public can read audio tracks" ON public.audio_tracks
  FOR SELECT USING (true);

CREATE POLICY "Authenticated users can insert audio tracks" ON public.audio_tracks
  FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "Authenticated users can update audio tracks" ON public.audio_tracks
  FOR UPDATE TO authenticated USING (true);

CREATE POLICY "Authenticated users can delete audio tracks" ON public.audio_tracks
  FOR DELETE TO authenticated USING (true);