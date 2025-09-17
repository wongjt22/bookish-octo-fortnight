import { Trophy, Target, Zap, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface MotivationalBannerProps {
  totalHabits: number;
  completedToday: number;
  totalStreak: number;
  longestStreak: number;
}

export function MotivationalBanner({ 
  totalHabits, 
  completedToday, 
  totalStreak, 
  longestStreak 
}: MotivationalBannerProps) {
  const completionRate = totalHabits > 0 ? Math.round((completedToday / totalHabits) * 100) : 0;
  
  const getMotivationalMessage = () => {
    if (completionRate === 100) {
      return "Perfect day! You're crushing it! 🎉";
    } else if (completionRate >= 75) {
      return "Almost there! Finish strong! 💪";
    } else if (completionRate >= 50) {
      return "Great progress! Keep going! 🚀";
    } else if (completionRate > 0) {
      return "Nice start! Let's build momentum! ⚡";
    } else {
      return "Your journey starts now! 🌟";
    }
  };

  const getMessageColor = () => {
    if (completionRate === 100) return "text-primary";
    if (completionRate >= 75) return "text-accent";
    if (completionRate >= 50) return "text-secondary";
    return "text-muted-foreground";
  };

  return (
    <Card className="bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <h2 className={`text-lg font-semibold ${getMessageColor()}`} data-testid="text-motivational-message">
              {getMotivationalMessage()}
            </h2>
            <p className="text-sm text-muted-foreground">
              {completedToday} of {totalHabits} habits completed today
            </p>
          </div>
          
          <div className="flex items-center space-x-6">
            <div className="text-center">
              <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-md mb-1">
                <Target className="h-5 w-5 text-primary" />
              </div>
              <div className="text-xs text-muted-foreground">Today</div>
              <div className="font-bold text-foreground" data-testid="text-completion-rate">
                {completionRate}%
              </div>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center w-10 h-10 bg-accent/10 rounded-md mb-1">
                <Zap className="h-5 w-5 text-accent" />
              </div>
              <div className="text-xs text-muted-foreground">Current</div>
              <div className="font-bold text-foreground" data-testid="text-total-streak">
                {totalStreak}
              </div>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center w-10 h-10 bg-secondary/10 rounded-md mb-1">
                <Trophy className="h-5 w-5 text-secondary" />
              </div>
              <div className="text-xs text-muted-foreground">Best</div>
              <div className="font-bold text-foreground" data-testid="text-longest-streak">
                {longestStreak}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}