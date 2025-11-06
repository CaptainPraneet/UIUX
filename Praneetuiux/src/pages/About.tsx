import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import LandingNavigation from "@/components/LandingNavigation";
import { Code2, Target, TrendingUp, Users, Zap, BookOpen, Heart, Github, Linkedin, Twitter, Globe, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  const features = [
    {
      icon: Target,
      title: "Problem Tracking",
      description: "Keep track of all your LeetCode problems with detailed metadata including difficulty, category, and complexity analysis."
    },
    {
      icon: TrendingUp,
      title: "Progress Analytics",
      description: "Visual insights into your coding journey with completion rates, difficulty breakdowns, and weekly progress tracking."
    },
    {
      icon: Zap,
      title: "Smart Notifications",
      description: "Daily email reminders to keep you consistent with customizable timing and timezone support."
    },
    {
      icon: BookOpen,
      title: "Notes & Solutions",
      description: "Document your solutions, approaches, and key learnings for each problem you solve."
    }
  ];

  const stats = [
    { label: "Active Users", value: "10K+", icon: Users },
    { label: "Problems Tracked", value: "500K+", icon: Code2 },
    { label: "Success Rate", value: "94%", icon: TrendingUp },
    { label: "Love Rating", value: "4.9/5", icon: Heart }
  ];

  return (
    <div className="min-h-screen bg-background">
      <LandingNavigation />
      
      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16 animate-fade-in relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 rounded-3xl blur-3xl"></div>
          <div className="relative z-10 p-8">
            <div className="inline-flex items-center space-x-3 mb-8 animate-float">
              <div className="relative">
                <Code2 className="h-16 w-16 text-primary animate-pulse-glow" />
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-md"></div>
              </div>
              <h1 className="text-6xl font-bold gradient-text">LeetLogbook</h1>
            </div>
            <p className="text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed mb-6">
              Your ultimate companion for mastering algorithmic challenges. Track, analyze, and accelerate your coding journey with intelligent insights and personalized progress tracking.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              <Badge variant="outline" className="px-4 py-2 text-sm border-primary/30 bg-primary/5 hover-lift">
                🚀 Performance Tracking
              </Badge>
              <Badge variant="outline" className="px-4 py-2 text-sm border-accent/30 bg-accent/5 hover-lift">
                📊 Smart Analytics
              </Badge>
              <Badge variant="outline" className="px-4 py-2 text-sm border-success/30 bg-success/5 hover-lift">
                🎯 Goal Achievement
              </Badge>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 animate-slide-up">
          {stats.map((stat, index) => (
            <Card key={index} className="glass-card hover-lift text-center">
              <CardContent className="pt-6">
                <stat.icon className="h-8 w-8 text-primary mx-auto mb-2" />
                <div className="text-2xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Features Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12 gradient-text">
            Everything You Need to Excel
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="glass-card hover-lift animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardHeader>
                  <feature.icon className="h-10 w-10 text-primary mb-4" />
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        {/* Developer info */}
        <div className="grid grid-cols-1 gap-6">
          <Card className="glass-card mb-16 animate-fade-in">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold gradient-text mb-4">
                Meet the Developer
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-8 items-center">
                {/* Left side - Developer Info */}
                <div className="flex flex-col items-center md:items-start space-y-6">
                  <div className="relative">
                    <img
                      src="https://avatars.githubusercontent.com/u/40659306?v=4"
                      alt="Avatar of Praneet Hase"
                      className="w-32 h-32 rounded-full border-4 border-primary/20 hover-lift"
                    />
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 blur-xl animate-pulse-glow"></div>
                  </div>
                  
                  <div className="text-center md:text-left space-y-3">
                    <h3 className="text-3xl font-bold gradient-text">Praneet Hase</h3>
                    <p className="text-xl text-muted-foreground font-medium">Full Stack Developer</p>
                    <p className="text-muted-foreground leading-relaxed max-w-md">
                      Passionate about creating tools that help developers grow and succeed in their coding journey. 
                      With expertise in modern web technologies, I build applications that make a difference in the developer community.
                    </p>
                    <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                      <Badge variant="outline" className="px-3 py-1 text-xs">React</Badge>
                      <Badge variant="outline" className="px-3 py-1 text-xs">TypeScript</Badge>
                      <Badge variant="outline" className="px-3 py-1 text-xs">Node.js</Badge>
                      <Badge variant="outline" className="px-3 py-1 text-xs">MySql</Badge>
                      <Badge variant="outline" className="px-3 py-1 text-xs">Tailwind CSS</Badge>
                       <Badge variant="outline" className="px-3 py-1 text-xs">Javascript</Badge>
                    </div>
                  </div>
                </div>

                {/* Right side - Social Media Links */}
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-center md:text-left mb-6">Connect with me</h4>
                  
                  <div className="space-y-3">
                    <a 
                      href="https://github.com/CaptainPraneet" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 bg-gradient-to-r from-card to-card/50 rounded-lg border border-border hover-lift hover-glow group transition-all w-full"
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center">
                        <Github className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">GitHub</div>
                        <div className="text-sm text-muted-foreground">@praneet</div>
                      </div>
                    </a>
                    
                    <a 
                      href="https://www.linkedin.com/in/gecdhd-comp-praneet-hase" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 bg-gradient-to-r from-card to-card/50 rounded-lg border border-border hover-lift hover-glow group transition-all w-full"
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500/20 to-blue-600/20 rounded-lg flex items-center justify-center">
                        <Linkedin className="h-5 w-5 text-muted-foreground group-hover:text-blue-500 transition-colors" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">LinkedIn</div>
                        <div className="text-sm text-muted-foreground">Professional Profile</div>
                      </div>
                    </a>
                    
                    <a 
                      href="" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 bg-gradient-to-r from-card to-card/50 rounded-lg border border-border hover-lift hover-glow group transition-all w-full"
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-sky-400/20 to-sky-500/20 rounded-lg flex items-center justify-center">
                        <Twitter className="h-5 w-5 text-muted-foreground group-hover:text-sky-400 transition-colors" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">Twitter</div>
                        <div className="text-sm text-muted-foreground">@Praneet Hase</div>
                      </div>
                    </a>
                    
                    <a 
                      href="" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 bg-gradient-to-r from-card to-card/50 rounded-lg border border-border hover-lift hover-glow group transition-all w-full"
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-accent/20 to-primary/20 rounded-lg flex items-center justify-center">
                        <Globe className="h-5 w-5 text-muted-foreground group-hover:text-accent transition-colors" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">Portfolio</div>
                        <div className="text-sm text-muted-foreground">Praneet </div>
                      </div>
                    </a>
                    
                    <a 
                      href="mailto:harshil@leetlogbook.dev" 
                      className="flex items-center gap-4 p-4 bg-gradient-to-r from-card to-card/50 rounded-lg border border-border hover-lift hover-glow group transition-all w-full"
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-success/20 to-success/30 rounded-lg flex items-center justify-center">
                        <Mail className="h-5 w-5 text-muted-foreground group-hover:text-success transition-colors" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">Email</div>
                        <div className="text-sm text-muted-foreground">praneethase512@gmail.com</div>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Mission Section */}
        <Card className="glass-card mb-16 animate-fade-in">
          <CardHeader>
            <CardTitle className="text-2xl gradient-text text-center">
              Our Mission
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              We believe that consistent practice and intelligent tracking are the keys to mastering algorithmic thinking. 
              LeetLogbook transforms your coding practice from scattered attempts into a structured, data-driven journey 
              toward technical excellence. Every problem you solve becomes a stepping stone to your next breakthrough.
            </p>
          </CardContent>
        </Card>

        {/* Tech Stack */}
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-6 gradient-text">
            Built with Modern Technology
          </h3>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {["React", "TypeScript", "Tailwind CSS", "Supabase", "Vite"].map((tech) => (
              <Badge key={tech} variant="outline" className="px-4 py-2 text-sm hover-lift">
                {tech}
              </Badge>
            ))}
          </div>
          <Button asChild size="lg" className="animate-pulse-glow">
            <Link to="/">
              Start Your Journey
            </Link>
          </Button>
        </div>
      </main>
    </div>
  );
};

export default About;