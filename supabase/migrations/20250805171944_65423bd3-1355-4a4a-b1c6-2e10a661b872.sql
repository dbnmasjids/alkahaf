-- Create speakers table for dynamic speaker management
CREATE TABLE public.speakers (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  specialty TEXT,
  initials TEXT NOT NULL,
  color TEXT NOT NULL DEFAULT 'blue',
  folder_name TEXT NOT NULL UNIQUE,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.speakers ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (since this is a public-facing feature)
CREATE POLICY "Speakers are viewable by everyone" 
ON public.speakers 
FOR SELECT 
USING (true);

CREATE POLICY "Anyone can insert speakers" 
ON public.speakers 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Anyone can update speakers" 
ON public.speakers 
FOR UPDATE 
USING (true);

CREATE POLICY "Anyone can delete speakers" 
ON public.speakers 
FOR DELETE 
USING (true);

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_speakers_updated_at
BEFORE UPDATE ON public.speakers
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert existing speakers from the hardcoded list
INSERT INTO public.speakers (name, specialty, initials, color, folder_name) VALUES
('Moulana Imraan Kajee', 'Islamic Scholar', 'IK', 'blue', 'moulana-imraan-kajee'),
('Moulana Ahmed Patel', 'Hadith Expert', 'AP', 'green', 'moulana-ahmed-patel'),
('Moulana Ismail Mulla', 'Quran Reciter', 'IM', 'purple', 'moulana-ismail-mulla'),
('Moulana Yunus Patel', 'Spiritual Guide', 'YP', 'orange', 'moulana-yunus-patel'),
('Moulana Ebrahim Bham', 'Islamic History', 'EB', 'red', 'moulana-ebrahim-bham'),
('Moulana Sulayman Moola', 'Tafseer Scholar', 'SM', 'teal', 'moulana-sulayman-moola'),
('Moulana Abdool Kader', 'Fiqh Expert', 'AK', 'indigo', 'moulana-abdool-kader'),
('Moulana Haroon Abassomar', 'Hadith Scholar', 'HA', 'pink', 'moulana-haroon-abassomar'),
('Moulana Dawood Seedat', 'Islamic Ethics', 'DS', 'cyan', 'moulana-dawood-seedat'),
('Moulana Mohammed Iqbal', 'Philosophy', 'MI', 'amber', 'moulana-mohammed-iqbal'),
('Moulana Tariq Jameel', 'Preacher', 'TJ', 'emerald', 'moulana-tariq-jameel'),
('Moulana Fazlur Rahman', 'Islamic Studies', 'FR', 'violet', 'moulana-fazlur-rahman'),
('Moulana Abdul Hamid', 'Quran Scholar', 'AH', 'rose', 'moulana-abdul-hamid'),
('Moulana Riyadh ul Haq', 'Contemporary Issues', 'RH', 'sky', 'moulana-riyadh-ul-haq'),
('Moulana Husain Abdul Sattar', 'Spirituality', 'HS', 'lime', 'moulana-husain-abdul-sattar'),
('Moulana Zulfiqar Ahmad', 'Islamic Law', 'ZA', 'fuchsia', 'moulana-zulfiqar-ahmad'),
('Moulana Shabir Ally', 'Comparative Religion', 'SA', 'slate', 'moulana-shabir-ally'),
('Moulana Nouman Ali Khan', 'Quran Translation', 'NK', 'stone', 'moulana-nouman-ali-khan');