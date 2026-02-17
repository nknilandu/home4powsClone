import Link from "next/link";
import React from "react";

const WhyAdopPets = () => {
  return (
    <div>
      <section className="relative py-24 ">
        <div className="max-w-7xl mx-auto px-6">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Why Adopt Pets?
            </h2>
            <p className="mt-6 text-muted max-w-2xl mx-auto text-lg leading-relaxed">
              Adoption is more than bringing home a pet — it’s giving a second
              chance at life, creating lifelong memories, and making a
              meaningful difference.
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {/* Card 1 */}
            <div className="group p-8 rounded-3xl border border-border bg-surface/20 hover:bg-surface-2/30 hover:-translate-y-3 duration-300 transition shadow-lg">
              <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center text-accent text-2xl mb-6 group-hover:scale-110 transition animate-pulse">
                ❤️
              </div>
              <h3 className="text-xl font-semibold text-primary mb-4">
                Save a Life
              </h3>
              <p className="text-muted leading-relaxed">
                Millions of animals wait in shelters for loving homes. By
                adopting, you provide safety, care, and a second chance at
                happiness.
              </p>
            </div>

            {/* Card 2 */}
            <div className="group p-8 rounded-3xl border border-border bg-surface/20 hover:bg-surface-2/30 hover:-translate-y-3 duration-300 transition shadow-lg">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary text-2xl mb-6 group-hover:scale-110 transition animate-pulse">
                🏠
              </div>
              <h3 className="text-xl font-semibold text-primary mb-4">
                Fight Homelessness
              </h3>
              <p className="text-muted leading-relaxed">
                Adoption reduces overcrowding in shelters and helps control
                irresponsible breeding practices.
              </p>
            </div>

            {/* Card 3 */}
            <div className="group p-8 rounded-3xl border border-border bg-surface/20 hover:bg-surface-2/30 hover:-translate-y-3 transition duration-300 shadow-lg">
              <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center text-gold text-2xl mb-6 group-hover:scale-110 transition animate-pulse">
                🤝
              </div>
              <h3 className="text-xl font-semibold text-primary mb-4">
                Unconditional Love
              </h3>
              <p className="text-muted leading-relaxed">
                Adopted pets form deep bonds with their families and bring joy,
                companionship, and emotional support.
              </p>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-20 text-center">
            <Link 
              href="/view-all-pets"
              className="inline-block animate-bounce px-8 py-4 rounded-2xl bg-accent/90 text-background font-semibold hover:bg-accent-2 transition shadow-lg hover:animate-none"
            >
              Explore Pets for Adoption
            </Link>
          </div>
        </div>

        {/* parallax glowing effect lagle diye niben */}

        {/* Soft Background Glow */}
        {/* <div className="absolute top-10 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl pointer-events-none"></div> */}
      </section>
    </div>
  );
};

export default WhyAdopPets;
