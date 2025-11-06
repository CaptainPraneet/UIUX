import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Switch } from "./ui/switch";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { useToast } from "./ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Bell, Clock, Mail } from "lucide-react";

interface NotificationSettingsProps {
  userId?: string;
}

const NotificationSettings = ({ userId }: NotificationSettingsProps) => {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [reminderTime, setReminderTime] = useState("09:00");
  const [timezone, setTimezone] = useState("UTC");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (userId) {
      fetchUserPreferences();
    }
  }, [userId]);

  const fetchUserPreferences = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('email_notifications, daily_reminder_time, timezone')
        .eq('user_id', userId)
        .single();

      if (error) {
        console.error('Error fetching preferences:', error);
        return;
      }

      if (data) {
        setEmailNotifications(data.email_notifications || false);
        setReminderTime(data.daily_reminder_time || "09:00");
        setTimezone(data.timezone || "UTC");
      }
    } catch (error) {
      console.error('Error fetching user preferences:', error);
    }
  };

  const savePreferences = async () => {
    if (!userId) {
      toast({
        title: "Error",
        description: "Please log in to save notification preferences",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase
        .from('profiles')
        .upsert({
          user_id: userId,
          email_notifications: emailNotifications,
          daily_reminder_time: reminderTime,
          timezone: timezone,
        });

      if (error) throw error;

      toast({
        title: "Success",
        description: "Notification preferences saved successfully!",
      });
    } catch (error) {
      console.error('Error saving preferences:', error);
      toast({
        title: "Error",
        description: "Failed to save notification preferences",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const testReminder = async () => {
    try {
      const { data, error } = await supabase.functions.invoke('send-daily-reminder', {
        body: { test: true, userId }
      });

      if (error) throw error;

      toast({
        title: "Test email sent!",
        description: "Check your email for the daily reminder test.",
      });
    } catch (error) {
      console.error('Error sending test email:', error);
      toast({
        title: "Error",
        description: "Failed to send test email",
        variant: "destructive",
      });
    }
  };

  const timezones = [
    "UTC", "America/New_York", "America/Los_Angeles", "Europe/London", 
    "Europe/Paris", "Asia/Tokyo", "Asia/Shanghai", "Australia/Sydney"
  ];

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="h-5 w-5" />
          Notification Settings
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <Label className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              Daily Email Reminders
            </Label>
            <p className="text-sm text-muted-foreground">
              Get daily email reminders to keep your coding streak alive
            </p>
          </div>
          <Switch
            checked={emailNotifications}
            onCheckedChange={setEmailNotifications}
          />
        </div>

        {emailNotifications && (
          <>
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                Reminder Time
              </Label>
              <Input
                type="time"
                value={reminderTime}
                onChange={(e) => setReminderTime(e.target.value)}
                className="w-32"
              />
            </div>

            <div className="space-y-2">
              <Label>Timezone</Label>
              <Select value={timezone} onValueChange={setTimezone}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {timezones.map((tz) => (
                    <SelectItem key={tz} value={tz}>
                      {tz}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </>
        )}

        <div className="flex gap-2 pt-4">
          <Button 
            onClick={savePreferences} 
            disabled={loading}
            className="flex-1"
          >
            {loading ? "Saving..." : "Save Preferences"}
          </Button>
          
          {emailNotifications && (
            <Button 
              variant="outline" 
              onClick={testReminder}
              className="flex-1"
            >
              Send Test Email
            </Button>
          )}
        </div>

        <div className="text-xs text-muted-foreground bg-muted p-3 rounded-md">
          <p className="font-medium mb-1">📧 About Daily Reminders:</p>
          <p>• Personalized emails with your weekly progress</p>
          <p>• Motivational tips and coding insights</p>
          <p>• Links to continue your LeetCode journey</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default NotificationSettings;