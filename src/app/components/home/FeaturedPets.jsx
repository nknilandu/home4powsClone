"use client";

import React from "react";
import Link from "next/link";

import { PETS } from "@/app/data/pets";
import PetCard from "../PetCard";
import { FaArrowRightArrowLeft } from "react-icons/fa6";
import { CircleChevronRight } from "lucide-react";

const FeaturedPets = () => {
  const featured = PETS.slice(0, 6);

  return (
    <section className="relative overflow-hidden">
     
      <div className="relative mt-10 mb-5">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-widest text-primary">
              FEATURED PETS
            </p>
            <h2 className="mt-2 text-[clamp(22px,2.6vw,34px)] font-bold text-foreground">
              Meet our newest verified friends
            </h2>
            <p className="mt-2 text-sm sm:text-base text-muted max-w-2xl">
              Browse a few featured pets from trusted shelters.
            </p>
          </div>

          <div className="mt-8 flex justify-end">
          <Link href="/view-all-pets">
            <button className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-foreground font-semibold hover:bg-surface-2 transition">
              View More <CircleChevronRight className="h-5 w-5 text-accent" />
            </button>
          </Link>
        </div>




        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {featured.map((pet) => (
            <PetCard key={pet.id} pet={pet} />
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default FeaturedPets;
