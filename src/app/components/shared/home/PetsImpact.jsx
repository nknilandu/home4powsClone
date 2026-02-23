import React from 'react';

const PetsImpact = () => {
    return (
        <div>
            <section className="relative py-28">
  <div className="max-w-7xl mx-auto px-6">

    {/* Header */}
    <div className="text-center mb-20">
      <h2 className="text-4xl md:text-5xl font-bold text-foreground">
        How Pets Impact Our Lives & Society
      </h2>
      <p className="mt-6 text-muted max-w-3xl mx-auto text-lg leading-relaxed">
        Pets are more than companions — they bring joy, emotional support, and
        even social change. Discover the profound ways animals touch our
        everyday lives.
      </p>
    </div>

    {/* Cards Grid */}
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">

      {/* Emotional Support */}
      <div className="p-8 hover:-translate-y-2 duration- cursor-pointer rounded-3xl border border-border bg-surface/30 shadow-lg hover:bg-surface-2 transition text-center">
        <div className="text-5xl mb-4">❤️</div>
        <h3 className="text-xl font-semibold text-foreground mb-3">
          Emotional Support
        </h3>
        <p className="text-muted">
          Pets reduce stress, anxiety, and loneliness. Their companionship
          improves mental health and well-being.
        </p>
      </div>

      {/* Health Benefits */}
      <div className="p-8 hover:-translate-y-2 duration-300 cursor-pointer rounded-3xl border border-border bg-surface/30 shadow-lg hover:bg-surface-2 transition text-center">
        <div className="text-5xl mb-4">🏃‍♂️</div>
        <h3 className="text-xl font-semibold text-foreground mb-3">
          Health & Activity
        </h3>
        <p className="text-muted">
          Walking, playing, and caring for pets encourages an active lifestyle
          and supports physical health.
        </p>
      </div>

      {/* Social Impact */}
      <div className="p-8 hover:-translate-y-2 duration-300 cursor-pointer rounded-3xl border border-border bg-surface/30 shadow-lg hover:bg-surface-2 transition text-center">
        <div className="text-5xl mb-4">🤝</div>
        <h3 className="text-xl font-semibold text-foreground mb-3">
          Social Connection
        </h3>
        <p className="text-muted">
          Pets bring people together — through parks, shelters, and community
          events — fostering friendship and social bonds.
        </p>
      </div>

      {/* Responsibility & Awareness */}
      <div className="p-8 hover:-translate-y-2 duration-300 cursor-pointer rounded-3xl border border-border bg-surface/30 shadow-lg hover:bg-surface-2 transition text-center">
        <div className="text-5xl mb-4">🌍</div>
        <h3 className="text-xl font-semibold text-foreground mb-3">
          Responsibility & Awareness
        </h3>
        <p className="text-muted">
          Caring for pets teaches empathy, responsibility, and respect for
          living beings — creating a compassionate society.
        </p>
      </div>

    </div>

    {/* CTA */}
    <div className="mt-20 text-center">
      <a
        href="/about"
        className="inline-block px-8 py-4 rounded-2xl bg-accent text-background font-semibold hover:bg-accent-2 transition shadow-lg"
      >
        Learn More About Pet Impact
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

export default PetsImpact;