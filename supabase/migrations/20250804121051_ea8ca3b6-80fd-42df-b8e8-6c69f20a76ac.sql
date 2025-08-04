-- Create the missing ebooks storage bucket
INSERT INTO storage.buckets (id, name, public) 
VALUES ('ebooks', 'ebooks', true);

-- Create storage policies for ebooks bucket
CREATE POLICY "Allow public read access on ebooks" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'ebooks');

CREATE POLICY "Allow public insert on ebooks" 
ON storage.objects 
FOR INSERT 
WITH CHECK (bucket_id = 'ebooks');

CREATE POLICY "Allow public update on ebooks" 
ON storage.objects 
FOR UPDATE 
USING (bucket_id = 'ebooks');

CREATE POLICY "Allow public delete on ebooks" 
ON storage.objects 
FOR DELETE 
USING (bucket_id = 'ebooks');