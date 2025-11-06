import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code2, Target, TrendingUp, Zap, ArrowRight, Sparkles, CheckCircle, Star, Users, Shield } from "lucide-react";
import { Link } from "react-router-dom";
import LandingNavigation from "@/components/LandingNavigation";

const Index = () => {
  const features = [
    {
      icon: Target,
      title: "Smart Tracking",
      description: "Organize and track your LeetCode problems with intelligent categorization"
    },
    {
      icon: TrendingUp, 
      title: "Progress Analytics",
      description: "Visual insights into your improvement with detailed statistics"
    },
    {
      icon: Zap,
      title: "Daily Reminders",
      description: "Stay consistent with customizable email notifications"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Software Engineer at Google",
      content: "LeetLogbook transformed my interview prep. The analytics showed exactly where I was struggling, and I landed my dream job at Google!",
      rating: 5
    },
    {
      name: "Marcus Johnson", 
      role: "Full Stack Developer",
      content: "The daily reminders kept me consistent, and the progress tracking motivated me to push through difficult topics. Incredible tool!",
      rating: 5
    },
    {
      name: "Priya Patel",
      role: "Senior Developer at Meta",
      content: "Finally, a tracker that understands my learning patterns. The insights helped me optimize my study time and ace technical interviews.",
      rating: 5
    }
  ];

  const pricingFeatures = [
    "Unlimited problem tracking",
    "Progress analytics & insights", 
    "Daily email reminders",
    "Category & difficulty analysis",
    "Notes & solution tracking",
    "Mobile responsive design",
    "Data export capabilities",
    "Community support"
  ];

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      <LandingNavigation />
      
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Enhanced Background Elements */}
        <div className="absolute inset-0 mesh-bg"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5"></div>
        
        {/* Floating Particles */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-primary to-accent rounded-full blur-3xl animate-float opacity-60"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-gradient-to-br from-accent to-primary rounded-full blur-3xl animate-float opacity-40" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-gradient-to-br from-success to-primary rounded-full blur-2xl bounce-gentle opacity-50" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-1/3 right-1/4 w-40 h-40 bg-gradient-to-br from-warning to-accent rounded-full blur-2xl rotate-slow opacity-30"></div>
        
        {/* Geometric Elements */}
        <div className="absolute top-32 right-32 w-16 h-16 border-2 border-primary/20 rotate-45 animate-float" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute bottom-32 left-32 w-12 h-12 bg-accent/10 rounded-full animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        
        <div className="relative container mx-auto px-4 py-20">
          <div className="text-center max-w-4xl mx-auto animate-fade-in">
            <div className="inline-flex items-center space-x-4 mb-12 animate-scale-in hover-glow group">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-3xl blur-xl opacity-50 group-hover:opacity-80 transition-opacity animate-pulse-glow"></div>
                <div className="relative p-6 bg-gradient-to-br from-primary to-accent rounded-3xl overflow-hidden">
                  <div className="absolute inset-0 bg-white/10 animate-pulse"></div>
                  <Code2 className="h-16 w-16 text-white relative z-10 bounce-gentle group-hover:scale-110 transition-transform" />
                </div>
              </div>
              <div className="space-y-2">
                <h1 className="text-7xl font-bold rainbow-text neon-glow">LeetLogbook</h1>
                <p className="text-lg text-muted-foreground font-medium animate-fade-in" style={{ animationDelay: '0.5s' }}>Master Algorithms. Track Progress. Excel.</p>
              </div>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-8 leading-tight animate-slide-up">
              Transform Your Coding Practice Into
              <br />
              <span className="rainbow-text text-7xl font-black neon-glow">Data-Driven Success</span>
            </h2>
            
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              The intelligent platform that turns scattered problem-solving into structured progress. 
              Track every algorithm, analyze every pattern, accelerate every breakthrough.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20 animate-scale-in" style={{ animationDelay: '0.3s' }}>
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-xl blur-xl opacity-60 group-hover:opacity-100 transition-opacity animate-pulse-glow"></div>
                <Button asChild size="lg" className="relative bg-gradient-to-r from-primary to-accent hover:shadow-neon text-lg px-8 py-4 font-semibold group">
                  <Link to="/auth" className="flex items-center">
                    <span className="relative z-10">Start Your Journey</span>
                    <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-2 transition-transform relative z-10" />
                  </Link>
                </Button>
              </div>
              <Button variant="outline" asChild size="lg" className="hover-lift hover-glow group border-2 border-primary/50 text-lg px-8 py-4">
                <Link to="/about">
                  <Sparkles className="mr-3 h-5 w-5 group-hover:rotate-180 transition-transform duration-500" />
                  Learn More
                </Link>
              </Button>
            </div>

            {/* Enhanced Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-20 animate-slide-up">
              <div className="text-center group hover-glow p-8 rounded-2xl transition-all bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-sm border border-primary/20">
                <div className="text-5xl font-black rainbow-text group-hover:scale-125 transition-transform duration-300">10K+</div>
                <div className="text-base text-muted-foreground font-medium mt-2">Problems Tracked</div>
                <div className="w-16 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4 rounded-full group-hover:w-20 transition-all"></div>
              </div>
              <div className="text-center group hover-glow p-8 rounded-2xl transition-all bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-sm border border-accent/20" style={{ animationDelay: '0.1s' }}>
                <div className="text-5xl font-black rainbow-text group-hover:scale-125 transition-transform duration-300">94%</div>
                <div className="text-base text-muted-foreground font-medium mt-2">Success Rate</div>
                <div className="w-16 h-1 bg-gradient-to-r from-accent to-success mx-auto mt-4 rounded-full group-hover:w-20 transition-all"></div>
              </div>
              <div className="text-center group hover-glow p-8 rounded-2xl transition-all bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-sm border border-success/20" style={{ animationDelay: '0.2s' }}>
                <div className="text-5xl font-black rainbow-text group-hover:scale-125 transition-transform duration-300">5K+</div>
                <div className="text-base text-muted-foreground font-medium mt-2">Active Coders</div>
                <div className="w-16 h-1 bg-gradient-to-r from-success to-primary mx-auto mt-4 rounded-full group-hover:w-20 transition-all"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h3 className="text-3xl font-bold gradient-text mb-4">
              Everything You Need to Excel
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Powerful features designed to accelerate your algorithmic thinking and problem-solving skills
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {features.map((feature, index) => (
              <Card key={index} className="glass-card hover-lift hover-glow animate-scale-in text-center group relative overflow-hidden" style={{ animationDelay: `${index * 0.2}s` }}>
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <CardHeader className="relative z-10">
                  <div className="mx-auto w-16 h-16 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform bounce-gentle">
                    <feature.icon className="h-8 w-8 text-primary group-hover:animate-pulse" />
                  </div>
                  <CardTitle className="text-xl group-hover:gradient-text transition-all">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="relative z-10">
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div id="testimonials" className="py-20 bg-gradient-to-r from-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h3 className="text-3xl font-bold gradient-text mb-4">
              Loved by Developers Worldwide
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See how LeetLogbook has helped thousands of developers land their dream jobs
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="glass-card hover-lift hover-glow animate-scale-in group relative overflow-hidden" style={{ animationDelay: `${index * 0.2}s` }}>
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <CardContent className="p-6 relative z-10">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary text-primary group-hover:animate-pulse" style={{ animationDelay: `${i * 0.1}s` }} />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic group-hover:text-foreground transition-colors">"{testimonial.content}"</p>
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mr-3 group-hover:scale-110 transition-transform bounce-gentle">
                      <Users className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold group-hover:gradient-text transition-all">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Pricing Section */}
      <div id="pricing" className=" pricing py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h3 className="text-3xl font-bold gradient-text mb-4">
              Simple, Transparent Pricing
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to master algorithms, completely free forever
            </p>
          </div>
          
          <div className="max-w-md mx-auto">
            <Card className="glass-card hover-lift animate-scale-in border-primary/50 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent"></div>
              <CardHeader className="text-center pb-8">
                <div className="mx-auto w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mb-4">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl gradient-text">Free Forever</CardTitle>
                <div className="text-4xl font-bold text-primary mt-2">$0</div>
                <p className="text-muted-foreground">No hidden fees, ever</p>
              </CardHeader>
              <CardContent className="space-y-4">
                {pricingFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-success mr-3 flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
                <Button asChild className="w-full mt-8 animate-pulse-glow">
                  <Link to="/auth">Start Tracking Now</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Final CTA Section */}
      <div className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10"></div>
        <div className="relative container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto animate-fade-in">
            <h3 className="text-4xl font-bold gradient-text mb-6">
              Your Coding Journey Starts Here
            </h3>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Join thousands of successful developers who've used LeetLogbook to transform their problem-solving skills and land amazing opportunities in tech.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Button asChild size="lg" className="animate-pulse-glow text-lg px-8 py-4">
                <Link to="/auth">
                  Get Started Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <div className="flex items-center space-x-4">
                <Badge variant="outline" className="animate-float px-4 py-2">✨ Free Forever</Badge>
                <Badge variant="outline" className="animate-float px-4 py-2" style={{ animationDelay: '0.3s' }}>🚀 Instant Setup</Badge>
                <Badge variant="outline" className="animate-float px-4 py-2" style={{ animationDelay: '0.6s' }}>💡 Smart Analytics</Badge>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border/50 py-12 bg-card/50">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Code2 className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold gradient-text">LeetLogbook</span>
          </div>
          <p className="text-muted-foreground mb-4">
            Empowering developers to master algorithms through intelligent tracking
          </p>
          <div className="flex justify-center space-x-6 text-sm text-muted-foreground">
            <Link to="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-primary transition-colors">Terms of Service</Link>
            <Link to="#" className="hover:text-primary transition-colors">Support</Link>
          </div>
          <p className="text-xs text-muted-foreground mt-8">
           
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
