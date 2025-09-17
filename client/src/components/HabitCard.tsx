import { useState } from "react";
import { Check, Flame, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

export interface Habit {
  id: string;
  name: string;
  description?: string;
  frequency: "daily" | "weekly";
  currentStreak: number;
  longestStreak: number;
  completedToday: boolean;
  weeklyProgress: number; // percentage for weekly habits
}

interface HabitCardProps {
  habit: Habit;
  onToggleComplete: (habitId: string) => void;
}

export function HabitCard({ habit, onToggleComplete }: HabitCardProps) {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleToggle = () => {
    setIsAnimating(true);
    onToggleComplete(habit.id);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const getStreakColor = (streak: number) => {
    if (streak >= 30) return "text-accent";
    if (streak >= 7) return "text-primary";
    return "text-muted-foreground";
  };

  const getMotivationalMessage = (streak: number) => {
    if (streak === 0) return "Start your journey!";
    if (streak === 1) return "Great start!";
    if (streak === 7) return "One week strong! 🎉";
    if (streak === 30) return "Amazing month! 🔥";
    if (streak >= 100) return "Century club! 💯";
    return `${streak} days strong!`;
  };

  return (
    <Card className="transition-all duration-200 hover:bg-muted/50" data-testid={`card-habit-${habit.id}`}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between space-x-4">
          {/* Habit Info */}
          <div className="flex-1 space-y-2">
            <div className="flex items-center space-x-3">
              <Button
                variant={habit.completedToday ? "default" : "outline"}
                size="sm"
                onClick={handleToggle}
                className={`h-8 w-8 p-0 rounded-md transition-all duration-300 ${
                  habit.completedToday 
                    ? "bg-primary hover:bg-primary/90" 
                    : "hover:bg-muted"
                } ${isAnimating ? "animate-check-bounce" : ""}`}
                data-testid={`button-toggle-${habit.id}`}
              >
                {habit.completedToday && <Check className="h-4 w-4" />}
              </Button>
              
              <div>
                <h3 className="font-semibold text-foreground" data-testid={`text-habit-name-${habit.id}`}>
                  {habit.name}
                </h3>
                {habit.description && (
                  <p className="text-sm text-muted-foreground" data-testid={`text-habit-description-${habit.id}`}>
                    {habit.description}
                  </p>
                )}
              </div>
            </div>

            {/* Progress for weekly habits */}
            {habit.frequency === "weekly" && (
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Weekly Progress</span>
                  <span className="text-foreground font-medium">{habit.weeklyProgress}%</span>
                </div>
                <Progress value={habit.weeklyProgress} className="h-1.5" />
              </div>
            )}

            {/* Motivational message */}
            <p className="text-xs text-primary font-medium">
              {getMotivationalMessage(habit.currentStreak)}
            </p>
          </div>

          {/* Streak Counter */}
          <div className="flex flex-col items-end space-y-2">
            <div className="flex items-center space-x-1">
              <Flame className={`h-4 w-4 ${getStreakColor(habit.currentStreak)}`} />
              <span className={`font-bold ${getStreakColor(habit.currentStreak)}`} data-testid={`text-current-streak-${habit.id}`}>
                {habit.currentStreak}
              </span>
            </div>
            
            <div className="flex items-center space-x-1">
              <Calendar className="h-3 w-3 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">
                Best: {habit.longestStreak}
              </span>
            </div>
            
            <span className="text-xs text-muted-foreground px-2 py-1 bg-muted rounded-md">
              {habit.frequency}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}