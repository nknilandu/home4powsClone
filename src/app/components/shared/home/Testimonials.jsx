"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Quote,
  Star,
  ChevronLeft,
  ChevronRight,
  MessageCircleHeart,
} from "lucide-react";

const Testimonials = () => {
  // ✅ More testimonials (still “authentic” avatars via pravatar)
  const testimonials = useMemo(
    () => [
      {
        id: "t1",
        name: "Ayesha Rahman",
        role: "Adopter",
        location: "Dhaka, BD",
        rating: 5,
        message:
          "Home4Paws made the whole process feel safe and clear. We adopted Luna and the shelter communication was excellent.",
        avatar: "https://i.pravatar.cc/300?img=32",
      },
      {
        id: "t2",
        name: "Sabbir Hossain",
        role: "Adopter",
        location: "Chattogram, BD",
        rating: 5,
        message:
          "The pet profile details were very accurate. Loved the transparent request updates inside the dashboard.",
        avatar: "https://i.pravatar.cc/300?img=12",
      },
      {
        id: "t3",
        name: "Nusrat Jahan",
        role: "Shelter Volunteer",
        location: "Sylhet, BD",
        rating: 4,
        message:
          "Managing adoption requests is now organized. Approve/reject and marking adopted feels smooth and professional.",
        avatar: "https://i.pravatar.cc/300?img=47",
      },
      {
        id: "t4",
        name: "Tanvir Ahmed",
        role: "Adopter",
        location: "Rajshahi, BD",
        rating: 5,
        message:
          "Fast browsing and clean UI. The listing page helped us quickly filter and choose the right pet for our family.",
        avatar: "https://i.pravatar.cc/300?img=8",
      },
      {
        id: "t5",
        name: "Mehjabin Sultana",
        role: "Rescuer",
        location: "Khulna, BD",
        rating: 4,
        message:
          "Posting pets and updating details is super easy. This platform helps ethical adoption in the community.",
        avatar: "https://i.pravatar.cc/300?img=20",
      },
      {
        id: "t6",
        name: "Fahim Chowdhury",
        role: "Adopter",
        location: "Barishal, BD",
        rating: 5,
        message:
          "The process was transparent and I felt confident. Great experience from request to final adoption.",
        avatar: "https://i.pravatar.cc/300?img=5",
      },
      {
        id: "t7",
        name: "Sadia Karim",
        role: "Adopter",
        location: "Mymensingh, BD",
        rating: 5,
        message:
          "Loved the premium look and the success stories section. It made the platform feel trustworthy.",
        avatar: "https://i.pravatar.cc/300?img=39",
      },
      {
        id: "t8",
        name: "Rafiul Islam",
        role: "Shelter Manager",
        location: "Dhaka, BD",
        rating: 4,
        message:
          "Request handling is smoother than our previous manual system. It saves time and reduces confusion.",
        avatar: "https://i.pravatar.cc/300?img=15",
      },
      // ✅ Added more
      {
        id: "t9",
        name: "Mahir Khan",
        role: "Adopter",
        location: "Gazipur, BD",
        rating: 5,
        message:
          "Everything felt structured—from browsing to request status. The UI looks premium and loads fast.",
        avatar: "https://i.pravatar.cc/300?img=51",
      },
      {
        id: "t10",
        name: "Jannatul Ferdous",
        role: "Shelter Volunteer",
        location: "Cumilla, BD",
        rating: 4,
        message:
          "The dashboard request list is a life-saver. We can prioritize genuine adopters and respond quickly.",
        avatar: "https://i.pravatar.cc/300?img=44",
      },
      {
        id: "t11",
        name: "Nayeem Hasan",
        role: "Adopter",
        location: "Narayanganj, BD",
        rating: 5,
        message:
          "I trusted the platform because details were transparent and consistent. Adopted Milo—best decision!",
        avatar: "https://i.pravatar.cc/300?img=28",
      },
      {
        id: "t12",
        name: "Farzana Akter",
        role: "Rescuer",
        location: "Rangpur, BD",
        rating: 4,
        message:
          "Posting and updating rescued pets is smooth. The interface feels modern and professional.",
        avatar: "https://i.pravatar.cc/300?img=36",
      },
    ],
    [],
  );

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef(null);

  const perView = usePerView(); // ✅ responsive slides-per-view

  const maxIndex = Math.max(0, testimonials.length - perView);

  const next = () => setActive((i) => (i >= maxIndex ? 0 : i + 1));
  const prev = () => setActive((i) => (i <= 0 ? maxIndex : i - 1));

  // ✅ Auto slider (all screens). Pauses on hover/touch.
  useEffect(() => {
    const clear = () => {
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = null;
    };

    clear();
    timerRef.current = setInterval(() => {
      if (!paused) next();
    }, 3200);

    return clear;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused, maxIndex, perView]);

  // ✅ If screen size changes, keep index valid
  useEffect(() => {
    setActive((i) => Math.min(i, Math.max(0, testimonials.length - perView)));
  }, [perView, testimonials.length]);

  const translateX = `-${active * (100 / perView)}%`;

  return (
    <section className="relative overflow-hidden">
      {/* accents */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -right-24 h-60 w-60 sm:h-80 sm:w-80 rounded-full bg-accent/15 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-60 w-60 sm:h-80 sm:w-80 rounded-full bg-primary/15 blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="rounded-3xl border border-border bg-background/70 backdrop-blur-md shadow-[0_20px_60px_-30px_rgba(0,0,0,0.35)] overflow-hidden">
          {/* header */}
          <div className="border-b border-border px-4 sm:px-6 py-5">
            <p className="text-xs font-semibold tracking-widest text-primary flex items-center gap-2">
              <MessageCircleHeart></MessageCircleHeart> SUCCESS STORIES
            </p>

            <div className="mt-2 flex items-start sm:items-center justify-between gap-4">
              <div className="min-w-0">
                <h2 className="text-[clamp(22px,3vw,34px)] font-bold text-foreground leading-tight">
                  What <span className="text-accent">adopters</span> say about
                  Home4Paws
                </h2>
              </div>

              {/* arrows (always available, better UX) */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={prev}
                  aria-label="Previous testimonials"
                  className="inline-flex items-center justify-center rounded-xl border border-border bg-surface px-3 py-2 text-foreground hover:bg-surface-2 transition"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={next}
                  aria-label="Next testimonials"
                  className="inline-flex items-center justify-center rounded-xl border border-border bg-surface px-3 py-2 text-foreground hover:bg-surface-2 transition"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          {/* slider */}
          <div
            className="relative p-4 sm:p-6 lg:p-8"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onTouchStart={() => setPaused(true)}
            onTouchEnd={() => setPaused(false)}
          >
            {/* edge fades */}
            <div className="pointer-events-none absolute left-0 top-0 h-full w-10 bg-gradient-to-r from-background/95 to-transparent z-10" />
            <div className="pointer-events-none absolute right-0 top-0 h-full w-10 bg-gradient-to-l from-background/95 to-transparent z-10" />

            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(${translateX})` }}
              >
                {testimonials.map((t) => (
                  <div
                    key={t.id}
                    className="shrink-0 px-2"
                    style={{ width: `${100 / perView}%` }}
                  >
                    <TestimonialCard t={t} />
                  </div>
                ))}
              </div>
            </div>

            {/* dots */}
            <div className="mt-4 flex items-center justify-center gap-2">
              {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                <button
                  key={i}
                  aria-label={`Go to slide ${i + 1}`}
                  onClick={() => setActive(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === active ? "w-6 bg-accent" : "w-2 bg-border"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* bottom highlight */}
          <div className="pointer-events-none h-16 sm:h-20 bg-gradient-to-t from-accent/10 to-transparent" />
        </div>
      </div>
    </section>
  );
};

const TestimonialCard = ({ t }) => {
  const rating = clamp(Number(t.rating ?? 5), 1, 5);

  return (
    <article className="h-full rounded-3xl border border-border bg-surface p-5 hover:bg-surface-2 transition">
      <div className="flex items-start gap-3">
        <div className="h-12 w-12 rounded-2xl border border-border bg-background overflow-hidden shrink-0">
          <img
            src={t.avatar}
            alt={`${t.name} avatar`}
            className="h-full w-full object-cover"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="min-w-0">
          <p className="font-semibold text-foreground truncate">{t.name}</p>
          <p className="text-xs text-muted truncate">
            {t.role} {t.location ? `• ${t.location}` : ""}
          </p>

          <div
            className="mt-1 flex items-center gap-1"
            aria-label={`Rating ${rating}/5`}
          >
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < rating ? "text-gold fill-gold" : "text-border"
                }`}
              />
            ))}
          </div>
        </div>

        <Quote className="h-5 w-5 text-primary/60 ml-auto shrink-0" />
      </div>

      <p className="mt-4 text-sm text-foreground/90 leading-relaxed">
        {t.message}
      </p>
    </article>
  );
};

// ✅ Responsive slides per view:
// mobile: 1, sm: 2, lg: 3
function usePerView() {
  const [perView, setPerView] = useState(1);

  useEffect(() => {
    const calc = () => {
      const w = window.innerWidth;
      if (w >= 1024) return 3; // lg
      if (w >= 640) return 2; // sm
      return 1; // mobile
    };

    const update = () => setPerView(calc());
    update();

    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return perView;
}

function clamp(n, min, max) {
  if (Number.isNaN(n)) return min;
  return Math.min(Math.max(n, min), max);
}

export default Testimonials;
