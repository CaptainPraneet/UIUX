import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navigation from "../components/Navigation";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Switch } from "../components/ui/switch";
import { Calendar, Code, Save, Link as LinkIcon } from "lucide-react";
import { useToast } from "../hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const AddProblem = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    id: "",
    title: "",
    difficulty: "",
    category: "",
    timeComplexity: "",
    spaceComplexity: "",
    date: new Date().toISOString().split('T')[0],
    solved: false,
    notes: "",
    solution: "",
    link: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        toast({
          title: "Authentication Required",
          description: "Please sign in to add problems.",
          variant: "destructive",
        });
        return;
      }

      const { error } = await supabase
        .from('problems')
        .insert({
          user_id: user.id,
          problem_id: parseInt(formData.id),
          title: formData.title,
          difficulty: formData.difficulty,
          category: formData.category,
          time_complexity: formData.timeComplexity,
          space_complexity: formData.spaceComplexity,
          date: formData.date,
          solved: formData.solved,
          solution: formData.solution || null,
          notes: formData.notes || null,
          link: formData.link || null
        });

      if (error) throw error;

      toast({
        title: "Problem Added!",
        description: `${formData.title} has been added to your logbook.`,
        variant: "default",
      });
      
      // Reset form
      setFormData({
        id: "",
        title: "",
        difficulty: "",
        category: "",
        timeComplexity: "",
        spaceComplexity: "",
        date: new Date().toISOString().split('T')[0],
        solved: false,
        notes: "",
        solution: "",
        link: ""
      });
    } catch (error) {
      console.error('Error adding problem:', error);
      toast({
        title: "Error",
        description: "Failed to add problem. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5"></div>
      <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-24 h-24 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      
      <Navigation />
      
      <main className="container mx-auto px-4 py-8 relative z-10">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8 animate-fade-in">
            <h1 className="text-4xl font-bold gradient-text mb-4 flex items-center justify-center">
              <Code className="h-8 w-8 mr-3 text-primary animate-pulse-glow" />
              Add New Problem
            </h1>
            <p className="text-muted-foreground text-lg">
              Track your coding journey one problem at a time
            </p>
          </div>
          
          <Card className="glass-card hover-lift animate-slide-up border-primary/20">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Basic Info */}
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="id" className="text-sm font-medium text-foreground">Problem ID</Label>
                      <Input
                        id="id"
                        type="number"
                        placeholder="e.g., 1"
                        value={formData.id}
                        onChange={(e) => handleInputChange("id", e.target.value)}
                        required
                        className="transition-all focus:ring-2 focus:ring-primary/50"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="date" className="text-sm font-medium text-foreground">Date</Label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input
                          id="date"
                          type="date"
                          className="pl-10 transition-all focus:ring-2 focus:ring-primary/50"
                          value={formData.date}
                          onChange={(e) => handleInputChange("date", e.target.value)}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="title" className="text-sm font-medium text-foreground">Problem Title</Label>
                    <Input
                      id="title"
                      placeholder="e.g., Two Sum"
                      value={formData.title}
                      onChange={(e) => handleInputChange("title", e.target.value)}
                      required
                      className="transition-all focus:ring-2 focus:ring-primary/50"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="link" className="text-sm font-medium text-foreground">LeetCode Link (Optional)</Label>
                    <div className="relative">
                      <LinkIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        id="link"
                        type="url"
                        className="pl-10 transition-all focus:ring-2 focus:ring-primary/50"
                        placeholder="https://leetcode.com/problems/..."
                        value={formData.link}
                        onChange={(e) => handleInputChange("link", e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Difficulty and Category */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-foreground">Difficulty</Label>
                      <Select value={formData.difficulty} onValueChange={(value) => handleInputChange("difficulty", value)}>
                        <SelectTrigger className="transition-all focus:ring-2 focus:ring-primary/50">
                          <SelectValue placeholder="Select difficulty" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Easy">🟢 Easy</SelectItem>
                          <SelectItem value="Medium">🟡 Medium</SelectItem>
                          <SelectItem value="Hard">🔴 Hard</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-foreground">Category</Label>
                      <Select value={formData.category} onValueChange={(value) => handleInputChange("category", value)}>
                        <SelectTrigger className="transition-all focus:ring-2 focus:ring-primary/50">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Array">📊 Array</SelectItem>
                          <SelectItem value="String">🔤 String</SelectItem>
                          <SelectItem value="Linked List">🔗 Linked List</SelectItem>
                          <SelectItem value="Binary Tree">🌳 Binary Tree</SelectItem>
                          <SelectItem value="Dynamic Programming">⚡ Dynamic Programming</SelectItem>
                          <SelectItem value="Graph">🕸️ Graph</SelectItem>
                          <SelectItem value="Design">🎨 Design</SelectItem>
                          <SelectItem value="Math">🔢 Math</SelectItem>
                          <SelectItem value="Two Pointers">👉 Two Pointers</SelectItem>
                          <SelectItem value="Sliding Window">🪟 Sliding Window</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Complexity */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="timeComplexity" className="text-sm font-medium text-foreground">Time Complexity</Label>
                      <Input
                        id="timeComplexity"
                        placeholder="e.g., O(n)"
                        value={formData.timeComplexity}
                        onChange={(e) => handleInputChange("timeComplexity", e.target.value)}
                        required
                        className="font-mono transition-all focus:ring-2 focus:ring-primary/50"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="spaceComplexity" className="text-sm font-medium text-foreground">Space Complexity</Label>
                      <Input
                        id="spaceComplexity"
                        placeholder="e.g., O(1)"
                        value={formData.spaceComplexity}
                        onChange={(e) => handleInputChange("spaceComplexity", e.target.value)}
                        required
                        className="font-mono transition-all focus:ring-2 focus:ring-primary/50"
                      />
                    </div>
                  </div>

                  {/* Solved Toggle */}
                  <div className="flex items-center space-x-3 p-4 bg-primary/5 rounded-lg border border-primary/20">
                    <Switch
                      id="solved"
                      checked={formData.solved}
                      onCheckedChange={(checked) => handleInputChange("solved", checked)}
                    />
                    <Label htmlFor="solved" className="text-sm font-medium text-foreground flex items-center">
                      {formData.solved ? "✅" : "⏳"} Mark as {formData.solved ? "solved" : "unsolved"}
                    </Label>
                  </div>

                  {/* Solution */}
                  <div className="space-y-2">
                    <Label htmlFor="solution" className="text-sm font-medium text-foreground">Solution Code (Optional)</Label>
                    <Textarea
                      id="solution"
                      placeholder="Paste your solution code here..."
                      value={formData.solution}
                      onChange={(e) => handleInputChange("solution", e.target.value)}
                      className="min-h-[120px] font-mono text-sm transition-all focus:ring-2 focus:ring-primary/50"
                    />
                  </div>

                  {/* Notes */}
                  <div className="space-y-2">
                    <Label htmlFor="notes" className="text-sm font-medium text-foreground">Notes & Insights</Label>
                    <Textarea
                      id="notes"
                      placeholder="Key insights, approaches tried, things to remember..."
                      value={formData.notes}
                      onChange={(e) => handleInputChange("notes", e.target.value)}
                      className="min-h-[100px] transition-all focus:ring-2 focus:ring-primary/50"
                    />
                  </div>

                  {/* Submit Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 pt-6">
                    <Button 
                      type="submit" 
                      className="flex-1 flex items-center justify-center space-x-2 animate-pulse-glow text-lg py-6"
                      size="lg"
                    >
                      <Save className="h-5 w-5" />
                      <span>Save Problem</span>
                    </Button>
                    
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => navigate("/dashboard")}
                      className="flex-1 hover-lift"
                      size="lg"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default AddProblem;