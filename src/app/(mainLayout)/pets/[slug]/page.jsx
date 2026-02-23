// src/app/(mainLayout)/pets/[slug]/pets.jsx
"use client";

import React, { useMemo, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { PETS } from "@/app/data/pets";
import { LuHandHeart } from "react-icons/lu";

import {
  ArrowLeft,
  MapPin,
  ShieldCheck,
  PawPrint,
  Heart,
  Share2,
  Star,
  CheckCircle2,
  CalendarDays,
  User2,
  Info,
} from "lucide-react";

const PetDetailsPage = () => {
  const params = useParams();

  // ✅ dynamic route: /pets/[slug]  -> params.slug
  const id = params?.slug;

  // ✅ pick only that pet from pets.js
  const pet = useMemo(() => {
    if (!id) return null;
    return PETS.find((p) => String(p.id) === String(id)) || null;
  }, [id]);

  // ✅ safe gallery list (supports both images[] and image)
  const gallery = useMemo(() => {
    if (!pet) return [];
    if (Array.isArray(pet.images) && pet.images.length) return pet.images;
    if (pet.image) return [pet.image];
    return [];
  }, [pet]);

  const amounts = [10, 25, 50];
  const [active, setActive] = useState("");
  const [selected, setSelected] = useState(null); // number | null

  // ✅ set default active image when gallery changes
  useEffect(() => {
    if (gallery.length) setActive(gallery[0]);
    else setActive("");
  }, [gallery]);

  // ✅ handle invalid id
  if (!pet) {
    return (
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        </div>

        <div className="relative max-w-3xl mx-auto px-4 py-16 text-center">
          <div className="rounded-3xl border border-border bg-background/70 backdrop-blur-md p-8">
            <p className="text-sm font-semibold text-primary tracking-widest">
              NOT FOUND
            </p>
            <h1 className="mt-2 text-2xl font-bold text-foreground">
              Pet details not available
            </h1>
            <p className="mt-2 text-sm text-muted">
              The pet you are looking for may have been removed or the link is
              incorrect.
            </p>

            <div className="mt-6 flex justify-center">
              <Link
                href="/view-all-pets"
                className="rounded-xl bg-accent px-5 py-3 text-background font-semibold hover:bg-accent-2 transition"
              >
                Back to pets
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const statusPill =
    pet.status === "Available"
      ? "bg-primary/10 text-primary"
      : "bg-gold/15 text-foreground";

  // donate card

  const toggleAmount = (amt) => {
    setSelected((prev) => (prev === amt ? null : amt));
  };

  const amountBtnClass = (amt) => {
    const isActive = selected === amt;

    return [
      "py-3 px-4 rounded-xl font-bold transition-all border",
      isActive
        ? "border-accent bg-accent/10 text-accent border-2"
        : "border-border hover:border-accent/50",
    ].join(" ");
  };

  // =========

  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-10">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/view-all-pets"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary transition"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to pets
          </Link>

          <div className="flex items-center gap-2">
            <button className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2 text-sm text-foreground hover:bg-surface-2 transition">
              <Share2 className="h-4 w-4 text-primary" />
              Share
            </button>
            <button className="inline-flex items-center gap-2 rounded-xl bg-accent px-3 py-2 text-sm text-background font-semibold hover:bg-accent-2 transition">
              <Heart className="h-4 w-4" />
              Save
            </button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
          <div className="lg:col-span-8 space-y-5">
            {/* Title */}
            <div className="rounded-3xl border border-border bg-background/70 backdrop-blur-md shadow-[0_20px_60px_-35px_rgba(0,0,0,0.35)] p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-[clamp(22px,2.5vw,34px)] font-bold text-foreground leading-tight">
                      {pet.name}
                    </h1>
                    <span
                      className={`inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs font-semibold ${statusPill}`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                      {pet.status}
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-muted">
                    {pet.type} • {pet.breed} • {pet.age} • {pet.gender}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    <Chip
                      icon={<MapPin className="h-4 w-4 text-primary" />}
                      text={pet.location}
                    />
                    <Chip
                      icon={<PawPrint className="h-4 w-4 text-primary" />}
                      text={pet.type}
                    />
                    <Chip
                      icon={<ShieldCheck className="h-4 w-4 text-primary" />}
                      text={pet.vaccinated ? "Vaccinated" : "Not vaccinated"}
                    />
                  </div>
                </div>

                <div className="rounded-2xl border border-border bg-surface p-3 sm:p-4 w-full sm:w-auto">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-accent" />
                    <p className="text-sm font-semibold text-foreground">
                      {pet.ratings?.average ?? "—"}
                    </p>
                    <p className="text-xs text-muted">
                      ({pet.ratings?.count ?? 0} reviews)
                    </p>
                  </div>
                  <p className="mt-1 text-xs text-muted">
                    Verified adoption experiences
                  </p>
                </div>
              </div>
            </div>

            {/* Gallery */}
            <div className="rounded-3xl border border-border bg-background/70 backdrop-blur-md shadow-[0_20px_60px_-35px_rgba(0,0,0,0.35)] p-4 sm:p-6">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                <div className="md:col-span-9">
                  <div className="relative h-[240px] sm:h-[320px] md:h-[360px] lg:h-[380px] w-full overflow-hidden rounded-2xl border border-border">
                    {active ? (
                      <Image
                        src={active}
                        alt={`${pet.name} image`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 65vw"
                        priority
                      />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center text-sm text-muted">
                        No image available
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-background/55 via-transparent to-transparent" />
                    <div className="absolute left-3 bottom-3 inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1 text-xs text-foreground">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      Verified listing
                    </div>
                  </div>
                </div>

                <div className="md:col-span-3 grid grid-cols-3 md:grid-cols-1 gap-3">
                  {gallery.slice(1).map((img) => (
                    <button
                      key={img}
                      type="button"
                      onClick={() => setActive(img)}
                      className={`relative overflow-hidden rounded-2xl border transition ${
                        active === img
                          ? "border-2 border-accent ring-2 ring-accent/30"
                          : "border border-border hover:border-accent/60"
                      }`}
                    >
                      <div className="relative h-20 sm:h-24 md:h-[110px] w-full">
                        <Image
                          src={img}
                          alt="thumb"
                          fill
                          className="object-cover h-full w-fit scale-105"
                        />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Description */}
            <Card
              title="Description"
              icon={<Info className="h-4 w-4 text-primary" />}
            >
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                {pet.about}
              </p>

              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
                <MiniStat label="Color" value={pet.color ?? "—"} />
                <MiniStat label="Weight" value={pet.weight ?? "—"} />
                <MiniStat
                  label="Neutered"
                  value={pet.neutered ? "Yes" : "No"}
                />
                <MiniStat
                  label="Vaccinated"
                  value={pet.vaccinated ? "Yes" : "No"}
                />
              </div>
            </Card>

            {/* Facilities */}
            <Card
              title="Highlights"
              icon={<ShieldCheck className="h-4 w-4 text-primary" />}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(pet.facilities || []).map((f) => (
                  <div
                    key={f}
                    className="flex items-start gap-2 rounded-2xl border border-border bg-surface px-4 py-3"
                  >
                    <span className="mt-1.5 h-2 w-2 rounded-full bg-accent shrink-0" />
                    <p className="text-sm text-foreground/90 leading-relaxed">
                      {f}
                    </p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Terms */}
            <Card
              title="Terms & Conditions"
              icon={<CalendarDays className="h-4 w-4 text-primary" />}
            >
              <ul className="space-y-2 text-sm text-muted">
                {(pet.rules || []).map((r) => (
                  <li key={r} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gold shrink-0" />
                    <span className="leading-relaxed">{r}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Ratings + Reviews */}
            <div className="rounded-3xl border border-border bg-background/70 backdrop-blur-md shadow-[0_20px_60px_-35px_rgba(0,0,0,0.35)] p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Ratings & Reviews
                  </p>
                  <p className="text-xs text-muted mt-1">
                    Real adopters share verified experiences.
                  </p>
                </div>

                <div className="inline-flex items-center gap-2 rounded-2xl border border-border bg-surface px-4 py-3">
                  <Star className="h-4 w-4 text-accent" />
                  <p className="text-sm font-semibold text-foreground">
                    {pet.ratings?.average ?? "—"}
                  </p>
                  <p className="text-xs text-muted">
                    ({pet.ratings?.count ?? 0})
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-4 rounded-2xl border border-border bg-surface p-4">
                  <p className="text-sm font-semibold text-foreground">
                    Summary
                  </p>
                  <p className="text-xs text-muted mt-1">Rating distribution</p>

                  <div className="mt-4 space-y-2">
                    {[5, 4, 3, 2, 1].map((s) => (
                      <RatingBar
                        key={s}
                        star={s}
                        value={pet.ratings?.breakdown?.[s] || 0}
                        total={pet.ratings?.count || 0}
                      />
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-8 space-y-3">
                  {(pet.reviews || []).map((r) => (
                    <ReviewCard
                      key={(r.name || "") + (r.date || "")}
                      review={r}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24 space-y-4">
              <div className="rounded-3xl border border-border bg-background/70 backdrop-blur-md shadow-[0_20px_60px_-35px_rgba(0,0,0,0.35)] p-4 sm:p-6">
                <p className="text-xs font-semibold tracking-widest text-primary">
                  ADOPTION REQUEST
                </p>
                <p className="mt-2 text-lg font-bold text-foreground">
                  Ready to adopt {pet.name}?
                </p>
                <p className="mt-1 text-sm text-muted">
                  Send a request and track progress from your dashboard.
                </p>

                <div className="mt-4 grid grid-cols-1 gap-3">
                  <Field
                    label="Preferred pickup date"
                    icon={<CalendarDays className="h-4 w-4 text-primary" />}
                  >
                    <input
                      type="date"
                      className="w-full bg-transparent outline-none text-sm text-foreground"
                    />
                  </Field>

                  {/* <Field
                    label="Adopter details"
                    icon={<User2 className="h-4 w-4 text-primary" />}
                  >
                    <input
                      type="text"
                      placeholder="Your name"
                      className="w-full bg-transparent outline-none text-sm text-foreground placeholder:text-muted"
                    />
                  </Field> */}

                  <button className="mt-1 w-full rounded-xl bg-accent px-5 py-3 text-background font-semibold hover:bg-accent-2 transition">
                    Send Adoption Request
                  </button>

                  <button className="w-full rounded-xl border border-border bg-surface px-5 py-3 text-foreground font-semibold hover:bg-surface-2 transition">
                    Contact Shelter
                  </button>

                  <p className="text-[11px] text-muted text-center">
                    You’ll receive updates once the shelter reviews your
                    request.
                  </p>
                </div>
              </div>

              {/* donate */}
              {/* <section class="p-6 dark:bg-card-dark border border-border rounded-3xl">
<div class="flex items-center gap-2 mb-4">
<LuHandHeart size={20} className="text-primary"/>
<h2 class="text-xl font-bold dark:text-white">Support <span>Anc company</span></h2>
</div>
<p class="text-sm text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
                        Donate directly to Rajshahi Safe Paws to help cover food, vaccines, and medical care for Oreo and his friends.
                    </p>
<div class="grid grid-cols-3 gap-2 mb-6">
<button class="py-3 px-4 rounded-xl border-2 border-accent bg-accent/10 text-accent font-bold transition-all">$10</button>
<button class="py-3 px-4 rounded-xl border border-border  hover:border-accent/50 font-bold transition-all">$25</button>
<button class="py-3 px-4 rounded-xl border border-border  hover:border-accent/50 font-bold transition-all">$50</button>
</div>
<button className="mt-1 w-full rounded-xl bg-accent px-5 py-3 text-background font-semibold hover:bg-accent-2 transition">
                    Donate Now
                  </button>
</section>
 */}

              <section className="p-6 dark:bg-card-dark border border-border rounded-3xl">
                <div className="flex items-center gap-2 mb-4">
                  <LuHandHeart size={20} className="text-primary" />
                  <h2 className="text-xl font-bold dark:text-white">
                    Support <span>Anc company</span>
                  </h2>
                </div>

                <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
                  Donate directly to Rajshahi Safe Paws to help cover food,
                  vaccines, and medical care.
                </p>

                <div className="grid grid-cols-3 gap-2 mb-6">
                  {amounts.map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => toggleAmount(amt)}
                      className={amountBtnClass(amt)}
                      aria-pressed={selected === amt}
                    >
                      ${amt}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  disabled={selected === null}
                  className={[
                    "mt-1 w-full rounded-xl px-5 py-3 font-semibold transition",
                    selected === null
                      ? "bg-border text-slate-400 cursor-not-allowed"
                      : "bg-accent text-background hover:bg-accent-2",
                  ].join(" ")}
                  onClick={() => {
                    if (selected === null) return;
                    console.log("Donate:", selected);
                  }}
                >
                  {selected === null
                    ? "Select an amount"
                    : `Donate $${selected}`}
                </button>
              </section>

              <div className="rounded-3xl border border-border bg-background/70 backdrop-blur-md shadow-[0_20px_60px_-35px_rgba(0,0,0,0.35)] p-4 sm:p-6">
                <p className="text-sm font-semibold text-foreground">
                  Hosted by
                </p>

                <div className="mt-3 flex items-start gap-3">
                  <div className="h-11 w-11 rounded-2xl border border-border bg-surface flex items-center justify-center text-primary font-bold">
                    H4
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">
                      {pet.shelter?.name ?? "—"}
                    </p>
                    <p className="text-xs text-muted mt-1">
                      Serving since {pet.shelter?.since ?? "—"}
                    </p>

                    <div className="mt-3 space-y-1 text-sm text-muted">
                      <p className="truncate">{pet.shelter?.email ?? "—"}</p>
                      <p className="truncate">
                        {pet.shelter?.phone ?? pet.shelter?.contact ?? "—"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 rounded-2xl border border-border bg-surface p-4">
                  <p className="text-xs text-muted leading-relaxed">
                    All listings are reviewed by shelter admins. Health and
                    vaccination records are provided where available.
                  </p>
                </div>
              </div>

              <div className="rounded-3xl border border-border bg-background/70 backdrop-blur-md shadow-[0_20px_60px_-35px_rgba(0,0,0,0.35)] p-4 sm:p-6">
                <p className="text-sm font-semibold text-foreground">
                  Location
                </p>
                <p className="text-xs text-muted mt-1">{pet.location}</p>

                <div className="mt-4 overflow-hidden rounded-2xl border border-border">
                  <div className="relative h-40 w-full">
                    <Image
                      src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=1400&q=80"
                      alt="map preview"
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/55 via-transparent to-transparent" />
                    <div className="absolute left-3 bottom-3 inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1 text-xs text-foreground">
                      <MapPin className="h-4 w-4 text-primary" />
                      Nearby shelter pickup
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  <Pill text="10 min to vet" />
                  <Pill text="15 min to park" />
                  <Pill text="Easy pickup" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="h-6" />
      </div>
    </section>
  );
};

/* --- UI bits --- */

const Card = ({ title, icon, children }) => (
  <div className="rounded-3xl border border-border bg-background/70 backdrop-blur-md shadow-[0_20px_60px_-35px_rgba(0,0,0,0.35)] p-4 sm:p-6">
    <div className="flex items-center gap-2">
      {icon}
      <p className="text-sm font-semibold text-foreground">{title}</p>
    </div>
    <div className="mt-4">{children}</div>
  </div>
);

const Chip = ({ icon, text }) => (
  <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted">
    {icon}
    <span className="truncate">{text}</span>
  </span>
);

const MiniStat = ({ label, value }) => (
  <div className="rounded-2xl border border-border bg-surface px-4 py-3">
    <p className="text-xs text-muted">{label}</p>
    <p className="mt-1 text-sm font-semibold text-foreground truncate">
      {value}
    </p>
  </div>
);

const Field = ({ label, icon, children }) => (
  <div className="rounded-2xl border border-border bg-surface px-4 py-3">
    <div className="flex items-center gap-2">
      {icon}
      <p className="text-xs text-muted">{label}</p>
    </div>
    <div className="mt-2 rounded-xl border border-border bg-background px-3 py-2">
      {children}
    </div>
  </div>
);

const Pill = ({ text }) => (
  <span className="inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted">
    <span className="mr-2 h-1.5 w-1.5 rounded-full bg-accent" />
    {text}
  </span>
);

const RatingBar = ({ star, value, total }) => {
  const pct = total ? Math.round((value / total) * 100) : 0;
  return (
    <div className="flex items-center gap-2">
      <div className="w-10 text-xs text-muted">{star}★</div>
      <div className="h-2 flex-1 rounded-full bg-border/70 overflow-hidden">
        <div className="h-full bg-accent" style={{ width: `${pct}%` }} />
      </div>
      <div className="w-10 text-right text-xs text-muted">{value}</div>
    </div>
  );
};

const ReviewCard = ({ review }) => (
  <div className="rounded-2xl border border-border bg-surface p-4">
    <div className="flex items-start justify-between gap-3">
      <div className="flex items-start gap-3 min-w-0">
        <div className="relative h-10 w-10 rounded-2xl overflow-hidden border border-border">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={review.avatar}
            alt={review.name}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="min-w-0">
          <p className="text-sm font-semibold text-foreground truncate">
            {review.name}
          </p>
          <p className="text-xs text-muted">
            {review.role} • {review.date}
          </p>
        </div>
      </div>

      <div className="inline-flex items-center gap-1 text-xs text-foreground">
        <Star className="h-4 w-4 text-accent" />
        <span className="font-semibold">{review.rating}</span>
      </div>
    </div>

    <p className="mt-3 text-sm text-muted leading-relaxed">{review.text}</p>
  </div>
);

export default PetDetailsPage;
