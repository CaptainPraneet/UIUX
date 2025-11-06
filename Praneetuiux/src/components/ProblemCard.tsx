import { Calendar, Clock, ExternalLink, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

interface ProblemCardProps {
  id: number;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  category: string;
  timeComplexity: string;
  spaceComplexity: string;
  date: string;
  solved: boolean;
  notes?: string;
  link?: string;
}

const ProblemCard = ({
  id,
  title,
  difficulty,
  category,
  timeComplexity,
  spaceComplexity,
  date,
  solved,
  notes,
  link
}: ProblemCardProps) => {
  const getDifficultyColor = (diff: string) => {
    switch (diff.toLowerCase()) {
      case "easy":
        return "bg-easy text-easy-foreground";
      case "medium":
        return "bg-warning text-warning-foreground";
      case "hard":
        return "bg-hard text-hard-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <Card className="glass-card hover-lift animate-scale-in">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <CardTitle className="text-lg font-semibold text-card-foreground">
              {id}. {title}
            </CardTitle>
            <div className="flex items-center space-x-2">
              <Badge className={getDifficultyColor(difficulty)}>
                {difficulty}
              </Badge>
              <Badge variant="outline" className="text-xs">
                {category}
              </Badge>
              {solved && (
                <Badge variant="default" className="bg-success text-success-foreground">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Solved
                </Badge>
              )}
            </div>
          </div>
          {link && (
            <Button variant="ghost" size="sm" asChild>
              <a href={link} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          )}
        </div>
      </CardHeader>
      
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center space-x-1">
            <Calendar className="h-4 w-4" />
            <span>{new Date(date).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="h-4 w-4" />
            <span>Time: {timeComplexity}</span>
          </div>
        </div>
        
        <div className="text-sm text-muted-foreground">
          <span>Space: {spaceComplexity}</span>
        </div>
        
        {notes && (
          <div className="mt-3 p-3 bg-muted/30 rounded-md">
            <p className="text-sm text-muted-foreground">{notes}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ProblemCard;