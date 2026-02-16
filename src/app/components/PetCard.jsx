"use client";

import Link from "next/link";
import Image from "next/image";
import { MapPin, ShieldCheck, PawPrint } from "lucide-react";

const PetCard = ({ pet }) => {
  const statusStyle =
    pet.status === "Available"
      ? "bg-primary/10 text-white"
      : "bg-gold/15 text-foreground";

  return (
    <article className="group rounded-3xl border border-border bg-background/70 backdrop-blur-md shadow-[0_18px_55px_-35px_rgba(0,0,0,0.35)] overflow-hidden hover:shadow-[0_22px_70px_-40px_rgba(0,0,0,0.45)] transition">
      {/* Image */}
      <div className="relative h-52 w-full">
        <Image
          src={pet.image}
          alt={`${pet.name} photo`}
          fill
          className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />

        {/* Status pill */}
        <div className="absolute left-3 top-3">
          <span
            className={`inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs font-semibold ${statusStyle}`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {pet.status}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-lg font-bold text-foreground truncate">
              {pet.name}
            </h3>
            <p className="text-sm text-muted truncate">{pet.breed}</p>
          </div>

          <span className="inline-flex items-center gap-2 rounded-2xl border border-border bg-surface px-3 py-1 text-xs text-muted shrink-0">
            <PawPrint className="h-4 w-4 text-primary" />
            {pet.type}
          </span>
        </div>

        {/* meta */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <Meta
            icon={<MapPin className="h-4 w-4 text-primary" />}
            label="Location"
            value={pet.location}
          />
          <Meta
            icon={<ShieldCheck className="h-4 w-4 text-primary" />}
            label="Vaccinated"
            value={pet.vaccinated ? "Yes" : "No"}
          />
        </div>

        {/* tags */}
        <div className="mt-4 flex flex-wrap gap-2">
          <Tag text={pet.age} />
          <Tag text={pet.gender} />
          <Tag text={pet.status === "Available" ? "Ready" : "In review"} />
        </div>

        {/* CTA */}
        <div className="mt-5">
          <Link href={`/pets/${pet.id}`} className="block">
            <button className="w-full rounded-xl bg-accent px-4 py-2.5 text-background font-semibold hover:bg-accent-2 transition">
              View Details
            </button>
          </Link>

          <p className="mt-2 text-[11px] text-muted text-center">
            Profiles include health notes & shelter info.
          </p>
        </div>
      </div>
    </article>
  );
};

const Meta = ({ icon, label, value }) => (
  <div className="rounded-2xl border border-border bg-surface px-3 py-3">
    <div className="flex items-center gap-2">
      <span className="shrink-0">{icon}</span>
      <p className="text-xs text-muted">{label}</p>
    </div>
    <p className="mt-1 text-sm font-semibold text-foreground truncate">
      {value}
    </p>
  </div>
);

const Tag = ({ text }) => (
  <span className="inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted">
    <span className="mr-2 h-1.5 w-1.5 rounded-full bg-accent" />
    {text}
  </span>
);

export default PetCard;
