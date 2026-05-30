"use client";

import { Sparkles, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";

interface NovaAICardProps {
  insight: string;
  priority: "high" | "medium" | "low";
  onClick: () => void;
}

export function NovaAICard({ insight, onClick }: NovaAICardProps) {
  return (
    <Card
      onClick={onClick}
      className="relative overflow-hidden bg-gradient-to-br from-primary/20 via-card to-card border-primary/30 cursor-pointer group transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 active:scale-[0.98]"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="relative p-5">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-primary" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">Nova AI CFO</h3>
            <p className="text-xs text-primary">Priority Insight</p>
          </div>
        </div>
        <p className="text-sm text-foreground/90 leading-relaxed mb-2">
          {insight}
        </p>
        <p className="text-xs text-primary/80 mb-4">
          Taking action within the next 30 days can recover most of the gap.
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-primary font-medium group-hover:underline">
            See Recovery Plan
          </span>
          <ChevronRight className="w-4 h-4 text-primary transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Card>
  );
}
