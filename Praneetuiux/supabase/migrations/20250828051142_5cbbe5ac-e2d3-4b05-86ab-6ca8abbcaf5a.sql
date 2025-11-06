-- Add email notification preferences to profiles table
ALTER TABLE public.profiles 
ADD COLUMN email_notifications BOOLEAN DEFAULT true,
ADD COLUMN daily_reminder_time TIME DEFAULT '09:00:00',
ADD COLUMN timezone TEXT DEFAULT 'UTC';

-- Add trigger for profiles timestamps  
CREATE TRIGGER update_profiles_updated_at
BEFORE UPDATE ON public.profiles
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();