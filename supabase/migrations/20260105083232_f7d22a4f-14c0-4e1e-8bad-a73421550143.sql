-- Create enum for application status
CREATE TYPE public.application_status AS ENUM ('DIAJUKAN', 'DISETUJUI', 'DIPROSES', 'SELESAI');

-- Create enum for dispensation types
CREATE TYPE public.dispensation_type AS ENUM (
  'pembayaran_ukt',
  'cicilan_ukt',
  'penundaan_ukt',
  'keringanan_biaya',
  'refund',
  'lainnya'
);

-- Create admin_users table for authentication
CREATE TABLE public.admin_users (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id),
  UNIQUE(email)
);

-- Create applications table for student submissions
CREATE TABLE public.applications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  application_number TEXT NOT NULL UNIQUE,
  student_name TEXT NOT NULL,
  student_email TEXT NOT NULL,
  student_phone TEXT NOT NULL,
  student_nim TEXT,
  faculty TEXT,
  study_program TEXT,
  dispensation_type dispensation_type NOT NULL,
  amount DECIMAL(15,2),
  description TEXT NOT NULL,
  supporting_documents TEXT,
  status application_status NOT NULL DEFAULT 'DIAJUKAN',
  admin_notes TEXT,
  processed_by UUID REFERENCES public.admin_users(id),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create application_history table for tracking status changes
CREATE TABLE public.application_history (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  application_id UUID REFERENCES public.applications(id) ON DELETE CASCADE NOT NULL,
  previous_status application_status,
  new_status application_status NOT NULL,
  changed_by UUID REFERENCES public.admin_users(id),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.application_history ENABLE ROW LEVEL SECURITY;

-- RLS Policies for admin_users
CREATE POLICY "Admins can view all admin users"
ON public.admin_users
FOR SELECT
TO authenticated
USING (true);

CREATE POLICY "Admins can insert their own profile"
ON public.admin_users
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can update their own profile"
ON public.admin_users
FOR UPDATE
TO authenticated
USING (auth.uid() = user_id);

-- RLS Policies for applications - Public can insert (students), authenticated can manage
CREATE POLICY "Anyone can submit applications"
ON public.applications
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

CREATE POLICY "Anyone can view applications by email or number"
ON public.applications
FOR SELECT
TO anon, authenticated
USING (true);

CREATE POLICY "Authenticated users can update applications"
ON public.applications
FOR UPDATE
TO authenticated
USING (true);

CREATE POLICY "Authenticated users can delete applications"
ON public.applications
FOR DELETE
TO authenticated
USING (true);

-- RLS Policies for application_history
CREATE POLICY "Anyone can view application history"
ON public.application_history
FOR SELECT
TO anon, authenticated
USING (true);

CREATE POLICY "Authenticated users can insert history"
ON public.application_history
FOR INSERT
TO authenticated
WITH CHECK (true);

-- Function to generate application number
CREATE OR REPLACE FUNCTION public.generate_application_number()
RETURNS TRIGGER AS $$
BEGIN
  NEW.application_number := 'DKN-' || TO_CHAR(NOW(), 'YYYYMMDD') || '-' || LPAD(FLOOR(RANDOM() * 10000)::TEXT, 4, '0');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to auto-generate application number
CREATE TRIGGER set_application_number
BEFORE INSERT ON public.applications
FOR EACH ROW
EXECUTE FUNCTION public.generate_application_number();

-- Function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_admin_users_updated_at
BEFORE UPDATE ON public.admin_users
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_applications_updated_at
BEFORE UPDATE ON public.applications
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Function to track application status changes
CREATE OR REPLACE FUNCTION public.track_application_status_change()
RETURNS TRIGGER AS $$
BEGIN
  IF OLD.status IS DISTINCT FROM NEW.status THEN
    INSERT INTO public.application_history (application_id, previous_status, new_status, changed_by)
    VALUES (NEW.id, OLD.status, NEW.status, NEW.processed_by);
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to track status changes
CREATE TRIGGER track_status_change
AFTER UPDATE ON public.applications
FOR EACH ROW
EXECUTE FUNCTION public.track_application_status_change();