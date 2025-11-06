import { useState, useEffect } from "react";
import Navigation from "../components/Navigation";
import ProblemCard from "../components/ProblemCard";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Search, TrendingUp, Target, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { supabase } from "@/integrations/supabase/client";

interface Problem {
  id: string;
  problem_id: number;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  category: string;
  time_complexity: string;
  space_complexity: string;
  date: string;
  solved: boolean;
  notes?: string;
  link?: string;
}

const Dashboard = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [problems, setProblems] = useState<Problem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProblems();
  }, []);

  const fetchProblems = async () => {
    try {
      const { data, error } = await supabase
        .from('problems')
        .select('*')
        .order('date', { ascending: false });

      if (error) throw error;
      setProblems((data || []).map(item => ({
        ...item,
        difficulty: item.difficulty as "Easy" | "Medium" | "Hard"
      })));
    } catch (error) {
      console.error('Error fetching problems:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredProblems = problems.filter(problem => {
    const matchesSearch = problem.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         problem.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDifficulty = difficultyFilter === "all" || problem.difficulty.toLowerCase() === difficultyFilter;
    const matchesCategory = categoryFilter === "all" || problem.category.toLowerCase() === categoryFilter;
    
    return matchesSearch && matchesDifficulty && matchesCategory;
  });

  const stats = {
    total: problems.length,
    solved: problems.filter(p => p.solved).length,
    easy: problems.filter(p => p.difficulty === "Easy").length,
    medium: problems.filter(p => p.difficulty === "Medium").length,
    hard: problems.filter(p => p.difficulty === "Hard").length
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8 animate-fade-in">
        {/* Welcome Header */}
        <div className="text-center mb-12 animate-slide-up">
          <h1 className="text-4xl font-bold gradient-text mb-4">
            Welcome Back, Coder! 👋
          </h1>
          <p className="text-xl text-muted-foreground">
            Ready to conquer more algorithmic challenges?
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 animate-scale-in ">
          <Card className="glass-card hover-lift animate-float" style={{ animationDelay: '0s' }}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Problems</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{stats.total}</div>
            </CardContent>
          </Card>
          
          <Card className="glass-card hover-lift animate-float" style={{ animationDelay: '0.1s' }}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Solved</CardTitle>
              <TrendingUp className="h-4 w-4 text-success" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-success">{stats.solved}</div>
              <p className="text-xs text-muted-foreground">
                {Math.round((stats.solved / stats.total) * 100) || 0}% completion
              </p>
            </CardContent>
          </Card>
   
          <Card className="glass-card hover-lift animate-float" style={{ animationDelay: '0.3s' }}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Difficulty</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex space-x-2 text-xs">
                <span className="text-success">E: {stats.easy}</span>
                <span className="text-warning">M: {stats.medium}</span>
                <span className="text-hard">H: {stats.hard}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search problems..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Difficulty" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Difficulties</SelectItem>
              <SelectItem value="easy">Easy</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="hard">Hard</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="array">Array</SelectItem>
              <SelectItem value="design">Design</SelectItem>
              <SelectItem value="linked list">Linked List</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Problems Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="text-muted-foreground">Loading problems...</div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProblems.map((problem) => (
                <ProblemCard 
                  key={problem.id} 
                  id={problem.problem_id}
                  title={problem.title}
                  difficulty={problem.difficulty}
                  category={problem.category}
                  timeComplexity={problem.time_complexity}
                  spaceComplexity={problem.space_complexity}
                  date={problem.date}
                  solved={problem.solved}
                  notes={problem.notes}
                  link={problem.link}
                />
              ))}
            </div>

            {filteredProblems.length === 0 && !loading && (
              <div className="text-center py-12">
                <div className="text-muted-foreground">
                  No problems found matching your filters.
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default Dashboard;