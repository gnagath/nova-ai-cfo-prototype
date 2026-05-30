"use client";

import { Home, GraduationCap, Umbrella } from "lucide-react";

interface Goal {
  name: string;
  icon: "retirement" | "house" | "education";
  progress: number;
  target: string;
  current: string;
}

interface GoalProgressProps {
  goals: Goal[];
}

const iconMap = {
  retirement: Umbrella,
  house: Home,
  education: GraduationCap,
};

export function GoalProgress({ goals }: GoalProgressProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium text-muted-foreground">Goal Progress</h3>
      <div className="space-y-3">
        {goals.map((goal) => {
          const Icon = iconMap[goal.icon];
          return (
            <div key={goal.name} className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
                <Icon className="w-4 h-4 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-foreground truncate">{goal.name}</span>
                  <span className="text-xs text-muted-foreground">{goal.progress}%</span>
                </div>
                <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${goal.progress}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
