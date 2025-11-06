import { Link, useLocation } from "react-router-dom";
import { Button } from "./ui/button";
import { Code2, Plus, BarChart3, Settings, LogOut, User, Info, HelpCircle } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

const Navigation = () => {
  const location = useLocation();
  const { signOut } = useAuth();
  const { toast } = useToast();

  const handleSignOut = async () => {
    try {
      await signOut();
      toast({
        title: "Signed out",
        description: "You have been successfully signed out.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to sign out. Please try again.",
        variant: "destructive",
      });
    }
  };

  const isActiveRoute = (path: string) => location.pathname === path;

  return (
    <nav className="border-b border-border/20 glass-card backdrop-blur-xl sticky top-0 z-50 shadow-lg shadow-primary/5">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/dashboard" className="flex items-center space-x-3 hover-lift group">
            <div className="relative">
              <Code2 className="h-8 w-8 text-primary animate-pulse-glow group-hover:scale-110 transition-transform" />
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            <span className="text-2xl font-bold gradient-text">
              LeetLogbook
            </span>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            <div className="flex items-center space-x-1 bg-muted/30 rounded-full p-1">
              <Button
                variant={isActiveRoute("/dashboard") ? "default" : "ghost"}
                asChild
                className={`hover-lift transition-all duration-200 ${
                  isActiveRoute("/dashboard") 
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25" 
                    : "hover:bg-primary/10"
                }`}
                size="sm"
              >
                <Link to="/dashboard" className="flex items-center space-x-2 px-3 hover:text-white">
                  <BarChart3 className="h-4 w-4" />
                  <span>Dashboard</span>
                </Link>
              </Button>
              
              <Button
                variant={isActiveRoute("/add-problem") ? "default" : "ghost"}
                asChild
                className={`hover-lift transition-all duration-200 ${
                  isActiveRoute("/add-problem") 
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25" 
                    : "hover:bg-primary/10"
                }`}
                size="sm"
              >
                <Link to="/add-problem" className="flex items-center space-x-2 px-3 hover:text-white">
                  <Plus className="h-4 w-4" />
                  <span>Add Problem</span>
                </Link>
              </Button>
              
              <Button
                variant={isActiveRoute("/profile") ? "default" : "ghost"}
                asChild
                className={`hover-lift transition-all duration-200 ${
                  isActiveRoute("/profile") 
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25" 
                    : "hover:bg-primary/10"
                }`}
                size="sm"
              >
                <Link to="/profile" className="flex items-center space-x-2 px-3 hover:text-white">
                  <User className="h-4 w-4" />
                  <span>Profile</span>
                </Link>
              </Button>

           
              <Button
                variant={isActiveRoute("/settings") ? "default" : "ghost"}
                asChild
                className={`hover-lift transition-all duration-200 ${
                  isActiveRoute("/settings") 
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25" 
                    : "hover:bg-primary/10"
                }`}
                size="sm"
              >
                <Link to="/settings" className="flex items-center space-x-2 px-3 hover:text-white">
                  <Settings className="h-4 w-4" />
                  <span>Settings</span>
                </Link>
              </Button>
            </div>
            
            <div className="ml-4 pl-4 border-l border-border/50">
              <Button
                variant="ghost"
                onClick={handleSignOut}
                className="hover-lift text-destructive hover:text-destructive hover:bg-destructive/10 transition-all duration-200"
                size="sm"
              >
                <LogOut className="h-4 w-4 mr-2" />
                <span>Sign Out</span>
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className="flex lg:hidden items-center space-x-1">
            <div className="flex items-center space-x-1 bg-muted/30 rounded-full p-1">
              <Button
                variant={isActiveRoute("/dashboard") ? "default" : "ghost"}
                asChild
                size="sm"
                className={`hover-lift transition-all duration-200 ${
                  isActiveRoute("/dashboard") 
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25" 
                    : "hover:bg-primary/10"
                }`}
              >
                <Link to="/dashboard" title="Dashboard" className="hover:text-white">
                  <BarChart3 className="h-4 w-4" />
                </Link>
              </Button>
              
              <Button
                variant={isActiveRoute("/add-problem") ? "default" : "ghost"}
                asChild
                size="sm"
                className={`hover-lift transition-all duration-200 ${
                  isActiveRoute("/add-problem") 
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25" 
                    : "hover:bg-primary/10"
                }`}
              >
                <Link to="/add-problem" title="Add Problem" className="hover:text-white">
                  <Plus className="h-4 w-4" />
                </Link>
              </Button>
              
              <Button
                variant={isActiveRoute("/profile") ? "default" : "ghost"}
                asChild
                size="sm"
                className={`hover-lift transition-all duration-200 ${
                  isActiveRoute("/profile") 
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25" 
                    : "hover:bg-primary/10"
                }`}
              >
                <Link to="/profile" title="Profile" className="hover:text-white">
                  <User className="h-4 w-4" />
                </Link>
              </Button>

              <Button
                variant={isActiveRoute("/about") ? "default" : "ghost"}
                asChild
                size="sm"
                className={`hover-lift transition-all duration-200 ${
                  isActiveRoute("/about") 
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25" 
                    : "hover:bg-primary/10"
                }`}
              >
                <Link to="/about" title="About" className="hover:text-white">
                  <Info className="h-4 w-4" />
                </Link>
              </Button>

              <Button
                variant={isActiveRoute("/help") ? "default" : "ghost"}
                asChild
                size="sm"
                className={`hover-lift transition-all duration-200 ${
                  isActiveRoute("/help") 
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25" 
                    : "hover:bg-primary/10"
                }`}
              >
                <Link to="/help" title="Help">
                  <HelpCircle className="h-4 w-4" />
                </Link>
              </Button>

              <Button
                variant={isActiveRoute("/settings") ? "default" : "ghost"}
                asChild
                size="sm"
                className={`hover-lift transition-all duration-200 ${
                  isActiveRoute("/settings") 
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25" 
                    : "hover:bg-primary/10"
                }`}
              >
                <Link to="/settings" title="Settings">
                  <Settings className="h-4 w-4" />
                </Link>
              </Button>
            </div>
            
            <Button
              variant="ghost"
              onClick={handleSignOut}
              size="sm"
              className="ml-2 text-destructive hover:text-destructive hover:bg-destructive/10 transition-all duration-200"
              title="Sign Out"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;