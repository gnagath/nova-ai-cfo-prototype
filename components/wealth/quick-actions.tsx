"use client";

import { PieChart, Target, Calculator, Users } from "lucide-react";

interface QuickAction {
  label: string;
  icon: "portfolio" | "goals" | "tax" | "family";
}

interface QuickActionsProps {
  actions: QuickAction[];
  onAction?: (action: string) => void;
}

const iconMap = {
  portfolio: PieChart,
  goals: Target,
  tax: Calculator,
  family: Users,
};

export function QuickActions({ actions, onAction }: QuickActionsProps) {
  return (
    <div className="grid grid-cols-4 gap-3">
      {actions.map((action) => {
        const Icon = iconMap[action.icon];
        return (
          <button
            key={action.label}
            onClick={() => onAction?.(action.label)}
            className="flex flex-col items-center gap-2 p-3 rounded-xl bg-card border border-border/50 transition-all duration-200 hover:bg-secondary hover:border-border active:scale-95"
          >
            <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
              <Icon className="w-5 h-5 text-primary" />
            </div>
            <span className="text-xs font-medium text-foreground text-center leading-tight">
              {action.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
