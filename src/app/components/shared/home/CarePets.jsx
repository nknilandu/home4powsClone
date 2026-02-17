import React from 'react';

const CarePets = () => {
    return (
        <div>
            <section className="relative py-28">
  <div className="max-w-7xl mx-auto px-6">

    {/* Header */}
    <div className="text-center mb-20">
      <h2 className="text-4xl md:text-5xl font-bold text-foreground">
        How to Care for Pets & Others
      </h2>
      <p className="mt-6 text-muted max-w-3xl mx-auto text-lg leading-relaxed">
        Proper care ensures pets stay healthy, happy, and loved. Learn the
        essential tips to create a safe and nurturing environment for your
        animal companions.
      </p>
    </div>

    {/* Cards Grid */}
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">

      {/* Regular Feeding */}
      <div className="p-8 rounded-3xl border border-border bg-surface/30 shadow-lg hover:bg-surface-2 transition text-center">
        <div className="text-5xl mb-4">🍲</div>
        <h3 className="text-xl font-semibold text-foreground mb-3">
          Regular Feeding
        </h3>
        <p className="text-muted">
          Feed pets a balanced diet according to their age, species, and
          health needs.
        </p>
      </div>

      {/* Clean Environment */}
      <div className="p-8 rounded-3xl border border-border bg-surface/30 shadow-lg hover:bg-surface-2 transition text-center">
        <div className="text-5xl mb-4">🧹</div>
        <h3 className="text-xl font-semibold text-foreground mb-3">
          Clean Environment
        </h3>
        <p className="text-muted">
          Maintain hygiene in living spaces, cages, and aquariums to prevent
          infections.
        </p>
      </div>

      {/* Regular Exercise */}
      <div className="p-8 rounded-3xl border border-border bg-surface/30 shadow-lg hover:bg-surface-2 transition text-center">
        <div className="text-5xl mb-4">🏃‍♀️</div>
        <h3 className="text-xl font-semibold text-foreground mb-3">
          Exercise & Play
        </h3>
        <p className="text-muted">
          Physical activity and play improve mental and physical health for
          pets.
        </p>
      </div>

      {/* Health Checks */}
      <div className="p-8 rounded-3xl border border-border bg-surface/30 shadow-lg hover:bg-surface-2 transition text-center">
        <div className="text-5xl mb-4">🩺</div>
        <h3 className="text-xl font-semibold text-foreground mb-3">
          Regular Health Checks
        </h3>
        <p className="text-muted">
          Schedule regular vet visits, vaccinations, and monitor for
          illnesses.
        </p>
      </div>

    </div>

    {/* CTA */}
    <div className="mt-20 text-center">
      <a
        href="/care-tips"
        className="inline-block px-8 py-4 rounded-2xl bg-accent text-background font-semibold hover:bg-accent-2 transition shadow-lg"
      >
        Learn More Care Tips
      </a>
    </div>

  </div>

  {/* Soft Glow Background */}
  {/* <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
  <div className="absolute bottom-20 right-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl pointer-events-none"></div> */}
</section>

        </div>
    );
};

export default CarePets;