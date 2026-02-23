"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Utensils,
  Sparkles,
  Dumbbell,
  Stethoscope,
} from "lucide-react";

const CarePets = () => {
  const items = [
    {
      title: "Regular Feeding",
      desc: "Feed pets a balanced diet according to their age, species, and health needs. Keep fresh water available and maintain consistent meal timing.",
      icon: <Utensils className="h-5 w-5" />,
      image:
        "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1400&q=80",
      tags: ["Balanced meals", "Fresh water", "Portion control"],
    },
    {
      title: "Clean Environment",
      desc: "Maintain hygiene in living spaces, cages, and aquariums to prevent infections. Use pet-safe cleaning products and keep bedding fresh.",
      icon: <Sparkles className="h-5 w-5" />,
      image:
        "https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&w=1400&q=80",
      tags: ["Daily cleaning", "Pet-safe products", "Odor control"],
    },
    {
      title: "Exercise & Play",
      desc: "Physical activity improves mental and physical health. Add walks, toys, and short training games to reduce stress and boredom.",
      icon: <Dumbbell className="h-5 w-5" />,
      image:
        "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=1400&q=80",
      tags: ["Walk routine", "Interactive toys", "Mental health"],
    },
    {
      title: "Regular Health Checks",
      desc: "Schedule regular vet visits, vaccinations, and monitor behavior. Early checkups prevent future complications and lower treatment costs.",
      icon: <Stethoscope className="h-5 w-5" />,
      image:
        "https://images.unsplash.com/photo-1511044568932-338cba0ad803?auto=format&fit=crop&w=1400&q=80",
      tags: ["Vaccination", "Deworming", "Early detection"],
    },
  ];

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Soft glow background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-[clamp(22px,2.6vw,34px)] font-bold  text-foreground">
            How to Care for Pets & Others
          </h2>
          <p className="mt-6 text-muted max-w-3xl mx-auto text-lg leading-relaxed">
            Proper care ensures pets stay healthy, happy, and loved. Follow
            these essential tips to create a safe and nurturing environment.
          </p>
        </div>

        {/* Alternating Cards */}
        <div className="space-y-6">
          {items.map((item, idx) => (
            <CareRowCard key={item.title} item={item} reverse={idx % 2 === 1} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-14 flex justify-center">
          <Link
            href="/care-tips"
            className="inline-flex items-center gap-2 rounded-2xl bg-accent px-7 py-4 text-background font-semibold shadow-[0_18px_55px_-35px_rgba(0,0,0,0.45)] hover:bg-accent-2 transition"
          >
            Learn More Care Tips
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CarePets;

/* ---------------- UI Components ---------------- */

const CareRowCard = ({ item, reverse = false }) => {
  return (
    <div
      className={[
        "rounded-3xl border border-border bg-background/70 backdrop-blur-md",
        "shadow-[0_20px_60px_-35px_rgba(0,0,0,0.35)] overflow-hidden",
        "transition hover:border-accent/40 hover:-translate-y-0.5",
      ].join(" ")}
    >
      <div
        className={[
          "grid grid-cols-1 lg:grid-cols-12 items-stretch",
          reverse ? "lg:[&>.media]:order-2 lg:[&>.content]:order-1" : "",
        ].join(" ")}
      >
        {/* Image */}
        <div className="media relative lg:col-span-5 min-h-[220px] sm:min-h-[260px]">
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 40vw"
            priority={false}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-background/10 to-transparent" />

          {/* corner badge */}
          <div className="absolute left-4 bottom-4 inline-flex items-center gap-2 rounded-2xl border border-border bg-background/70 px-3 py-2 text-xs text-foreground">
            <span className="h-2 w-2 rounded-full bg-gold" />
            Care Tip
          </div>
        </div>

        {/* Content */}
        <div className="content lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-2 rounded-2xl border border-border bg-surface px-3 py-2">
                <span className="text-primary">{item.icon}</span>
                <span className="text-sm font-semibold text-foreground">
                  {item.title}
                </span>
              </div>
              <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed">
                {item.desc}
              </p>
            </div>
          </div>

          {/* Tags */}
          {!!item.tags?.length && (
            <div className="mt-5 flex flex-wrap gap-2">
              {item.tags.map((t) => (
                <Tag key={t} text={t} />
              ))}
            </div>
          )}

          {/* Mini footer strip */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-muted">
              Simple habits that prevent big problems.
            </p>

            <Link
              href="/care-tips"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent transition"
            >
              Read full guide <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

const Tag = ({ text }) => (
  <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted">
    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
    {text}
  </span>
);
