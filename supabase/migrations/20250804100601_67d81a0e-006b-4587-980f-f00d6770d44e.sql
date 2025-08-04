-- Create notices table for poster content
CREATE TABLE public.notices (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  poster_url TEXT NOT NULL,
  poster_file_name TEXT NOT NULL,
  event_date DATE,
  notice_type TEXT NOT NULL DEFAULT 'upcoming', -- upcoming, info, announcement
  priority INTEGER DEFAULT 0, -- for ordering
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.notices ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Allow public read access on notices" 
ON public.notices 
FOR SELECT 
USING (true);

-- Create policy for public insert
CREATE POLICY "Allow public insert on notices" 
ON public.notices 
FOR INSERT 
WITH CHECK (true);

-- Add trigger for automatic timestamp updates
CREATE TRIGGER update_notices_updated_at
BEFORE UPDATE ON public.notices
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert sample notices data using existing poster images
INSERT INTO public.notices (title, description, poster_url, poster_file_name, event_date, notice_type, priority) VALUES
('Signs of the Hour - Special Program', 'Join us for an enlightening discussion about the signs of the Hour according to Islamic teachings.', '/lovable-uploads/ea40fef9-8fb6-441f-af02-fcd42846058b.png', 'signs-of-hour-program.png', '2024-02-15', 'upcoming', 8),
('Zambia Programme Schedule', 'Complete schedule for upcoming Islamic programs and events in Zambia.', '/lovable-uploads/fe554b02-2364-4c3e-90c7-aeaba6af1385.png', 'zambia-schedule.png', '2024-02-20', 'upcoming', 7),
('Hazrat Moulana Fazlur Rahman Azmi Program', 'Special program featuring renowned Islamic scholar Hazrat Moulana Fazlur Rahman Azmi.', '/lovable-uploads/f725318d-2955-4deb-ab4a-286787b476c8.png', 'fazlur-rahman-program.png', '2024-02-25', 'upcoming', 6),
('Dilemmas Facing the Youth', 'Addressing contemporary challenges and providing Islamic guidance for today''s youth.', '/lovable-uploads/69b858b2-3663-4314-8fa3-eae5479148b3.png', 'youth-dilemmas.png', '2024-03-01', 'upcoming', 5),
('Turkey/Syria Earthquake Report', 'Humanitarian aid report and ongoing support for earthquake victims in Turkey and Syria.', '/lovable-uploads/b1ce7ce5-eac8-4226-9d40-857e1075611a.png', 'earthquake-report.png', '2024-01-15', 'info', 4),
('Zambia Programme Details', 'Detailed information about Islamic educational programs in Zambia.', '/lovable-uploads/791a675b-c150-4e6a-be54-48833a6c3613.png', 'zambia-details.png', '2024-02-10', 'info', 3),
('Islaahi Programme', 'Join our spiritual reformation and character development program.', '/lovable-uploads/d3ca1919-749b-43f7-a542-07776013dd2c.png', 'islaahi-programme.png', '2024-03-10', 'upcoming', 2),
('Annual Islaahi Jalsa', 'Annual gathering for spiritual reformation and community building.', '/lovable-uploads/514cf2b8-afa8-433c-b94e-af1f31443489.png', 'annual-jalsa.png', '2024-04-15', 'upcoming', 1);