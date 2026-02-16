"use client";

import { useState } from "react";
import { Mail, PawPrint, ArrowRight, CheckCircle2 } from "lucide-react";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 3500);
  };

  return (
    <section className="relative overflow-hidden">
      {/* Background accents */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 -right-20 h-44 w-44 sm:h-64 sm:w-64 lg:h-72 lg:w-72 rounded-full bg-accent/15 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-44 w-44 sm:h-64 sm:w-64 lg:h-72 lg:w-72 rounded-full bg-primary/15 blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-14">
        <div className="relative rounded-3xl border border-border bg-background/70 backdrop-blur-md shadow-[0_20px_60px_-30px_rgba(0,0,0,0.35)]">
          {/* Top strip */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-border px-4 sm:px-6 py-4">
            <div className="flex items-center gap-2 text-primary min-w-0">
              <PawPrint className="h-5 w-5 shrink-0" />
              <p className="text-sm font-semibold tracking-wide truncate">
                HOME4PAWS NEWSLETTER
              </p>
            </div>

            <span className="inline-flex w-full sm:w-auto items-center justify-center sm:justify-start gap-2 rounded-full border border-border bg-surface px-3 py-1 text-[11px] sm:text-xs text-muted text-center">
              <span className="h-1.5 w-1.5 rounded-full bg-gold shrink-0" />
              <span className="break-words">
                Weekly • No spam • Unsubscribe anytime
              </span>
            </span>
          </div>

          {/* Main content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 p-4 sm:p-8 lg:p-10">
            {/* Left */}
            <div className="min-w-0">
              <h2 className="font-bold text-foreground leading-tight text-[clamp(20px,3.2vw,32px)]">
                Get adoption updates that feel{" "}
                <span className="text-primary">trusted</span> &{" "}
                <span className="text-accent">warm</span>.
              </h2>

              <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
                New verified pet listings, adoption tips, shelter announcements,
                and success stories — delivered with a clean, organized
                approach.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <FeatureItem text="Verified pet listing alerts" />
                <FeatureItem text="Adoption process updates" />
                <FeatureItem text="Care tips & health guidance" />
                <FeatureItem text="Community rescue stories" />
              </div>
            </div>

            {/* Right (Form card) */}
            <div className="rounded-2xl border border-border bg-surface p-4 sm:p-6 min-w-0">
              <div className="flex items-start gap-3">
                <div className="rounded-xl border border-border bg-background p-3 text-primary shrink-0">
                  <Mail className="h-5 w-5" />
                </div>

                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-semibold text-foreground">
                    Subscribe now
                  </h3>
                  <p className="text-xs sm:text-sm text-muted mt-1 break-words">
                    Join adopters & shelters getting updates from Home4Paws.
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="mt-5 space-y-3">
                <label className="block">
                  <span className="text-sm font-medium text-foreground">
                    Email
                  </span>

                  {/* Responsive input + button */}
                  <div className="mt-2 rounded-2xl border border-border bg-background p-2 focus-within:ring-2 focus-within:ring-accent/35">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full bg-transparent text-foreground placeholder:text-muted outline-none px-2 py-2 min-w-0"
                        required
                      />

                      <button
                        type="submit"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2 text-background font-semibold hover:bg-accent-2 transition"
                      >
                        Subscribe <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </label>

                <p className="text-xs text-muted leading-relaxed">
                  By subscribing you agree to receive emails from Home4Paws. You
                  can unsubscribe anytime.
                </p>

                {/* Success toast */}
                <div
                  className={`flex flex-wrap items-center gap-2 rounded-2xl border border-border bg-background px-3 py-2 text-sm transition ${
                    subscribed ? "opacity-100" : "opacity-0 pointer-events-none"
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                  <span className="text-foreground font-medium break-words">
                    Subscribed! Welcome to Home4Paws.
                  </span>
                </div>
              </form>
            </div>
          </div>

          {/* Bottom soft highlight */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 sm:h-20 lg:h-24 bg-gradient-to-t from-accent/10 to-transparent" />
        </div>
      </div>
    </section>
  );
};

const FeatureItem = ({ text }) => {
  return (
    <div className="flex items-start gap-2 rounded-2xl border border-border bg-surface px-4 py-3 min-w-0">
      <span className="mt-1.5 h-2 w-2 rounded-full bg-accent shrink-0" />
      <p className="text-sm text-foreground/90 leading-relaxed break-words">
        {text}
      </p>
    </div>
  );
};

export default Newsletter;
