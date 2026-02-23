import React from "react";
import {
  ShieldCheck,
  HeartPulse,
  Users,
  Globe2,
  CheckCircle2,
} from "lucide-react";

const Vaccination = () => {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* soft glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-[clamp(22px,2.6vw,34px)] font-bold  text-foreground">
            Why Vaccination Matters for Pets
          </h2>
          <p className="mt-6 text-muted max-w-3xl mx-auto text-lg leading-relaxed">
            Vaccination protects pets from life-threatening diseases and helps
            create a safer environment for humans. It is one of the most
            important responsibilities of every pet owner.
          </p>
        </div>

        {/* ✅ Grid that matches your request */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* LEFT SIDE (3 cards) */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-6">
            {/* 1 */}
            <PremiumCard
              icon={<ShieldCheck className="h-5 w-5" />}
              title="Protects Pets from Deadly Diseases"
              desc="Vaccines prevent serious illnesses like rabies, distemper, parvovirus, and feline leukemia. Early vaccination keeps your pet healthy and reduces medical costs in the future."
              accent="primary"
              chips={[
                "Prevents severe infections",
                "Reduces emergency vet visits",
                "Supports long-term wellbeing",
              ]}
            />

            {/* 2 */}
            <PremiumCard
              icon={<HeartPulse className="h-5 w-5" />}
              title="Boosts Immunity"
              desc="Vaccines stimulate your pet’s immune system to fight infections effectively, ensuring long-term health and protection."
              accent="accent"
              chips={[
                "Stronger immune response",
                "Better protection over time",
                "Safer for young pets",
              ]}
            />

            {/* ✅ 3 (CTA card goes exactly in the left empty space) */}
            <div className="rounded-3xl border border-border bg-background/70 backdrop-blur-md shadow-[0_18px_55px_-35px_rgba(0,0,0,0.35)] p-6 sm:p-7">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-2xl border border-border bg-surface flex items-center justify-center">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                </div>

                <div className="min-w-0">
                  <p className="text-lg sm:text-xl font-bold text-foreground">
                    Healthy Pets = Healthy Families 💚
                  </p>
                  <p className="mt-2 text-sm sm:text-base text-muted leading-relaxed">
                    Consult your veterinarian and follow a proper vaccination
                    schedule.
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <Tag text="Follow a schedule" />
                    <Tag text="Keep records updated" />
                    <Tag text="Lower future costs" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE (2 BIG cards) */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-6">
            {/* big 1 */}
            <PremiumCard
              big
              icon={<Users className="h-5 w-5" />}
              title="Protects Human Health"
              desc="Some pet diseases like rabies can spread to humans. Vaccinating pets reduces the risk of zoonotic disease transmission, keeping families safe."
              accent="primary"
              chips={[
                "Lower zoonotic risk",
                "Safer for kids & elders",
                "Peace of mind",
              ]}
            />

            {/* big 2 */}
            <PremiumCard
              big
              icon={<Globe2 className="h-5 w-5" />}
              title="Supports Community Safety"
              desc="Vaccinated pets help prevent disease outbreaks in communities. Responsible pet vaccination protects both animals and society."
              accent="gold"
              chips={[
                "Reduces outbreaks",
                "Promotes responsible care",
                "Protects local animals",
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Vaccination;

/* ---------- UI bits (consistent + premium, but not layout-breaking) ---------- */

const PremiumCard = ({
  icon,
  title,
  desc,
  chips = [],
  accent = "primary",
  big = false,
}) => {
  const accentBox =
    accent === "accent"
      ? "bg-accent/10 text-accent"
      : accent === "gold"
        ? "bg-gold/10 text-gold"
        : "bg-primary/10 text-primary";

  return (
    <div
      className={[
        "rounded-3xl border border-border bg-background/70 backdrop-blur-md",
        "shadow-[0_18px_55px_-35px_rgba(0,0,0,0.35)]",
        "p-6 sm:p-7 transition",
        "hover:-translate-y-1 hover:border-accent/40",
        big ? "lg:min-h-[230px]" : "",
      ].join(" ")}
    >
      <div className="flex items-start gap-4">
        <div
          className={[
            "h-12 w-12 rounded-2xl border border-border flex items-center justify-center",
            accentBox,
          ].join(" ")}
        >
          {icon}
        </div>

        <div className="min-w-0">
          <h3 className="text-lg sm:text-xl font-bold text-foreground">
            {title}
          </h3>
          <p className="mt-2 text-sm sm:text-base text-muted leading-relaxed">
            {desc}
          </p>

          {!!chips.length && (
            <div className="mt-4 flex flex-wrap gap-2">
              {chips.map((c) => (
                <Tag key={c} text={c} />
              ))}
            </div>
          )}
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
