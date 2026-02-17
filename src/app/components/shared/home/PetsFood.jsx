import Link from 'next/link';
import React from 'react';

const PetsFood = () => {
    return (
        <div>
            <section className="relative py-24">
  <div className="max-w-7xl mx-auto px-6">

    {/* Header */}
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl font-bold text-foreground">
        Healthy Food for Happy Pets
      </h2>
      <p className="mt-6 text-muted max-w-2xl mx-auto text-lg leading-relaxed">
        Proper nutrition keeps pets energetic, healthy, and protected from
        diseases. Choose the right food tailored to your pet’s needs.
      </p>
    </div>

    {/* Cards */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

      <div className="p-8 rounded-3xl border border-border bg-surface shadow-lg text-center hover:bg-surface-2/30 cursor-pointer hover:-translate-y-2 duration-300 transition">
        <div className="text-5xl mb-4">🐶</div>
        <h3 className="text-xl font-semibold text-foreground mb-3">
          Dog Nutrition
        </h3>
        <p className="text-muted">
          Balanced proteins, vitamins, and minerals keep dogs strong and active.
        </p>
      </div>

      <div className="p-8 rounded-3xl border border-border bg-surface shadow-lg text-center hover:bg-surface-2/30 cursor-pointer hover:-translate-y-2 duration-300 transition">
        <div className="text-5xl mb-4">🐱</div>
        <h3 className="text-xl font-semibold text-foreground mb-3">
          Cat Nutrition
        </h3>
        <p className="text-muted">
          Specially formulated meals support healthy skin, fur, and digestion.
        </p>
      </div>

      <div className="p-8 rounded-3xl border border-border bg-surface shadow-lg text-center hover:bg-surface-2/30 cursor-pointer hover:-translate-y-2 duration-300 transition">
        <div className="text-5xl mb-4">🦜</div>
        <h3 className="text-xl font-semibold text-foreground mb-3">
          Bird Feed
        </h3>
        <p className="text-muted">
          Seeds, grains, and nutrients ensure vibrant feathers and energy.
        </p>
      </div>

      <div className="p-8 rounded-3xl border border-border bg-surface shadow-lg text-center hover:bg-surface-2/30 cursor-pointer hover:-translate-y-2 duration-300 transition">
        <div className="text-5xl mb-4">🐠</div>
        <h3 className="text-xl font-semibold text-foreground mb-3">
          Fish Food
        </h3>
        <p className="text-muted">
          Floating and sinking foods maintain proper aquatic health.
        </p>
      </div>

    </div>

    {/* CTA */}
    <div className="mt-20 text-center">
      <Link
        href="/pet-food"
        className="inline-block animate-pulse px-8 py-4 rounded-2xl bg-accent text-background font-semibold hover:bg-accent-2 transition shadow-lg"
      >
        Explore Pet Food Guide
      </Link>
    </div>

  </div>

  {/* Glow lagle diye niben comment kore rakchi ami*/}
  {/* <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
  <div className="absolute bottom-20 right-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl pointer-events-none"></div> */}
</section>

        </div>
    );
};

export default PetsFood;