import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { Code2, LogIn, UserPlus } from "lucide-react";

const LandingNavigation = () => {
  return (
    <nav className="border-b border-border/50 glass-card backdrop-blur-xl sticky top-0 z-50 hover-glow">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2 group">
            <Code2 className="h-8 w-8 text-primary animate-pulse-glow group-hover:rotate-12 transition-transform bounce-gentle" />
            <span className="text-2xl font-bold shimmer-text group-hover:scale-105 transition-transform">
              LeetLogbook
            </span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-muted-foreground hover:text-primary transition-all hover:scale-105 relative group">
               Home
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all"></div>
            </Link>
            <Link to="/help" className="text-muted-foreground hover:text-primary transition-all hover:scale-105 relative group">
               Help
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all"></div>
            </Link>
            <Link to="/about" className="text-muted-foreground hover:text-primary transition-all hover:scale-105 relative group">
              About
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all"></div>
            </Link>
            <Link to="/#pricing" className="text-muted-foreground hover:text-primary transition-all hover:scale-105 relative group">
              Pricing
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all"></div>
            </Link>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button variant="ghost" asChild className="hover-lift group">
              <Link to="/auth" className="flex items-center space-x-2">
                <LogIn className="h-4 w-4 group-hover:animate-pulse" />
                <span className="hidden sm:inline">Sign In</span>
              </Link>
            </Button>
            
            <Button asChild className="animate-pulse-glow hover-glow group relative overflow-hidden">
              <Link to="/auth" className="flex items-center space-x-2">
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-90"></div>
                <UserPlus className="h-4 w-4 relative z-10 group-hover:bounce-gentle" />
                <span className="relative z-10">Get Started</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default LandingNavigation;