import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import LandingNavigation from "@/components/LandingNavigation";
import FAQChat from "@/components/FAQChat";
import { BookOpen, MessageCircle, Mail, ExternalLink, Lightbulb, Target, Bell, Bot } from "lucide-react";
import { Link } from "react-router-dom";

const Help = () => {
  const quickStart = [
    {
      title: "1. Add Your First Problem",
      description: "Click 'Add Problem' to start tracking your LeetCode solutions with detailed metadata.",
      icon: Target
    },
    {
      title: "2. Track Your Progress",
      description: "View your dashboard to see statistics, completion rates, and difficulty breakdowns.",
      icon: BookOpen
    },
    {
      title: "3. Set Up Notifications",
      description: "Configure daily reminders in Settings to maintain consistent practice habits.",
      icon: Bell
    }
  ];

  const faqs = [
    {
      question: "How do I add a new problem?",
      answer: "Navigate to the 'Add Problem' page from the top navigation. Fill in the problem details including title, difficulty, category, time/space complexity, and any notes about your solution approach."
    },
    {
      question: "Can I edit problems after adding them?",
      answer: "Currently, you can view all your problems on the dashboard. Problem editing functionality will be added in a future update. For now, you can add detailed notes when creating the problem entry."
    },
    {
      question: "How do notifications work?",
      answer: "You can set up daily email reminders in the Settings page. Choose your preferred time and timezone, and you'll receive a summary of your progress along with encouragement to keep practicing."
    },
    {
      question: "What statistics are tracked?",
      answer: "We track total problems solved, completion rates by difficulty, weekly progress, and provide visual insights into your coding journey. The dashboard gives you a comprehensive overview of your improvement over time."
    },
    {
      question: "Is my data secure?",
      answer: "Yes! Your data is securely stored with Supabase, featuring row-level security (RLS) policies. Only you can access your problem tracking data, and we never share personal information with third parties."
    },
    {
      question: "Can I export my data?",
      answer: "Data export functionality is planned for a future release. This will allow you to backup your problem-solving history and notes for personal use."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <LandingNavigation />
      
      <main className="container mx-auto px-4 py-8">
        {/* Hero */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl font-bold gradient-text mb-4">Help & Support</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Get instant answers with our AI assistant, browse common questions, or contact our support team
          </p>
        </div>

        {/* AI FAQ Assistant */}
        <div className="mb-16 animate-scale-in">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                <Bot className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold gradient-text">AI Assistant</h2>
            </div>
            <p className="text-lg text-muted-foreground">
              Ask our AI assistant anything about LeetLogbook features, coding practice tips, or troubleshooting
            </p>
          </div>
          <FAQChat />
        </div>

        {/* Quick Start */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-8 flex items-center">
            <Lightbulb className="h-6 w-6 mr-2 text-primary" />
            Quick Start Guide
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {quickStart.map((step, index) => (
              <Card key={index} className="glass-card hover-lift animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardHeader>
                  <step.icon className="h-8 w-8 text-primary mb-2" />
                  <CardTitle className="text-lg">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="mb-16 animate-slide-up">
          <h2 className="text-2xl font-bold mb-8 flex items-center">
            <MessageCircle className="h-6 w-6 mr-2 text-primary" />
            Frequently Asked Questions
          </h2>
          <Card className="glass-card">
            <CardContent className="pt-6">
              <Accordion type="single" collapsible className="space-y-2">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`} className="border-border/50">
                    <AccordionTrigger className="text-left hover:text-primary transition-colors">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </div>

        {/* Tips Section */}
        <Card className="glass-card mb-16 animate-fade-in">
          <CardHeader>
            <CardTitle className="text-xl gradient-text">
              💡 Pro Tips for Success
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h4 className="font-semibold text-primary">📅 Consistency is Key</h4>
                <p className="text-sm text-muted-foreground">
                  Solve at least one problem daily. Use our notification system to build a habit.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-primary">📝 Document Everything</h4>
                <p className="text-sm text-muted-foreground">
                  Add detailed notes about your approach, alternative solutions, and key insights.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-primary">🎯 Focus on Patterns</h4>
                <p className="text-sm text-muted-foreground">
                  Use categories to identify common patterns and strengthen weak areas.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-primary">📊 Review Progress</h4>
                <p className="text-sm text-muted-foreground">
                  Check your dashboard regularly to track improvement and adjust your strategy.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact */}
        <div className="text-center">
          <h3 className="text-xl font-bold mb-4 gradient-text">
            Need More Help?
          </h3>
          <p className="text-muted-foreground mb-6">
            Can't find what you're looking for? We're here to help you succeed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button variant="outline" asChild>
              <a href="mailto:support@leetlogbook.com" className="flex items-center">
                <Mail className="h-4 w-4 mr-2" />
                Email Support
              </a>
            </Button>
            <Button asChild>
              <Link to="/">
                <Target className="h-4 w-4 mr-2" />
                Start Practicing
              </Link>
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Help;