import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Code2 } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5"></div>
      
      <div className="text-center z-10 animate-fade-in">
        <div className="mb-8 animate-float">
          <div className="text-8xl font-bold gradient-text mb-4">404</div>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full animate-pulse-glow"></div>
        </div>
        
        <h1 className="text-3xl font-bold text-foreground mb-4 animate-slide-up">
          Oops! Page not found
        </h1>
        
        <p className="text-xl text-muted-foreground mb-8 max-w-md mx-auto animate-slide-up" style={{ animationDelay: '0.1s' }}>
          The page you're looking for seems to have wandered off into the void of cyberspace.
        </p>
        
        <div className="space-y-4 animate-scale-in" style={{ animationDelay: '0.2s' }}>
          <Button asChild size="lg" className="animate-pulse-glow">
            <Link to="/" className="flex items-center">
              <Code2 className="h-5 w-5 mr-2" />
              Return to Home
            </Link>
          </Button>
          
          <div className="text-sm text-muted-foreground">
            Lost route: <span className="font-mono text-primary">{location.pathname}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
