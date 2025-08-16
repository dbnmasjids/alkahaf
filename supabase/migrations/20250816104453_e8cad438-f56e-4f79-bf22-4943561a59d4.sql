-- Create enum for user roles
CREATE TYPE public.app_role AS ENUM ('admin', 'user');

-- Create profiles table for user data
CREATE TABLE public.profiles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE,
  display_name TEXT,
  role app_role NOT NULL DEFAULT 'user',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Create security definer function to check user role
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

-- Create function to get current user role
CREATE OR REPLACE FUNCTION public.get_current_user_role()
RETURNS app_role
LANGUAGE SQL
STABLE
SECURITY DEFINER
AS $$
  SELECT role FROM public.profiles WHERE user_id = auth.uid()
$$;

-- Profiles policies
CREATE POLICY "Users can view their own profile" 
ON public.profiles 
FOR SELECT 
USING (user_id = auth.uid());

CREATE POLICY "Users can update their own profile" 
ON public.profiles 
FOR UPDATE 
USING (user_id = auth.uid());

CREATE POLICY "Admins can view all profiles" 
ON public.profiles 
FOR SELECT 
USING (public.has_role(auth.uid(), 'admin'));

-- Update RLS policies for content tables to require admin role for modifications
DROP POLICY IF EXISTS "Authenticated users can insert articles" ON public.articles;
DROP POLICY IF EXISTS "Authenticated users can update articles" ON public.articles;
DROP POLICY IF EXISTS "Authenticated users can delete articles" ON public.articles;

CREATE POLICY "Admin can insert articles" 
ON public.articles 
FOR INSERT 
WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admin can update articles" 
ON public.articles 
FOR UPDATE 
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admin can delete articles" 
ON public.articles 
FOR DELETE 
USING (public.has_role(auth.uid(), 'admin'));

-- Update publications policies
DROP POLICY IF EXISTS "Authenticated users can insert publications" ON public.publications;
DROP POLICY IF EXISTS "Authenticated users can update publications" ON public.publications;
DROP POLICY IF EXISTS "Authenticated users can delete publications" ON public.publications;

CREATE POLICY "Admin can insert publications" 
ON public.publications 
FOR INSERT 
WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admin can update publications" 
ON public.publications 
FOR UPDATE 
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admin can delete publications" 
ON public.publications 
FOR DELETE 
USING (public.has_role(auth.uid(), 'admin'));

-- Update audio_tracks policies
DROP POLICY IF EXISTS "Authenticated users can insert audio tracks" ON public.audio_tracks;
DROP POLICY IF EXISTS "Authenticated users can update audio tracks" ON public.audio_tracks;
DROP POLICY IF EXISTS "Authenticated users can delete audio tracks" ON public.audio_tracks;

CREATE POLICY "Admin can insert audio tracks" 
ON public.audio_tracks 
FOR INSERT 
WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admin can update audio tracks" 
ON public.audio_tracks 
FOR UPDATE 
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admin can delete audio tracks" 
ON public.audio_tracks 
FOR DELETE 
USING (public.has_role(auth.uid(), 'admin'));

-- Update speakers policies
DROP POLICY IF EXISTS "Authenticated users can insert speakers" ON public.speakers;
DROP POLICY IF EXISTS "Authenticated users can update speakers" ON public.speakers;
DROP POLICY IF EXISTS "Authenticated users can delete speakers" ON public.speakers;

CREATE POLICY "Admin can insert speakers" 
ON public.speakers 
FOR INSERT 
WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admin can update speakers" 
ON public.speakers 
FOR UPDATE 
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admin can delete speakers" 
ON public.speakers 
FOR DELETE 
USING (public.has_role(auth.uid(), 'admin'));

-- Update welfare_projects policies
DROP POLICY IF EXISTS "Authenticated users can insert welfare projects" ON public.welfare_projects;
DROP POLICY IF EXISTS "Authenticated users can update welfare projects" ON public.welfare_projects;
DROP POLICY IF EXISTS "Authenticated users can delete welfare projects" ON public.welfare_projects;

CREATE POLICY "Admin can insert welfare projects" 
ON public.welfare_projects 
FOR INSERT 
WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admin can update welfare projects" 
ON public.welfare_projects 
FOR UPDATE 
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admin can delete welfare projects" 
ON public.welfare_projects 
FOR DELETE 
USING (public.has_role(auth.uid(), 'admin'));

-- Update notices policies
DROP POLICY IF EXISTS "Authenticated users can insert notices" ON public.notices;
DROP POLICY IF EXISTS "Authenticated users can update notices" ON public.notices;
DROP POLICY IF EXISTS "Authenticated users can delete notices" ON public.notices;

CREATE POLICY "Admin can insert notices" 
ON public.notices 
FOR INSERT 
WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admin can update notices" 
ON public.notices 
FOR UPDATE 
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admin can delete notices" 
ON public.notices 
FOR DELETE 
USING (public.has_role(auth.uid(), 'admin'));

-- Create trigger for profiles updated_at
CREATE TRIGGER update_profiles_updated_at
BEFORE UPDATE ON public.profiles
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Create function to handle new user registration
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE PLPGSQL
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (user_id, display_name, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data ->> 'display_name', NEW.email),
    'user'
  );
  RETURN NEW;
END;
$$;

-- Create trigger for new user registration
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW
EXECUTE FUNCTION public.handle_new_user();