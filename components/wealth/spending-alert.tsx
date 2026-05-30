"use client";

import { useState } from "react";
import { ArrowLeft, X, Sparkles, TrendingUp, Check, HelpCircle, Send, AlertTriangle, Bell, Wallet, Target } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SpendingAlertProps {
  isOpen: boolean;
  onClose: () => void;
}

const REMIND_LATER_RESPONSE = "Understood. I'll revisit this during tomorrow's review.";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export function SpendingAlert({ isOpen, onClose }: SpendingAlertProps) {
  const [showChat, setShowChat] = useState(false);
  const [showImpactScreen, setShowImpactScreen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleAction = (action: "expected" | "unexpected" | "tell-more") => {
    if (action === "unexpected") {
      setShowImpactScreen(true);
      return;
    }

    setShowChat(true);

    let userMessage = "";
    let aiResponse = "";

    switch (action) {
      case "expected":
        userMessage = "This spending increase is expected.";
        aiResponse = "Got it! I've noted that this dining expense increase is intentional.\n\nI'll adjust your spending patterns accordingly and won't flag similar increases in the dining category for the next few weeks.\n\nWould you like me to update your monthly dining budget to reflect this change?";
        break;
      case "unexpected":
        userMessage = "This spending increase is unexpected.";
        aiResponse = "Thank you for confirming. Let me help you understand this better.\n\n**Breakdown of your dining expenses:**\n• Week 1: ₹5,200 (Restaurants: ₹3,800, Delivery: ₹1,400)\n• Week 2: ₹6,500 (Restaurants: ₹4,200, Delivery: ₹2,300)\n• Week 3: ₹6,800 (Restaurants: ₹4,500, Delivery: ₹2,300)\n\nI notice most of the increase comes from food delivery apps. Would you like me to set up spending alerts for delivery orders above ₹500?";
        break;
      case "tell-more":
        userMessage = "Tell me more about this spending pattern.";
        aiResponse = "Here's a detailed analysis of your dining expenses:\n\n**3-Week Trend:**\n• Previous average: ₹4,500/week\n• Current average: ₹6,167/week\n• Increase: 37% (₹1,667/week)\n\n**Top Spending Categories:**\n1. Restaurant visits: 65% of dining spend\n2. Food delivery: 35% of dining spend\n\n**Monthly Impact:**\nAt this rate, your monthly dining spend would be ₹26,700 vs your usual ₹18,000 – an extra ₹8,700/month.\n\nThis could affect your savings goal by approximately ₹1.04L annually. Would you like suggestions to optimize?";
        break;
    }

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: userMessage,
    };

    setMessages([userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: aiResponse,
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
        "Based on your spending history, I recommend setting a weekly dining budget of ₹5,000. This gives you flexibility while keeping your finances on track. Shall I set up automatic alerts when you approach this limit?",
        "I can help you identify which restaurants or delivery services are contributing most to this increase. Would you like me to generate a detailed breakdown by merchant?",
        "One effective strategy is the 'mindful spending' approach – before ordering delivery, wait 10 minutes. This simple pause often reduces impulse orders by 30%. Would you like me to send you a gentle reminder before high-value food orders?",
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
    setShowImpactScreen(false);
    setMessages([]);
    setInput("");
    onClose();
  };

  const handleRemindLater = () => {
    setShowImpactScreen(false);
    setShowChat(true);

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: "Remind me later",
    };

    setMessages([userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: REMIND_LATER_RESPONSE,
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1500);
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
          {!showChat && !showImpactScreen ? (
            <div className="space-y-8">
              {/* AI Avatar and Message */}
              <div className="text-center pt-8">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center mx-auto mb-6 ring-2 ring-primary/20">
                  <Sparkles className="w-10 h-10 text-primary" />
                </div>
              </div>

              {/* Alert Card */}
              <div className="bg-gradient-to-br from-warning/10 to-warning/5 border border-warning/20 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-6 h-6 rounded-full bg-warning/20 flex items-center justify-center">
                    <TrendingUp className="w-3.5 h-3.5 text-warning" />
                  </div>
                  <span className="text-xs font-semibold text-warning uppercase tracking-wide">Spending Pattern</span>
                </div>
                <p className="text-foreground text-lg leading-relaxed">
                  I noticed your dining expenses increased from{" "}
                  <span className="font-semibold text-primary">₹4,500/week</span> to{" "}
                  <span className="font-semibold text-primary">₹6,800/week</span> over the last 3 weeks.
                </p>
              </div>

              {/* Question */}
              <div className="text-center">
                <p className="text-xl font-medium text-foreground">Is this intentional?</p>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-4">
                <Button
                  onClick={() => handleAction("expected")}
                  className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl flex items-center justify-center gap-3"
                >
                  <Check className="w-5 h-5" />
                  <span className="text-base font-medium">Expected</span>
                </Button>
                <Button
                  onClick={() => handleAction("unexpected")}
                  variant="outline"
                  className="w-full h-14 bg-card hover:bg-secondary border-border rounded-xl flex items-center justify-center gap-3"
                >
                  <X className="w-5 h-5" />
                  <span className="text-base font-medium">Unexpected</span>
                </Button>
                <Button
                  onClick={() => handleAction("tell-more")}
                  variant="outline"
                  className="w-full h-14 bg-card hover:bg-secondary border-border rounded-xl flex items-center justify-center gap-3"
                >
                  <HelpCircle className="w-5 h-5" />
                  <span className="text-base font-medium">Tell Me More</span>
                </Button>
                <Button
                  onClick={handleRemindLater}
                  variant="outline"
                  className="w-full h-14 bg-card hover:bg-secondary border-border rounded-xl flex items-center justify-center gap-3"
                >
                  <Bell className="w-5 h-5" />
                  <span className="text-base font-medium">Remind Me Later</span>
                </Button>
              </div>
            </div>
          ) : showImpactScreen ? (
            <div className="space-y-6">
              {/* AI Avatar and Response */}
              <div className="text-center pt-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center mx-auto mb-4 ring-2 ring-primary/20">
                  <Sparkles className="w-8 h-8 text-primary" />
                </div>
              </div>

              {/* Impact Cards */}
              <div className="space-y-4">
                {/* Savings Impact */}
                <div className="bg-gradient-to-br from-destructive/10 to-destructive/5 border border-destructive/20 rounded-2xl p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 rounded-full bg-destructive/20 flex items-center justify-center">
                      <AlertTriangle className="w-3.5 h-3.5 text-destructive" />
                    </div>
                    <span className="text-xs font-semibold text-destructive uppercase tracking-wide">Savings Impact</span>
                  </div>
                  <p className="text-foreground leading-relaxed">
                    If this trend continues, your annual savings could reduce by{" "}
                    <span className="font-semibold text-destructive">₹1.2L</span>.
                  </p>
                </div>

                {/* Goal Impact */}
                <div className="bg-gradient-to-br from-warning/10 to-warning/5 border border-warning/20 rounded-2xl p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 rounded-full bg-warning/20 flex items-center justify-center">
                      <Target className="w-3.5 h-3.5 text-warning" />
                    </div>
                    <span className="text-xs font-semibold text-warning uppercase tracking-wide">Goal Impact</span>
                  </div>
                  <p className="text-foreground leading-relaxed">
                    This may delay your <span className="font-semibold text-primary">House Goal</span> by approximately{" "}
                    <span className="font-semibold text-warning">3 months</span>.
                  </p>
                </div>
              </div>

              {/* Recommended Actions */}
              <div className="bg-card border border-border rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                    <Sparkles className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <span className="text-xs font-semibold text-primary uppercase tracking-wide">Recommended Actions</span>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center mt-0.5 flex-shrink-0">
                      <Bell className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-sm text-foreground">Set Dining Budget Alert</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center mt-0.5 flex-shrink-0">
                      <Wallet className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-sm text-foreground">Create Monthly Spending Cap</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center mt-0.5 flex-shrink-0">
                      <Target className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-sm text-foreground">Redirect Excess Spending to House Goal</span>
                  </li>
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-2">
                <Button
                  onClick={() => {
                    setShowImpactScreen(false);
                    setShowChat(true);
                    const userMsg: Message = { id: Date.now().toString(), role: "user", content: "Set up a dining budget alert for me." };
                    setMessages([userMsg]);
                    setIsTyping(true);
                    setTimeout(() => {
                      const aiMsg: Message = { id: (Date.now() + 1).toString(), role: "assistant", content: "I've set up a dining budget alert for you.\n\n**Alert Configuration:**\n• Weekly limit: ₹5,000\n• Alert at: 80% (₹4,000)\n• Notification: Push + Email\n\nYou'll receive a gentle reminder when you reach ₹4,000 in weekly dining expenses, giving you time to adjust before hitting your limit." };
                      setMessages(prev => [...prev, aiMsg]);
                      setIsTyping(false);
                    }, 1500);
                  }}
                  className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl flex items-center justify-center gap-3"
                >
                  <Bell className="w-5 h-5" />
                  <span className="text-base font-medium">Set Alert</span>
                </Button>
                <Button
                  onClick={() => {
                    setShowImpactScreen(false);
                    setShowChat(true);
                    const userMsg: Message = { id: Date.now().toString(), role: "user", content: "Create a monthly spending budget for dining." };
                    setMessages([userMsg]);
                    setIsTyping(true);
                    setTimeout(() => {
                      const aiMsg: Message = { id: (Date.now() + 1).toString(), role: "assistant", content: "I've created a monthly dining budget based on your previous spending patterns.\n\n**Budget Details:**\n• Monthly cap: ₹20,000\n• Weekly allocation: ₹5,000\n• Current month spent: ₹13,600 (68%)\n• Remaining: ₹6,400\n\nThis keeps you aligned with your House Goal timeline. I'll track your spending and notify you of any overages." };
                      setMessages(prev => [...prev, aiMsg]);
                      setIsTyping(false);
                    }, 1500);
                  }}
                  variant="outline"
                  className="w-full h-14 bg-card hover:bg-secondary border-border rounded-xl flex items-center justify-center gap-3"
                >
                  <Wallet className="w-5 h-5" />
                  <span className="text-base font-medium">Create Budget</span>
                </Button>
                <Button
                  onClick={() => {
                    setShowImpactScreen(false);
                    setShowChat(true);
                    const userMsg: Message = { id: Date.now().toString(), role: "user", content: "Show me how this affects my House Goal." };
                    setMessages([userMsg]);
                    setIsTyping(true);
                    setTimeout(() => {
                      const aiMsg: Message = { id: (Date.now() + 1).toString(), role: "assistant", content: "Here's the impact analysis on your House Goal:\n\n**Current Status:**\n• Goal: ₹25L for down payment\n• Progress: ₹11.25L (45%)\n• Original timeline: December 2026\n\n**With Current Spending:**\n• Monthly savings reduced by: ₹10,000\n• New timeline: March 2027 (+3 months)\n\n**Recovery Options:**\n1. Reduce dining to ₹4,500/week → Back on track\n2. Increase monthly SIP by ₹5,000 → Partial recovery\n3. One-time transfer of ₹30,000 → Immediate boost\n\nWould you like me to implement any of these?" };
                      setMessages(prev => [...prev, aiMsg]);
                      setIsTyping(false);
                    }, 1500);
                  }}
                  variant="outline"
                  className="w-full h-14 bg-card hover:bg-secondary border-border rounded-xl flex items-center justify-center gap-3"
                >
                  <Target className="w-5 h-5" />
                  <span className="text-base font-medium">Review Goal Impact</span>
                </Button>
                <Button
                  onClick={handleRemindLater}
                  variant="outline"
                  className="w-full h-14 bg-card hover:bg-secondary border-border rounded-xl flex items-center justify-center gap-3"
                >
                  <Bell className="w-5 h-5" />
                  <span className="text-base font-medium">Remind Me Later</span>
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
              className="flex-1 h-12 px-4 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
            />
            <Button
              type="submit"
              size="icon"
              className="h-12 w-12 rounded-xl bg-primary hover:bg-primary/90"
              disabled={!input.trim()}
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
