-- Add DELETE policies for all content tables

-- Allow public delete on welfare_projects
CREATE POLICY "Allow public delete on welfare_projects" 
ON public.welfare_projects 
FOR DELETE 
USING (true);

-- Allow public delete on articles
CREATE POLICY "Allow public delete on articles" 
ON public.articles 
FOR DELETE 
USING (true);

-- Allow public delete on publications
CREATE POLICY "Allow public delete on publications" 
ON public.publications 
FOR DELETE 
USING (true);

-- Allow public delete on audio_tracks
CREATE POLICY "Allow public delete on audio_tracks" 
ON public.audio_tracks 
FOR DELETE 
USING (true);