-- Make application_number have a default value so insert works without it
ALTER TABLE public.applications 
ALTER COLUMN application_number SET DEFAULT 'TEMP-' || gen_random_uuid()::text;