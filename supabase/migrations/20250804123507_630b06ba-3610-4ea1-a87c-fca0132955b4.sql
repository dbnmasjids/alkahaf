-- Create welfare_projects table
CREATE TABLE public.welfare_projects (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  location TEXT,
  status TEXT NOT NULL DEFAULT 'ongoing',
  target_amount NUMERIC,
  current_amount NUMERIC DEFAULT 0,
  beneficiaries INTEGER,
  start_date DATE,
  end_date DATE,
  image_url TEXT,
  image_file_name TEXT,
  priority INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.welfare_projects ENABLE ROW LEVEL SECURITY;

-- Create policies for public access
CREATE POLICY "Allow public read access on welfare_projects" 
ON public.welfare_projects 
FOR SELECT 
USING (true);

CREATE POLICY "Allow public insert on welfare_projects" 
ON public.welfare_projects 
FOR INSERT 
WITH CHECK (true);

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_welfare_projects_updated_at
BEFORE UPDATE ON public.welfare_projects
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();