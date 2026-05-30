"use client";

import { DollarSign, TrendingDown, Shield, ChevronRight } from "lucide-react";

interface AttentionItemProps {
  title: string;
  description: string;
  icon: "tax" | "spending" | "insurance";
  onClick?: () => void;
}

const iconMap = {
  tax: DollarSign,
  spending: TrendingDown,
  insurance: Shield,
};

const colorMap = {
  tax: "text-[var(--success)] bg-[var(--success)]/15",
  spending: "text-[var(--warning)] bg-[var(--warning)]/15",
  insurance: "text-[var(--info)] bg-[var(--info)]/15",
};

export function AttentionItem({ title, description, icon, onClick }: AttentionItemProps) {
  const Icon = iconMap[icon];
  const colorClass = colorMap[icon];

  return (
    <div
      onClick={onClick}
      className="flex items-center gap-3 p-3 rounded-xl bg-card/50 border border-border/50 cursor-pointer transition-all duration-200 hover:bg-card hover:border-border active:scale-[0.98]"
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colorClass}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-medium text-foreground truncate">{title}</h4>
        <p className="text-xs text-muted-foreground truncate">{description}</p>
      </div>
      <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
    </div>
  );
}
