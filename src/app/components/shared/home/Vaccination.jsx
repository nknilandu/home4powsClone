import React from 'react';

const Vaccination = () => {
    return (
        <div>
            <section className="relative py-28">
  <div className="max-w-7xl mx-auto px-6">

    {/* Header */}
    <div className="text-center mb-20">
      <h2 className="text-4xl md:text-5xl font-bold text-foreground">
        Why Vaccination Matters for Pets
      </h2>
      <p className="mt-6 text-muted max-w-3xl mx-auto text-lg leading-relaxed">
        Vaccination protects pets from life-threatening diseases and helps
        create a safer environment for humans. It is one of the most important
        responsibilities of every pet owner.
      </p>
    </div>

    {/* Content Grid */}
    <div className="grid md:grid-cols-2 gap-16 items-center">

      {/* Left - Benefits for Pets */}
      <div className="space-y-8">

        <div className="p-8 rounded-3xl border border-border bg-surface/30 shadow-lg">
          <h3 className="text-2xl font-semibold text-primary mb-4">
            🐾 Protects Pets from Deadly Diseases
          </h3>
          <p className="text-muted leading-relaxed">
            Vaccines prevent serious illnesses like rabies, distemper,
            parvovirus, and feline leukemia. Early vaccination
            keeps your pet healthy and reduces medical costs in the future.
          </p>
        </div>

        <div className="p-8 rounded-3xl border border-border bg-surface/30 shadow-lg">
          <h3 className="text-2xl font-semibold text-accent mb-4">
            ❤️ Boosts Immunity
          </h3>
          <p className="text-muted leading-relaxed">
            Vaccines stimulate your pet’s immune system to fight infections
            effectively, ensuring long-term health and protection.
          </p>
        </div>

      </div>

      {/* Right - Benefits for Humans */}
      <div className="space-y-8">

        <div className="p-8 rounded-3xl border border-border bg-surface/30 shadow-lg">
          <h3 className="text-2xl font-semibold text-primary-2 mb-4">
            👨‍👩‍👧 Protects Human Health
          </h3>
          <p className="text-muted leading-relaxed">
            Some pet diseases like rabies can spread to humans.
            Vaccinating pets reduces the risk of zoonotic disease transmission,
            keeping families safe.
          </p>
        </div>

        <div className="p-8 rounded-3xl border border-border bg-surface/30 shadow-lg">
          <h3 className="text-2xl font-semibold text-gold mb-4">
            🌍 Supports Community Safety
          </h3>
          <p className="text-muted leading-relaxed">
            Vaccinated pets help prevent disease outbreaks in communities.
            Responsible pet vaccination protects both animals and society.
          </p>
        </div>

      </div>

    </div>

    {/* Bottom Highlight CTA */}
    <div className="mt-20 text-center">
      <div className="inline-block px-10 py-6 rounded-3xl bg-surface/30 border border-border shadow-lg">
        <p className="text-lg text-foreground font-semibold">
          Healthy Pets = Healthy Families 💚
        </p>
        <p className="text-muted mt-2">
          Consult your veterinarian and follow a proper vaccination schedule.
        </p>
      </div>
    </div>

  </div>

  {/* Soft Glow */}
  {/* <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
  <div className="absolute bottom-20 right-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl pointer-events-none"></div> */}
</section>

        </div>
    );
};

export default Vaccination;