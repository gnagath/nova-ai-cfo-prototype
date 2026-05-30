"use client";

import { useState, useRef, useEffect } from "react";
import { X, Sparkles, Send, ArrowLeft, TrendingDown, Target, Lightbulb, Play, ArrowUpCircle, MessageCircle, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  isInitialBriefing?: boolean;
}

interface NovaChatProps {
  isOpen: boolean;
  onClose: () => void;
  initialMessage?: string;
}

const REMIND_LATER_RESPONSE = "Understood. I'll revisit this during tomorrow's review.";

interface BriefingData {
  greeting: string;
  priority: {
    title: string;
    description: string;
  };
  explanation: string;
  impact: string;
  recommendations: string[];
}

const briefingData: BriefingData = {
  greeting: "Good Morning Gopakumar",
  priority: {
    title: "Highest Priority",
    description: "Your retirement goal is projected to be delayed by 8 months due to recent market movement.",
  },
  explanation: "The recent correction in equity markets has reduced your portfolio value by 4.2%. Your retirement corpus, currently at ₹48.5L, is now tracking below the projected growth curve we established in January.",
  impact: "At the current trajectory, your target retirement date of April 2042 may shift to December 2042. This assumes no changes to your current SIP contributions or asset allocation.",
  recommendations: [
    "Increase monthly SIP by ₹5,000 to recover the gap within 18 months",
    "Rebalance 8% from debt to large-cap equity funds for better growth potential",
    "Consider a one-time top-up of ₹50,000 during this market dip",
  ],
};

function InitialBriefing({
  onActionClick,
  onRemindLater,
}: {
  onActionClick: (action: string) => void;
  onRemindLater: () => void;
}) {
  return (
    <div className="space-y-6">
      {/* Greeting */}
      <div className="text-center pt-4">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center mx-auto mb-4 ring-2 ring-primary/20">
          <Sparkles className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-2xl font-semibold text-foreground mb-1">{briefingData.greeting}</h1>
        <p className="text-muted-foreground text-sm">During my overnight review, I identified 3 items requiring attention.</p>
      </div>

      {/* Priority Item Label */}
      <p className="text-xs text-muted-foreground text-center mb-3">Viewing 1 of 3 Priority Items</p>

      {/* Priority Alert */}
      <div className="bg-gradient-to-br from-destructive/10 to-destructive/5 border border-destructive/20 rounded-2xl p-5">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-6 h-6 rounded-full bg-destructive/20 flex items-center justify-center">
            <TrendingDown className="w-3.5 h-3.5 text-destructive" />
          </div>
          <span className="text-xs font-semibold text-destructive uppercase tracking-wide">{briefingData.priority.title}</span>
        </div>
        <p className="text-foreground font-medium leading-relaxed">{briefingData.priority.description}</p>
      </div>

      {/* Explanation */}
      <div className="bg-card border border-border rounded-2xl p-5 space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
            <Lightbulb className="w-4 h-4 text-blue-400" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-1.5">Explanation</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{briefingData.explanation}</p>
          </div>
        </div>
      </div>

      {/* Impact */}
      <div className="bg-card border border-border rounded-2xl p-5 space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
            <Target className="w-4 h-4 text-amber-400" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-1.5">Impact</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{briefingData.impact}</p>
          </div>
        </div>
      </div>

      {/* Recommended Actions */}
      <div className="bg-card border border-border rounded-2xl p-5">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-4 h-4 text-primary" />
          </div>
          <h3 className="text-sm font-semibold text-foreground">Recommended Actions</h3>
        </div>
        <ul className="space-y-3">
          {briefingData.recommendations.map((rec, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-medium text-primary">
                {index + 1}
              </span>
              <p className="text-sm text-muted-foreground leading-relaxed">{rec}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3 pt-2">
        <Button
          onClick={() => onActionClick("Show me a simulation of how increasing my SIP would affect my retirement timeline.")}
          className="h-auto py-4 px-4 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl flex flex-col items-center gap-2"
        >
          <Play className="w-5 h-5" />
          <span className="text-sm font-medium">Show Simulation</span>
        </Button>
        <Button
          onClick={() => onActionClick("I want to increase my SIP. What amount do you recommend and which funds should I add to?")}
          variant="outline"
          className="h-auto py-4 px-4 bg-card hover:bg-secondary border-border rounded-xl flex flex-col items-center gap-2"
        >
          <ArrowUpCircle className="w-5 h-5" />
          <span className="text-sm font-medium">Apply Recommendation</span>
        </Button>
        <Button
          onClick={() => onActionClick("I'd like to discuss this further. Can you explain more about the market conditions and my options?")}
          variant="outline"
          className="h-auto py-4 px-4 bg-card hover:bg-secondary border-border rounded-xl flex flex-col items-center gap-2"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="text-sm font-medium">Discuss Further</span>
        </Button>
        <Button
          onClick={onRemindLater}
          variant="outline"
          className="h-auto py-4 px-4 bg-card hover:bg-secondary border-border rounded-xl flex flex-col items-center gap-2"
        >
          <Bell className="w-5 h-5" />
          <span className="text-sm font-medium">Remind Me Later</span>
        </Button>
      </div>
    </div>
  );
}

export function NovaChat({ isOpen, onClose }: NovaChatProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showBriefing, setShowBriefing] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setShowBriefing(true);
      setMessages([]);
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (isOpen && !showBriefing) {
      inputRef.current?.focus();
    }
  }, [isOpen, showBriefing]);

  const handleRemindLater = () => {
    setShowBriefing(false);

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: "Remind me later",
    };

    setMessages([userMessage]);
    setIsTyping(true);

    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: REMIND_LATER_RESPONSE,
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleActionClick = (actionMessage: string) => {
    setShowBriefing(false);
    
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: actionMessage,
    };

    setMessages([userMessage]);
    setIsTyping(true);

    setTimeout(() => {
      const responses: Record<string, string> = {
        "Show me a simulation": "I've prepared a simulation for you. Based on your current portfolio of ₹48.5L and monthly SIP of ₹25,000:\n\n**Scenario A (No Changes):** Retirement corpus of ₹2.1 Cr by December 2042\n\n**Scenario B (+₹5,000 SIP):** Retirement corpus of ₹2.4 Cr by April 2042 (original target)\n\n**Scenario C (+₹10,000 SIP):** Retirement corpus of ₹2.7 Cr by April 2042 with 6-month buffer\n\nWould you like me to break down the fund allocation for any of these scenarios?",
        "increase my SIP": "Based on your current financial situation and the 8-month delay, I recommend increasing your SIP by ₹5,000 to ₹30,000 per month.\n\n**Suggested Allocation:**\n• ₹2,000 to Axis Bluechip Fund (Large Cap)\n• ₹2,000 to Parag Parikh Flexi Cap Fund\n• ₹1,000 to HDFC Small Cap Fund\n\nThis maintains your current 70-20-10 allocation while accelerating growth. Shall I initiate this increase?",
        "discuss this further": "Of course, let me provide more context.\n\nThe recent market correction of 4.2% was triggered by global factors including rising interest rates and geopolitical tensions. However, historically, such corrections have been followed by strong recoveries within 12-18 months.\n\nYour portfolio is well-diversified, but the timing means your equity portion took a temporary hit. The good news is that continuing to invest during corrections typically leads to better long-term returns through rupee-cost averaging.\n\nWhat specific aspect would you like to explore further?",
      };

      let responseContent = responses["discuss this further"];
      
      for (const [key, response] of Object.entries(responses)) {
        if (actionMessage.toLowerCase().includes(key.toLowerCase())) {
          responseContent = response;
          break;
        }
      }

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: responseContent,
      };

      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    if (showBriefing) {
      setShowBriefing(false);
    }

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
        "Based on your current portfolio allocation and risk tolerance, I recommend considering a 5% shift from growth stocks to dividend-paying ETFs. This could help stabilize your returns while maintaining growth potential.",
        "Looking at your spending patterns, I notice an opportunity to optimize your tax-advantaged contributions. Maxing out your 80C investments before year-end could save you approximately ₹45,000 in taxes.",
        "Your emergency fund is well-positioned at 6 months of expenses. Given current interest rates, I'd suggest moving a portion to a high-yield FD or liquid fund for better returns.",
        "I've analyzed your retirement scenario in detail. With a 15% increase in your SIP, you could potentially retire 2 years earlier than planned. Would you like me to show you the detailed projections?",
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

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-background">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="flex items-center justify-between px-4 py-4">
          <button
            onClick={onClose}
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
            onClick={onClose}
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-secondary transition-colors"
          >
            <X className="w-5 h-5 text-foreground" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 py-6 pb-32" style={{ height: "calc(100vh - 140px)" }}>
        <div className="max-w-lg mx-auto">
          {showBriefing ? (
            <InitialBriefing onActionClick={handleActionClick} onRemindLater={handleRemindLater} />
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
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>
      </div>

      {/* Input */}
      <div className="fixed bottom-0 left-0 right-0 bg-background/80 backdrop-blur-xl border-t border-border p-4">
        <form onSubmit={handleSubmit} className="max-w-lg mx-auto">
          <div className="flex items-center gap-2">
            <input
              ref={inputRef}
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
