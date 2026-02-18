"use client";

import Link from "next/link";
import React from "react";
import {
  HeartHandshake,
  Home,
  Sparkles,
  BadgeDollarSign,
  ArrowRight,
} from "lucide-react";

const WhyAdopPets = () => {
  return (
    <section className="relative overflow-hidden py-14 sm:py-20 lg:py-24">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="mt-3 text-[clamp(24px,3vw,44px)] text-foreground font-bold leading-tight">
            Why Adopt Pets?
          </h2>

          <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed">
            Adoption is more than bringing home a pet — it’s giving a second
            chance at life, creating lifelong memories, and making a meaningful
            difference.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          <FeatureCard
            icon={<HeartHandshake className="h-5 w-5 text-primary" />}
            title="Save a Life"
            desc="Millions of animals wait in shelters for loving homes. By adopting, you provide safety, care, and a second chance at happiness."
          />

          <FeatureCard
            icon={<Home className="h-5 w-5 text-primary" />}
            title="Fight Homelessness"
            desc="Adoption reduces overcrowding in shelters and helps control irresponsible breeding practices."
          />

          <FeatureCard
            icon={<Sparkles className="h-5 w-5 text-primary" />}
            title="Unconditional Love"
            desc="Adopted pets form deep bonds with their families and bring joy, companionship, and emotional support."
          />

          <FeatureCard
            icon={<BadgeDollarSign className="h-5 w-5 text-primary" />}
            title="Lower Cost Than Buying"
            desc="Adoption is often more affordable than purchasing from breeders. Many shelters include vaccinations and health checkups."
          />
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex justify-center">
          <Link
            href="/view-all-pets"
            className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-accent px-6 py-3 text-sm sm:text-base font-semibold text-background shadow-[0_18px_45px_-25px_rgba(0,0,0,0.4)] hover:bg-accent-2 transition"
          >
            Explore Pets for Adoption
            <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
};

/* Card Component */
const FeatureCard = ({ icon, title, desc }) => {
  return (
    <div className="group rounded-3xl border border-border bg-background/70 backdrop-blur-md p-6 shadow-[0_20px_60px_-35px_rgba(0,0,0,0.35)] hover:-translate-y-1 hover:shadow-[0_28px_70px_-35px_rgba(0,0,0,0.45)] transition">
      <div className="h-12 w-12 rounded-2xl border border-border bg-surface flex items-center justify-center group-hover:border-accent/60 group-hover:bg-accent/10 transition">
        {icon}
      </div>

      <h3 className="mt-5 text-lg font-bold text-foreground">{title}</h3>

      <p className="mt-2 text-sm text-muted leading-relaxed">{desc}</p>
    </div>
  );
};

export default WhyAdopPets;
