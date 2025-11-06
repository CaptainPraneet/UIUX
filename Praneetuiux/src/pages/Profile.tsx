import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { User, Trophy, Calendar, Target, TrendingUp, Award, Zap } from "lucide-react";

interface ProfileData {
  display_name?: string;
  created_at?: string;
}

interface UserStats {
  totalProblems: number;
  solvedProblems: number;
  weeklyStreak: number;
  favoriteCategory: string;
  avgDifficulty: string;
}

const Profile = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [profile, setProfile] = useState<ProfileData>({});
  const [stats, setStats] = useState<UserStats>({
    totalProblems: 0,
    solvedProblems: 0,
    weeklyStreak: 5,
    favoriteCategory: "Array",
    avgDifficulty: "Medium"
  });
  const [loading, setLoading] = useState(true);
  const [displayName, setDisplayName] = useState("");

  useEffect(() => {
    if (user) {
      fetchProfile();
      fetchStats();
    }
  }, [user]);

  const fetchProfile = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', user?.id)
        .single();

      if (error && error.code !== 'PGRST116') {
        throw error;
      }

      if (data) {
        setProfile(data);
        setDisplayName(data.display_name || '');
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  };

  const fetchStats = async () => {
    try {
      const { data, error } = await supabase
        .from('problems')
        .select('*')
        .eq('user_id', user?.id);

      if (error) throw error;

      const problems = data || [];
      const solved = problems.filter(p => p.solved);
      
      // Calculate favorite category
      const categories = problems.reduce((acc: Record<string, number>, p) => {
        acc[p.category] = (acc[p.category] || 0) + 1;
        return acc;
      }, {});
      
      const favoriteCategory = Object.entries(categories)
        .sort(([,a], [,b]) => b - a)[0]?.[0] || "Array";

      // Calculate average difficulty
      const difficulties = solved.map(p => p.difficulty);
      const difficultyScores = { Easy: 1, Medium: 2, Hard: 3 };
      const avgScore = difficulties.reduce((sum, diff) => 
        sum + (difficultyScores[diff as keyof typeof difficultyScores] || 2), 0) / difficulties.length;
      
      const avgDifficulty = avgScore < 1.5 ? "Easy" : avgScore < 2.5 ? "Medium" : "Hard";

      setStats({
        totalProblems: problems.length,
        solvedProblems: solved.length,
        weeklyStreak: 5, // Mock data
        favoriteCategory,
        avgDifficulty
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async () => {
    try {
      const { error } = await supabase
        .from('profiles')
        .upsert({
          user_id: user?.id,
          display_name: displayName,
          updated_at: new Date().toISOString()
        });

      if (error) throw error;

      toast({
        title: "Profile updated",
        description: "Your profile has been successfully updated.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update profile. Please try again.",
        variant: "destructive",
      });
    }
  };

  const achievements = [
    {
      title: "First Solver",
      description: "Solved your first problem",
      icon: Target,
      earned: stats.solvedProblems > 0,
      color: "text-success"
    },
    {
      title: "Problem Hunter",
      description: "Solved 10 problems",
      icon: Trophy,
      earned: stats.solvedProblems >= 10,
      color: "text-warning"
    },
    {
      title: "Consistency King",
      description: "5-day solving streak",
      icon: Zap,
      earned: stats.weeklyStreak >= 5,
      color: "text-primary"
    },
    {
      title: "Hard Challenger",
      description: "Solved a Hard problem",
      icon: Award,
      earned: true, // Mock data
      color: "text-hard"
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <main className="container mx-auto px-4 py-8">
          <div className="text-center">
            <div className="text-muted-foreground">Loading profile...</div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-full mb-4 animate-pulse-glow">
            <User className="h-10 w-10 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold gradient-text mb-2">
            {profile.display_name || user?.email?.split('@')[0] || 'Your Profile'}
          </h1>
          <p className="text-muted-foreground">
            Member since {profile.created_at ? new Date(profile.created_at).toLocaleDateString() : 'recently'}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Info */}
          <div className="lg:col-span-1">
            <Card className="glass-card hover-lift animate-slide-up">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="h-5 w-5 mr-2 text-primary" />
                  Profile Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="displayName">Display Name</Label>
                  <Input
                    id="displayName"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Enter your display name"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label>Email</Label>
                  <Input
                    value={user?.email || ''}
                    disabled
                    className="mt-1 bg-muted"
                  />
                </div>
                <Button onClick={updateProfile} className="w-full">
                  Update Profile
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Stats & Achievements */}
          <div className="lg:col-span-2 space-y-8">
            {/* Stats */}
            <div className="animate-scale-in">
              <h2 className="text-2xl font-bold mb-4 flex items-center">
                <TrendingUp className="h-6 w-6 mr-2 text-primary" />
                Your Statistics
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <Card className="glass-card hover-lift text-center">
                  <CardContent className="pt-4">
                    <div className="text-2xl font-bold text-primary">{stats.totalProblems}</div>
                    <div className="text-sm text-muted-foreground">Problems Added</div>
                  </CardContent>
                </Card>
                <Card className="glass-card hover-lift text-center">
                  <CardContent className="pt-4">
                    <div className="text-2xl font-bold text-success">{stats.solvedProblems}</div>
                    <div className="text-sm text-muted-foreground">Problems Solved</div>
                  </CardContent>
                </Card>
                <Card className="glass-card hover-lift text-center">
                  <CardContent className="pt-4">
                    <div className="text-2xl font-bold text-warning">{stats.weeklyStreak}</div>
                    <div className="text-sm text-muted-foreground">Day Streak</div>
                  </CardContent>
                </Card>
                <Card className="glass-card hover-lift text-center">
                  <CardContent className="pt-4">
                    <Badge variant="outline" className="text-xs">{stats.favoriteCategory}</Badge>
                    <div className="text-sm text-muted-foreground mt-1">Favorite Category</div>
                  </CardContent>
                </Card>
                <Card className="glass-card hover-lift text-center">
                  <CardContent className="pt-4">
                    <Badge variant="outline" className="text-xs">{stats.avgDifficulty}</Badge>
                    <div className="text-sm text-muted-foreground mt-1">Avg Difficulty</div>
                  </CardContent>
                </Card>
                <Card className="glass-card hover-lift text-center">
                  <CardContent className="pt-4">
                    <div className="text-2xl font-bold text-primary">
                      {stats.totalProblems ? Math.round((stats.solvedProblems / stats.totalProblems) * 100) : 0}%
                    </div>
                    <div className="text-sm text-muted-foreground">Completion Rate</div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Achievements */}
            <div className="animate-slide-up">
              <h2 className="text-2xl font-bold mb-4 flex items-center">
                <Trophy className="h-6 w-6 mr-2 text-primary" />
                Achievements
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {achievements.map((achievement, index) => (
                  <Card
                    key={index}
                    className={`glass-card hover-lift transition-all ${
                      achievement.earned ? 'ring-1 ring-primary/30' : 'opacity-60'
                    }`}
                  >
                    <CardContent className="flex items-center p-4">
                      <div className={`p-3 rounded-full ${achievement.earned ? 'bg-primary/20' : 'bg-muted/50'} mr-4`}>
                        <achievement.icon className={`h-6 w-6 ${achievement.earned ? achievement.color : 'text-muted-foreground'}`} />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold">{achievement.title}</h3>
                        <p className="text-sm text-muted-foreground">{achievement.description}</p>
                      </div>
                      {achievement.earned && (
                        <Badge variant="default" className="bg-success">
                          Earned
                        </Badge>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Profile;