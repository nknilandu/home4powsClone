import React from "react";

const Category = () => {
  return (
    <div>
      <section className="relative py-24">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-[clamp(22px,2.6vw,34px)] font-bold text-foreground">
              Explore Pet Categories
            </h2>
            <p className="mt-6 text-muted max-w-2xl mx-auto text-lg">
              Find your perfect companion from our curated categories.
            </p>
          </div>

          {/* Running Wrapper */}
          <div className="relative overflow-hidden">
            <div className="flex gap-8 animate-marquee w-max">
              {[
                { name: "Dogs", emoji: "🐶" },
                { name: "Cats", emoji: "🐱" },
                { name: "Fish", emoji: "🐠" },
                { name: "Birds", emoji: "🦜" },
                { name: "Rabbits", emoji: "🐰" },
                { name: "Hamsters", emoji: "🐹" },

                // duplicate for seamless loop
                { name: "Dogs", emoji: "🐶" },
                { name: "Cats", emoji: "🐱" },
                { name: "Fish", emoji: "🐠" },
                { name: "Birds", emoji: "🦜" },
                { name: "Rabbits", emoji: "🐰" },
                { name: "Hamsters", emoji: "🐹" },
              ].map((pet, index) => (
                <div
                  key={index}
                  className="min-w-58 p-12 rounded-3xl border border-border 
            bg-primary/18 hover:bg-surface-2 transition duration-200 shadow-lg text-center cursor-pointer"
                >
                  <div className="text-5xl mb-4">{pet.emoji}</div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {pet.name}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Soft Glow Background */}
        {/* <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
  <div className="absolute bottom-20 right-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl pointer-events-none"></div> */}
      </section>
    </div>
  );
};

export default Category;
