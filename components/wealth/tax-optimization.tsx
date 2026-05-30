"use client";

import { useState } from "react";
import { ArrowLeft, X, Sparkles, Crown, Calculator, Users, Shield, TrendingUp, PieChart, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TaxOptimizationProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const proFeatures = [
  { icon: Calculator, label: "Tax Forecasting" },
  { icon: Users, label: "Family Wealth Planning" },
  { icon: Shield, label: "Insurance Gap Analysis" },
  { icon: TrendingUp, label: "Predictive Cash Flow Management" },
  { icon: PieChart, label: "Portfolio Optimization" },
];

export function TaxOptimization({ isOpen, onClose }: TaxOptimizationProps) {
  const [showChat, setShowChat] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showUpgradeSuccess, setShowUpgradeSuccess] = useState(false);

  const handleUpgrade = () => {
    setShowUpgradeSuccess(true);
    setTimeout(() => {
      setShowUpgradeSuccess(false);
      setShowChat(true);
      const userMsg: Message = {
        id: Date.now().toString(),
        role: "user",
        content: "Show me my tax optimization opportunities.",
      };
      setMessages([userMsg]);
      setIsTyping(true);
      setTimeout(() => {
        const aiMsg: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: "Welcome to Nova Pro! Here's your personalized tax optimization analysis:\n\n**Identified Opportunities:**\n\n**1. Section 80C (₹1.5L limit)**\n• Current utilization: ₹1.2L\n• Gap: ₹30,000\n• Recommendation: Invest in ELSS funds before March 31st\n• Potential savings: ₹9,360\n\n**2. Section 80D (Health Insurance)**\n• Current: ₹15,000\n• Eligible: ₹50,000 (including parents)\n• Recommendation: Add parents' health cover\n• Potential savings: ₹10,920\n\n**3. NPS Additional Deduction (80CCD)**\n• Current: ₹0\n• Eligible: ₹50,000\n• Recommendation: Start NPS contributions\n• Potential savings: ₹15,600\n\n**Total Potential Savings: ₹35,880**\n\nWould you like me to create a tax-saving investment plan?",
        };
        setMessages((prev) => [...prev, aiMsg]);
        setIsTyping(false);
      }, 1500);
    }, 2000);
  };

  const handleMaybeLater = () => {
    setShowChat(true);
    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: "I'll consider upgrading later.",
    };
    setMessages([userMsg]);
    setIsTyping(true);
    setTimeout(() => {
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "No problem! I'll continue to monitor your finances and alert you to opportunities.\n\nIn the meantime, here's a quick tip based on what I can see:\n\n**Free Insight:**\nYour current 80C investments are at ₹1.2L. You have until March 31st to invest ₹30,000 more and maximize your tax savings under this section.\n\nWould you like me to remind you about the Pro features next month?",
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const responses = [
        "Based on your income bracket of 30%, every ₹10,000 invested in tax-saving instruments saves you ₹3,120 in taxes. I recommend prioritizing ELSS funds for their dual benefit of tax savings and wealth creation.",
        "Looking at your investment pattern, you tend to make tax-saving investments in January-March. Starting earlier (April-June) through SIPs would give your investments more time to grow while spreading the financial burden.",
        "Your current portfolio has good equity exposure. For tax optimization, consider debt-oriented funds in your parents' names if they're in a lower tax bracket – this is a legitimate way to reduce family tax liability.",
      ];

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: responses[Math.floor(Math.random() * responses.length)],
      };

      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleClose = () => {
    setShowChat(false);
    setShowUpgradeSuccess(false);
    setMessages([]);
    setInput("");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-background">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="flex items-center justify-between px-4 py-4">
          <button
            onClick={handleClose}
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-secondary transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-primary" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-foreground">Nova AI CFO</h2>
              <p className="text-xs text-primary">Online</p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-secondary transition-colors"
          >
            <X className="w-5 h-5 text-foreground" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 py-6 pb-32" style={{ height: "calc(100vh - 140px)" }}>
        <div className="max-w-lg mx-auto">
          {showUpgradeSuccess ? (
            <div className="flex flex-col items-center justify-center pt-20 space-y-6">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center ring-4 ring-primary/20 animate-pulse">
                <Check className="w-12 h-12 text-primary" />
              </div>
              <div className="text-center space-y-2">
                <h3 className="text-2xl font-semibold text-foreground">Welcome to Pro!</h3>
                <p className="text-muted-foreground">Unlocking your personalized insights...</p>
              </div>
            </div>
          ) : !showChat ? (
            <div className="space-y-8">
              {/* AI Avatar and Message */}
              <div className="text-center pt-8">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center mx-auto mb-6 ring-2 ring-primary/20">
                  <Sparkles className="w-10 h-10 text-primary" />
                </div>
                <p className="text-foreground text-lg leading-relaxed max-w-sm mx-auto">
                  I identified a potential tax optimization opportunity based on your current investments and projected income.
                </p>
              </div>

              {/* Tax Savings Detected Card */}
              <div className="bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                    <Calculator className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <span className="text-xs font-semibold text-primary uppercase tracking-wide">Opportunity Detected</span>
                </div>
                <p className="text-foreground text-lg font-medium">
                  Potential tax savings detected.
                </p>
                <p className="text-muted-foreground text-sm mt-2">
                  Unlock detailed tax forecasting and personalized recommendations.
                </p>
              </div>

              {/* Pro Features */}
              <div className="bg-card border border-border rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-5">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-amber-500/20 to-amber-600/20 flex items-center justify-center">
                    <Crown className="w-3.5 h-3.5 text-amber-500" />
                  </div>
                  <span className="text-xs font-semibold text-amber-500 uppercase tracking-wide">Pro Features Include</span>
                </div>
                <ul className="space-y-4">
                  {proFeatures.map((feature) => (
                    <li key={feature.label} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                        <feature.icon className="w-4 h-4 text-foreground" />
                      </div>
                      <span className="text-sm text-foreground">{feature.label}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-4">
                <Button
                  onClick={handleUpgrade}
                  className="w-full h-14 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white rounded-xl flex items-center justify-center gap-3 shadow-lg shadow-amber-500/20"
                >
                  <Crown className="w-5 h-5" />
                  <span className="text-base font-medium">Upgrade to Pro</span>
                </Button>
                <Button
                  onClick={handleMaybeLater}
                  variant="outline"
                  className="w-full h-14 bg-card hover:bg-secondary border-border rounded-xl flex items-center justify-center gap-3"
                >
                  <span className="text-base font-medium">Maybe Later</span>
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                      message.role === "user"
                        ? "bg-primary text-primary-foreground rounded-br-md"
                        : "bg-card border border-border rounded-bl-md"
                    }`}
                  >
                    {message.role === "assistant" && (
                      <div className="flex items-center gap-2 mb-2">
                        <Sparkles className="w-3 h-3 text-primary" />
                        <span className="text-xs font-medium text-primary">Nova</span>
                      </div>
                    )}
                    <p className="text-sm leading-relaxed whitespace-pre-line">{message.content}</p>
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-card border border-border rounded-2xl rounded-bl-md px-4 py-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles className="w-3 h-3 text-primary" />
                      <span className="text-xs font-medium text-primary">Nova</span>
                    </div>
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Input */}
      <div className="fixed bottom-0 left-0 right-0 bg-background/80 backdrop-blur-xl border-t border-border p-4">
        <form onSubmit={handleSubmit} className="max-w-lg mx-auto">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Nova anything..."
              className="flex-1 h-12 px-4 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            />
            <Button
              type="submit"
              size="icon"
              className="w-12 h-12 rounded-xl bg-primary hover:bg-primary/90"
              disabled={!input.trim()}
            >
              <Sparkles className="w-5 h-5" />
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
