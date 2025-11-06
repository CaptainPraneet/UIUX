-- Add email notification preferences to profiles table
ALTER TABLE public.profiles 
ADD COLUMN email_notifications BOOLEAN DEFAULT true,
ADD COLUMN daily_reminder_time TIME DEFAULT '09:00:00',
ADD COLUMN timezone TEXT DEFAULT 'UTC';