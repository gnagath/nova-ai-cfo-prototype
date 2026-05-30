"use client";

import { useState } from "react";
import { Bell, Settings } from "lucide-react";
import { FinancialHealthScore } from "@/components/wealth/financial-health-score";
import { GoalProgress } from "@/components/wealth/goal-progress";
import { NovaAICard } from "@/components/wealth/nova-ai-card";
import { AttentionItem } from "@/components/wealth/attention-item";
import { QuickActions } from "@/components/wealth/quick-actions";
import { NovaChat } from "@/components/wealth/nova-chat";
import { SpendingAlert } from "@/components/wealth/spending-alert";
import { TaxOptimization } from "@/components/wealth/tax-optimization";

const userData = {
  name: "Gopakumar",
  healthScore: 82,
  healthChange: 3.2,
  netWorth: 8420000,
  netWorthChange: 2.4,
};

const goals = [
  { name: "Retirement", icon: "retirement" as const, progress: 68, target: "₹2.1 Cr", current: "₹1.43 Cr" },
  { name: "House Down Payment", icon: "house" as const, progress: 45, target: "₹25L", current: "₹11.25L" },
  { name: "Education Fund", icon: "education" as const, progress: 82, target: "₹15L", current: "₹12.3L" },
];

const attentionItems = [
  {
    title: "Tax Optimization",
    description: "Potential ₹18,000 savings identified",
    icon: "tax" as const,
  },
  {
    title: "Dining Expenses",
    description: "↑ 23% for 3 consecutive weeks",
    icon: "spending" as const,
  },
  {
    title: "Insurance Review",
    description: "Annual review due in 14 days",
    icon: "insurance" as const,
  },
];

const quickActions = [
  { label: "Portfolio", icon: "portfolio" as const },
  { label: "Goals", icon: "goals" as const },
  { label: "Tax Planning", icon: "tax" as const },
  { label: "Family", icon: "family" as const },
];

const aiInsight = "Your retirement goal is projected to be delayed by 8 months due to recent market movements. I've identified 3 optimization strategies that could help get you back on track.";

export default function WealthHomePage() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isSpendingAlertOpen, setIsSpendingAlertOpen] = useState(false);
  const [isTaxOptimizationOpen, setIsTaxOptimizationOpen] = useState(false);

  const formatCurrency = (value: number) => {
    // Indian numbering format
    if (value >= 10000000) {
      return "₹" + (value / 10000000).toFixed(2) + " Cr";
    } else if (value >= 100000) {
      return "₹" + (value / 100000).toFixed(2) + " L";
    } else {
      return "₹" + value.toLocaleString("en-IN");
    }
  };

  return (
    <>
      <main className="min-h-screen bg-background">
        {/* Mobile Container */}
        <div className="max-w-md mx-auto min-h-screen bg-background">
          {/* Header */}
          <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-xl px-5 py-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Good morning,</p>
                <h1 className="text-xl font-semibold text-foreground">{userData.name}</h1>
              </div>
              <div className="flex items-center gap-2">
                <button className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center hover:bg-secondary transition-colors">
                  <Bell className="w-5 h-5 text-foreground" />
                </button>
                <button className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center hover:bg-secondary transition-colors">
                  <Settings className="w-5 h-5 text-foreground" />
                </button>
              </div>
            </div>
          </header>

          {/* Content */}
          <div className="px-5 pb-8 space-y-6">
            {/* Top Section: Health Score & Net Worth */}
            <section className="space-y-4">
              <div className="flex items-start justify-between">
                <FinancialHealthScore score={userData.healthScore} change={userData.healthChange} />
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Net Worth</p>
                  <p className="text-2xl font-bold text-foreground">{formatCurrency(userData.netWorth)}</p>
                  <p className="text-xs text-primary">+{userData.netWorthChange}% this month</p>
                </div>
              </div>
              
              {/* Goal Progress */}
              <div className="p-4 rounded-2xl bg-card border border-border">
                <GoalProgress goals={goals} />
              </div>
            </section>

            {/* Hero Section: Nova AI CFO Card */}
            <section>
              <div className="mb-3">
                <p className="text-sm font-medium text-foreground">Overnight Review Complete</p>
                <p className="text-xs text-muted-foreground">3 items require attention</p>
                <p className="text-[11px] text-muted-foreground/70 mt-1">Next review available tomorrow</p>
              </div>
              <NovaAICard
                insight={aiInsight}
                priority="high"
                onClick={() => setIsChatOpen(true)}
              />
            </section>

            {/* Secondary Section: Attention Items */}
            <section className="space-y-3">
              <h3 className="text-sm font-medium text-muted-foreground">Needs Your Attention</h3>
              <div className="space-y-2">
                {attentionItems.map((item) => (
                  <AttentionItem
                    key={item.title}
                    title={item.title}
                    description={item.description}
                    icon={item.icon}
                    onClick={() => {
                      if (item.icon === "spending") {
                        setIsSpendingAlertOpen(true);
                      } else if (item.icon === "tax") {
                        setIsTaxOptimizationOpen(true);
                      } else {
                        setIsChatOpen(true);
                      }
                    }}
                  />
                ))}
              </div>
            </section>

            {/* Quick Actions */}
            <section className="space-y-3">
              <h3 className="text-sm font-medium text-muted-foreground">Quick Actions</h3>
              <QuickActions actions={quickActions} />
            </section>
          </div>
        </div>
      </main>

      {/* Nova Chat Overlay */}
      <NovaChat
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        initialMessage={aiInsight}
      />

      {/* Spending Alert Overlay */}
      <SpendingAlert
        isOpen={isSpendingAlertOpen}
        onClose={() => setIsSpendingAlertOpen(false)}
      />

      {/* Tax Optimization Overlay */}
      <TaxOptimization
        isOpen={isTaxOptimizationOpen}
        onClose={() => setIsTaxOptimizationOpen(false)}
      />
    </>
  );
}
