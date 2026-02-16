"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";

import img1 from "../../../assets/bannerImg/slider_1_img.jpeg";
import img2 from "../../../assets/bannerImg/slider_2_img.jpg";
import img3 from "../../../assets/bannerImg/slider_3_img.png";

const Banner = () => {
  const banner = [
    {
      title: "Find Your Perfect <Companion> and <Bring> Them <Home> Today",
      subtitle:
        "Thousands of pets in shelters are waiting for a home. Start your journey today and give a furry friend the life they deserve.",
      imgLocation: img1,
      badge: "Verified listings • Trusted shelters",
    },
    {
      title: "Open Your <Heart>, Save a <Life>, Create Forever <Home>",
      subtitle:
        "Real shelters. Real pets. Real support. Get clear pet profiles, health notes, and adoption guidance so you can choose with confidence.",
      imgLocation: img2,
      badge: "Clear profiles • Adoption guidance",
    },
    {
      title: "Open Your <Heart>, Change a <Life>, Build a <Bond> Forever",
      subtitle:
        "Every adoption saves two lives—the pet you bring home and the one a shelter can now help. Be the reason a tail keeps wagging.",
      imgLocation: img3,
      badge: "Community-first • Ethical adoption",
    },
  ];

  const formatTitle = (text) => {
    const colorClasses = ["text-primary", "text-accent"];
    let colorIndex = 0;
    const parts = text.split(/(<[^>]+>)/g);

    return parts.map((part, index) => {
      if (part.startsWith("<") && part.endsWith(">")) {
        const cleanText = part.slice(1, -1);
        const colorClass = colorClasses[colorIndex % colorClasses.length];
        colorIndex++;
        return (
          <span key={index} className={colorClass}>
            {cleanText}
          </span>
        );
      }
      return <span key={index}>{part}</span>;
    });
  };

  return (
    <section className="relative overflow-hidden">
      {/* <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
      </div> */}

      {/* eita add korle slider pichone ekta shadow dekha jacche   ei jonne comment kore rakchi div ta dor kar hole uncommet kore dekte paren and ami lg:px-8 delete korchi nail container loss  */}

      <div className="relative max-w-7xl mx-auto sm:px-6  pt-6">
        <div className="rounded-3xl border border-border bg-background/40 backdrop-blur-md shadow-[0_20px_60px_-30px_rgba(0,0,0,0.35)] overflow-hidden">
          <Swiper
            className="mySwiper"
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            modules={[Autoplay, Pagination]}
          >
            {banner.map((item, index) => (
              <SwiperSlide key={index}>
                <div className="relative overflow-hidden min-h-[300px] sm:min-h-[380px] lg:min-h-[460px]">
                  <Image
                    src={item.imgLocation}
                    alt={item.title}
                    fill
                    priority={index === 0}
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1200px"
                  />

                  <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/55 via-transparent to-transparent" />

                  <div className="relative h-full">
                    <div className="sm:px-8  py-8 sm:py-10 lg:py-12 h-full flex items-center">
                      <div className="flex flex-col justify-center gap-3 sm:gap-4 min-w-0 max-w-2xl">
                        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-surface/90 px-3 py-1 text-[11px] sm:text-xs text-foreground/80">
                          <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                          {item.badge}
                        </span>

                        {/* ✅ Smaller title */}
                        <h1 className="font-extrabold leading-tight text-[clamp(22px,3.6vw,44px)] text-primary drop-shadow-[0_10px_25px_rgba(0,0,0,0.12)]">
                          {formatTitle(item.title)}
                        </h1>

                        {/* ✅ Slightly smaller subtitle */}
                        <p className="text-sm sm:text-[15px] lg:text-base text-foreground/80 leading-relaxed">
                          {item.subtitle}
                        </p>

                        <div className="flex flex-col sm:flex-row gap-3 sm:items-center pt-1">
                          <Link href="/list" className="w-full sm:w-auto">
                            <button className="w-full sm:w-auto rounded-xl bg-accent px-5 py-2.5 text-background font-semibold hover:bg-accent-2 transition">
                              Adopt a Pet
                            </button>
                          </Link>

                          <Link href="/about" className="w-full sm:w-auto">
                            <button className="w-full sm:w-auto rounded-xl border border-border bg-background/60 px-5 py-2.5 text-primary font-semibold hover:bg-background/80 transition">
                              Learn More
                            </button>
                          </Link>
                        </div>

                        <div className="mt-1 flex flex-wrap gap-2">
                          <TrustPill text="Verified shelters" />
                          <TrustPill text="Health notes" />
                          <TrustPill text="Transparent requests" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-accent/10 to-transparent" />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <style jsx global>{`
          .mySwiper .swiper-pagination-bullets {
            bottom: 12px !important;
          }
          .mySwiper .swiper-pagination-bullet {
            opacity: 1;
            background: rgba(216, 222, 232, 0.9);
          }
          .mySwiper .swiper-pagination-bullet-active {
            background: rgba(250, 121, 33, 0.95);
          }
        `}</style>
      </div>
    </section>
  );
};

const TrustPill = ({ text }) => (
  <span className="inline-flex items-center rounded-full border border-border bg-surface/90 px-3 py-1 text-xs text-foreground/70">
    <span className="mr-2 h-1.5 w-1.5 rounded-full bg-primary" />
    {text}
  </span>
);

export default Banner;
