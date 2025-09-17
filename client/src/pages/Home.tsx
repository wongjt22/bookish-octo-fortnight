import { useState } from "react";
import { Layout } from "@/components/Layout";
import { HabitCard, type Habit } from "@/components/HabitCard";
import { MotivationalBanner } from "@/components/MotivationalBanner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

// Mock data for demonstration
const mockHabits: Habit[] = [
  {
    id: "1",
    name: "Morning Exercise",
    description: "30 minutes of cardio or strength training",
    frequency: "daily",
    currentStreak: 12,
    longestStreak: 25,
    completedToday: true,
    weeklyProgress: 85
  },
  {
    id: "2", 
    name: "Read Books",
    description: "Read for at least 20 minutes",
    frequency: "daily",
    currentStreak: 8,
    longestStreak: 15,
    completedToday: false,
    weeklyProgress: 70
  },
  {
    id: "3",
    name: "Meditate",
    description: "10 minutes of mindfulness meditation",
    frequency: "daily",
    currentStreak: 5,
    longestStreak: 21,
    completedToday: true,
    weeklyProgress: 90
  },
  {
    id: "4",
    name: "Learn Spanish",
    description: "Practice Spanish on Duolingo",
    frequency: "daily",
    currentStreak: 0,
    longestStreak: 7,
    completedToday: false,
    weeklyProgress: 40
  },
  {
    id: "5",
    name: "Weekly Planning",
    description: "Plan the upcoming week and review goals",
    frequency: "weekly",
    currentStreak: 3,
    longestStreak: 8,
    completedToday: false,
    weeklyProgress: 75
  }
];

export default function Home() {
  const [habits, setHabits] = useState<Habit[]>(mockHabits);

  const handleToggleComplete = (habitId: string) => {
    setHabits(prevHabits => 
      prevHabits.map(habit => {
        if (habit.id === habitId) {
          const newCompletedToday = !habit.completedToday;
          const newCurrentStreak = newCompletedToday 
            ? habit.currentStreak + 1 
            : Math.max(0, habit.currentStreak - 1);
          
          return {
            ...habit,
            completedToday: newCompletedToday,
            currentStreak: newCurrentStreak,
            longestStreak: Math.max(habit.longestStreak, newCurrentStreak),
            weeklyProgress: newCompletedToday 
              ? Math.min(100, habit.weeklyProgress + 20)
              : Math.max(0, habit.weeklyProgress - 20)
          };
        }
        return habit;
      })
    );
  };

  const dailyHabits = habits.filter(h => h.frequency === "daily");
  const weeklyHabits = habits.filter(h => h.frequency === "weekly");
  const completedToday = habits.filter(h => h.completedToday).length;
  const totalStreak = habits.reduce((sum, h) => sum + h.currentStreak, 0);
  const longestStreak = Math.max(...habits.map(h => h.longestStreak));
  const overallProgress = habits.length > 0 ? Math.round((completedToday / habits.length) * 100) : 0;

  return (
    <Layout>
      <div className="space-y-8">
        {/* Motivational Banner */}
        <MotivationalBanner
          totalHabits={habits.length}
          completedToday={completedToday}
          totalStreak={totalStreak}
          longestStreak={longestStreak}
        />

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Today's Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-foreground" data-testid="text-progress-percentage">
                    {overallProgress}%
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {completedToday}/{habits.length}
                  </span>
                </div>
                <Progress value={overallProgress} className="h-2" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Active Habits
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground" data-testid="text-total-habits">
                {habits.length}
              </div>
              <p className="text-sm text-muted-foreground">
                {dailyHabits.length} daily, {weeklyHabits.length} weekly
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Combined Streak
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary" data-testid="text-combined-streak">
                {totalStreak}
              </div>
              <p className="text-sm text-muted-foreground">
                Best: {longestStreak} days
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Daily Habits */}
        {dailyHabits.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">Daily Habits</h2>
            <div className="grid gap-4">
              {dailyHabits.map(habit => (
                <HabitCard
                  key={habit.id}
                  habit={habit}
                  onToggleComplete={handleToggleComplete}
                />
              ))}
            </div>
          </div>
        )}

        {/* Weekly Habits */}
        {weeklyHabits.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">Weekly Habits</h2>
            <div className="grid gap-4">
              {weeklyHabits.map(habit => (
                <HabitCard
                  key={habit.id}
                  habit={habit}
                  onToggleComplete={handleToggleComplete}
                />
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {habits.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <div className="space-y-4">
                <div className="text-4xl">🎯</div>
                <h3 className="text-lg font-semibold text-foreground">No habits yet</h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  Start building better habits today! Add your first habit and begin your journey toward positive change.
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
}