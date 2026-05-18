"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertTriangle,
  Eye,
  Clock,
  Sparkles,
  Send,
  FileText,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
import { CONCIERGE_NOTICES } from "@/data/seed";
import { cn } from "@/lib/utils";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.09 } },
};

type NoticeCategory = "attention" | "noticed" | "upcoming_risk" | "recommendation";

interface ConciergeNotice {
  id: string;
  category: NoticeCategory;
  title: string;
  detail: string;
}

const CATEGORY_CONFIG: Record<NoticeCategory, {
  label: string;
  sectionTitle: string;
  icon: React.ReactNode;
  iconBg: string;
  chipBg: string;
  chipText: string;
  borderAccent: string;
}> = {
  attention: {
    label: "Requires Attention",
    sectionTitle: "Requires Attention",
    icon: <AlertTriangle className="h-4 w-4" />,
    iconBg: "bg-red-50 text-red-600",
    chipBg: "bg-red-50",
    chipText: "text-red-600",
    borderAccent: "border-l-red-400",
  },
  noticed: {
    label: "I noticed…",
    sectionTitle: "I noticed…",
    icon: <Eye className="h-4 w-4" />,
    iconBg: "bg-blue-50 text-blue-600",
    chipBg: "bg-blue-50",
    chipText: "text-blue-600",
    borderAccent: "border-l-blue-400",
  },
  upcoming_risk: {
    label: "Upcoming Risk",
    sectionTitle: "Upcoming Risks",
    icon: <Clock className="h-4 w-4" />,
    iconBg: "bg-amber-50 text-amber-600",
    chipBg: "bg-amber-50",
    chipText: "text-amber-600",
    borderAccent: "border-l-amber-400",
  },
  recommendation: {
    label: "You may want to…",
    sectionTitle: "You may want to…",
    icon: <Sparkles className="h-4 w-4" />,
    iconBg: "bg-navy-50 text-navy-600",
    chipBg: "bg-navy-50",
    chipText: "text-navy-600",
    borderAccent: "border-l-navy-400",
  },
};

const SUGGESTED_QUESTIONS = [
  "Which documents expire this quarter?",
  "Who has access to the Cyprus Villa?",
  "Prepare August Dubai travel brief",
  "Show all uninsured assets",
];

const PLACEHOLDER_CYCLING = [
  "Which documents expire this quarter?",
  "Who has access to the Cyprus Villa?",
  "Prepare August Dubai travel brief",
  "Show all uninsured assets",
];

const SAMPLE_RESPONSE: Record<string, React.ReactNode> = {
  "Which documents expire this quarter?": (
    <div>
      <p className="text-sm text-charcoal-600 mb-4">
        I found <strong className="text-charcoal-800">2 documents</strong> expiring this quarter (June – July 2026):
      </p>
      <div className="space-y-3">
        {[
          {
            title: "Cyprus Villa — Insurance Policy",
            owner: "AXA Cyprus · Ref AXA-CY-2024-7812",
            expiry: "3 Jun 2026",
            days: 16,
            severity: "urgent" as const,
            action: "Robert Finch should contact AXA Cyprus to arrange renewal immediately.",
          },
          {
            title: "Sophia Ashford — Passport",
            owner: "HMPO · Ref PA7654321",
            expiry: "22 Jul 2026",
            days: 65,
            severity: "urgent" as const,
            action: "Must be renewed before the Dubai trip on 2 August. Fast-track available in 1 week.",
          },
        ].map(({ title, owner, expiry, days, action }) => (
          <div
            key={title}
            className="bg-white border border-stone-200 rounded-xl p-4"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-charcoal-800">{title}</p>
                <p className="text-xs text-charcoal-400 mt-0.5">{owner}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-xs font-medium text-red-600">Expires {expiry}</p>
                <p className="text-xs text-charcoal-400">{days} days</p>
              </div>
            </div>
            <p className="text-xs text-charcoal-500 mt-2.5 pt-2.5 border-t border-stone-100">
              {action}
            </p>
          </div>
        ))}
      </div>
    </div>
  ),
};

function NoticeCard({
  notice,
  onAction,
}: {
  notice: ConciergeNotice;
  onAction?: () => void;
}) {
  const config = CATEGORY_CONFIG[notice.category];

  return (
    <motion.div
      variants={fadeUp}
      className={cn(
        "bg-white rounded-xl border border-stone-200 border-l-4 p-5 shadow-haven-sm",
        config.borderAccent
      )}
    >
      <div className="flex items-start gap-4">
        <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0", config.iconBg)}>
          {config.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className={cn(
                "inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full mb-2",
                config.chipBg,
                config.chipText
              )}>
                {config.icon}
                {config.label}
              </span>
              <h3 className="text-sm font-semibold text-charcoal-800 leading-snug">{notice.title}</h3>
            </div>
          </div>
          <p className="text-sm text-charcoal-500 mt-1.5 leading-relaxed">{notice.detail}</p>
          {notice.category === "recommendation" && onAction && (
            <button
              onClick={onAction}
              className="mt-3 flex items-center gap-1.5 text-xs font-medium text-navy-600 hover:text-navy-800 transition-colors"
            >
              Generate Travel Brief
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
          {notice.category === "attention" && (
            <button className="mt-3 flex items-center gap-1.5 text-xs font-medium text-charcoal-500 hover:text-charcoal-700 transition-colors">
              View details
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function NoticeSection({
  category,
  notices,
  onAction,
}: {
  category: NoticeCategory;
  notices: ConciergeNotice[];
  onAction?: () => void;
}) {
  const config = CATEGORY_CONFIG[category];
  if (notices.length === 0) return null;

  return (
    <motion.section variants={fadeUp}>
      <h2 className="haven-label mb-3 flex items-center gap-2">
        <span className={cn("p-1 rounded-md", config.iconBg)}>{config.icon}</span>
        {config.sectionTitle}
      </h2>
      <div className="space-y-3">
        {notices.map(n => (
          <NoticeCard
            key={n.id}
            notice={n}
            onAction={n.category === "recommendation" ? onAction : undefined}
          />
        ))}
      </div>
    </motion.section>
  );
}

export default function ConciergePage() {
  const [input, setInput] = useState("");
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [response, setResponse] = useState<React.ReactNode | null>(null);
  const [activeQuestion, setActiveQuestion] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const notices = CONCIERGE_NOTICES as ConciergeNotice[];

  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex(i => (i + 1) % PLACEHOLDER_CYCLING.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (question: string) => {
    const q = question.trim();
    if (!q) return;
    setActiveQuestion(q);
    const res = SAMPLE_RESPONSE[q];
    setResponse(res ?? (
      <p className="text-sm text-charcoal-500">
        Haven is processing your request. This is a demo — only the document expiry question shows a sample response.
      </p>
    ));
    setInput("");
  };

  const handleSuggestedClick = (q: string) => {
    setInput(q);
    handleSubmit(q);
  };

  const attentionNotices = notices.filter(n => n.category === "attention");
  const noticedNotices = notices.filter(n => n.category === "noticed");
  const upcomingRiskNotices = notices.filter(n => n.category === "upcoming_risk");
  const recommendationNotices = notices.filter(n => n.category === "recommendation");

  return (
    <div className="min-h-screen bg-ivory-100 px-6 py-8 lg:px-10">
      <motion.div
        initial="initial"
        animate="animate"
        variants={stagger}
        className="max-w-3xl mx-auto"
      >
        {/* Page Header */}
        <motion.div variants={fadeUp} className="mb-8">
          <p className="haven-label mb-1">Intelligence</p>
          <h1 className="haven-heading text-3xl">AI Concierge</h1>
          <p className="text-charcoal-400 mt-1 text-sm">
            Proactive intelligence for your private life
          </p>
        </motion.div>

        {/* Notice Sections */}
        <div className="space-y-8 mb-10">
          <NoticeSection
            category="attention"
            notices={attentionNotices}
          />
          <NoticeSection
            category="noticed"
            notices={noticedNotices}
          />
          <NoticeSection
            category="upcoming_risk"
            notices={upcomingRiskNotices}
          />
          <NoticeSection
            category="recommendation"
            notices={recommendationNotices}
            onAction={() => handleSubmit("Prepare August Dubai travel brief")}
          />
        </div>

        {/* Divider */}
        <motion.div variants={fadeUp} className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-stone-200" />
          </div>
          <div className="relative flex justify-center">
            <span className="bg-ivory-100 px-4 text-xs text-charcoal-400 font-medium">Ask Haven</span>
          </div>
        </motion.div>

        {/* Command Input */}
        <motion.div variants={fadeUp} className="space-y-4">
          <div>
            <label className="haven-label block mb-2">
              Ask Haven anything about your private life administration
            </label>
            <div className="relative">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => {
                  if (e.key === "Enter") handleSubmit(input);
                }}
                placeholder={PLACEHOLDER_CYCLING[placeholderIndex]}
                className={cn(
                  "w-full bg-white border border-stone-200 rounded-xl px-5 py-3.5 pr-14 text-sm text-charcoal-800",
                  "placeholder:text-charcoal-300 focus:outline-none focus:ring-2 focus:ring-navy-300 focus:border-navy-400",
                  "shadow-haven-sm transition-all"
                )}
              />
              <button
                onClick={() => handleSubmit(input)}
                disabled={!input.trim()}
                className={cn(
                  "absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-lg transition-colors",
                  input.trim()
                    ? "bg-navy-600 text-white hover:bg-navy-700"
                    : "bg-stone-100 text-charcoal-300 cursor-not-allowed"
                )}
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Suggested Questions */}
          <div>
            <p className="text-xs text-charcoal-400 mb-2">Suggested questions</p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTED_QUESTIONS.map(q => (
                <button
                  key={q}
                  onClick={() => handleSuggestedClick(q)}
                  className={cn(
                    "text-xs px-3.5 py-2 rounded-full border transition-colors font-medium",
                    activeQuestion === q
                      ? "bg-navy-600 text-white border-navy-600"
                      : "bg-white border-stone-200 text-charcoal-600 hover:bg-stone-50 hover:border-stone-300"
                  )}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Response Area */}
          <AnimatePresence>
            {response && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="bg-white border border-stone-200 rounded-xl shadow-haven-sm overflow-hidden"
              >
                <div className="px-5 py-4 border-b border-stone-100 flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-navy-100 flex items-center justify-center">
                    <Sparkles className="h-3.5 w-3.5 text-navy-600" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-charcoal-700">Haven</p>
                    {activeQuestion && (
                      <p className="text-xs text-charcoal-400 mt-0.5">
                        Re: &ldquo;{activeQuestion}&rdquo;
                      </p>
                    )}
                  </div>
                </div>
                <div className="px-5 py-4">
                  {response}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </div>
  );
}
