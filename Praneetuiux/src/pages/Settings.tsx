import Navigation from "../components/Navigation";
import NotificationSettings from "../components/NotificationSettings";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { User } from "@supabase/supabase-js";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings as SettingsIcon } from "lucide-react";

const Settings = () => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Get current user
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user ?? null);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5"></div>
      <div className="absolute top-20 right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 left-10 w-32 h-32 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }}></div>
      
      <Navigation />
      
      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Header */}
        <div className="mb-12 text-center animate-fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full mb-6 animate-pulse-glow">
            <SettingsIcon className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1 className="text-4xl font-bold gradient-text mb-4">Settings</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Manage your account preferences and notification settings
          </p>
        </div>
        
        {/* Settings Content */}
        <div className="flex justify-center animate-slide-up">
          <div className="w-full max-w-2xl">
            <Card className="glass-card hover-lift border-primary/20">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl gradient-text">
                  Notification Preferences
                </CardTitle>
                <p className="text-muted-foreground">
                  Stay consistent with your coding practice
                </p>
              </CardHeader>
              <CardContent className="p-8">
                <NotificationSettings userId={user?.id} />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;