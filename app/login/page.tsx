"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Mail, ArrowRight, Lock, Eye, EyeOff } from "lucide-react";
import { HavenLogo } from "@/components/shared/HavenLogo";

type Mode = "signin" | "magic";

export default function LoginPage() {
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate auth — in production this calls Supabase
    await new Promise((r) => setTimeout(r, 1200));
    if (mode === "magic") {
      setSubmitted(true);
    } else {
      window.location.href = "/dashboard";
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-ivory-100 flex">
      {/* Left panel — decorative */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-navy-800 to-navy-900 flex-col justify-between p-12 overflow-hidden">
        {/* Subtle pattern */}
        <div className="absolute inset-0 opacity-[0.04]">
          <div className="absolute inset-0"
            style={{
              backgroundImage: "radial-gradient(circle at 1px 1px, #FAF8F3 1px, transparent 0)",
              backgroundSize: "32px 32px",
            }}
          />
        </div>

        <HavenLogo variant="light" size="md" />

        <div>
          <blockquote className="text-ivory-100/80 text-2xl font-serif font-medium leading-relaxed mb-6">
            "Haven has fundamentally changed how we manage the complexity of family life at this scale."
          </blockquote>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-ivory-50/10 border border-ivory-50/20 flex items-center justify-center">
              <span className="text-xs font-semibold text-ivory-200">EC</span>
            </div>
            <div>
              <p className="text-sm font-medium text-ivory-100">Private Client</p>
              <p className="text-xs text-ivory-200/50">Family Office, London</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6 text-xs text-ivory-200/40">
          <span>Bank-grade encryption</span>
          <span>•</span>
          <span>GDPR compliant</span>
          <span>•</span>
          <span>No data selling</span>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        {/* Mobile logo */}
        <div className="lg:hidden mb-8">
          <HavenLogo size="md" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-sm"
        >
          {submitted ? (
            <div className="text-center">
              <div className="inline-flex items-center justify-center h-14 w-14 rounded-full bg-emerald-50 border border-emerald-200 mb-6">
                <Mail className="h-6 w-6 text-emerald-600" />
              </div>
              <h1 className="font-serif text-2xl font-medium text-charcoal-800 mb-3">
                Check your inbox
              </h1>
              <p className="text-sm text-charcoal-500 leading-relaxed mb-6">
                We've sent a secure sign-in link to{" "}
                <span className="font-medium text-charcoal-700">{email}</span>.
                The link expires in 10 minutes.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="text-sm text-navy-600 hover:text-navy-800 underline underline-offset-2"
              >
                Use a different email
              </button>
            </div>
          ) : (
            <>
              <div className="mb-8">
                <h1 className="font-serif text-3xl font-medium text-charcoal-800 mb-2">
                  Welcome back
                </h1>
                <p className="text-sm text-charcoal-500">
                  Sign in to your Haven account
                </p>
              </div>

              {/* Mode toggle */}
              <div className="flex rounded-xl border border-stone-200 bg-stone-50 p-1 mb-6">
                <button
                  onClick={() => setMode("signin")}
                  className={`flex-1 rounded-lg py-2 text-sm font-medium transition-all duration-200 ${
                    mode === "signin"
                      ? "bg-white text-charcoal-800 shadow-haven-sm"
                      : "text-charcoal-400 hover:text-charcoal-600"
                  }`}
                >
                  Password
                </button>
                <button
                  onClick={() => setMode("magic")}
                  className={`flex-1 rounded-lg py-2 text-sm font-medium transition-all duration-200 ${
                    mode === "magic"
                      ? "bg-white text-charcoal-800 shadow-haven-sm"
                      : "text-charcoal-400 hover:text-charcoal-600"
                  }`}
                >
                  Magic Link
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="haven-label block mb-2">Email address</label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-charcoal-400" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@familyoffice.com"
                      className="w-full rounded-xl border border-stone-200 bg-white pl-10 pr-4 py-3 text-sm text-charcoal-800 placeholder-charcoal-300 focus:border-navy-400 focus:outline-none focus:ring-2 focus:ring-navy-400/20 transition-all"
                    />
                  </div>
                </div>

                {mode === "signin" && (
                  <div>
                    <label className="haven-label block mb-2">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-charcoal-400" />
                      <input
                        type={showPassword ? "text" : "password"}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full rounded-xl border border-stone-200 bg-white pl-10 pr-10 py-3 text-sm text-charcoal-800 placeholder-charcoal-300 focus:border-navy-400 focus:outline-none focus:ring-2 focus:ring-navy-400/20 transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-charcoal-400 hover:text-charcoal-600"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    <div className="flex justify-end mt-1.5">
                      <button type="button" className="text-xs text-navy-600 hover:text-navy-800">
                        Forgot password?
                      </button>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-navy-700 py-3 text-sm font-medium text-ivory-50 hover:bg-navy-800 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 shadow-haven-sm mt-2 group"
                >
                  {loading ? (
                    <span className="inline-block h-4 w-4 rounded-full border-2 border-ivory-50/30 border-t-ivory-50 animate-spin" />
                  ) : (
                    <>
                      {mode === "magic" ? "Send Magic Link" : "Sign In"}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>
              </form>

              {/* Demo shortcut */}
              <div className="mt-6 pt-6 border-t border-stone-200 text-center">
                <p className="text-xs text-charcoal-400 mb-3">Exploring Haven?</p>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-600 hover:text-navy-800 transition-colors"
                >
                  View interactive demo
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}
