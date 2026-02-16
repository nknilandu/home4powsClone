"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";

// ✅ correct path from src/app/components/shared/home/Banner.jsx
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
    },
    {
      title: "Open Your <Heart>, Save a <Life>, Create Forever <Home>",
      subtitle:
        "Real shelters. Real pets. Real support. Get clear pet profiles, health notes, and adoption guidance so you can choose with confidence.",
      imgLocation: img2,
    },
    {
      title: "Open Your <Heart>, Change a <Life>, Build a  <Bond> Forever",
      subtitle:
        "Every adoption saves two lives—the pet you bring home and the one a shelter can now help. Be the reason a tail keeps wagging.",
      imgLocation: img3,
    },
  ];

  const formatTitle = (text) => {
    const colorClasses = ["text-primary", "text-primary-2", "text-accent"];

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
    <div className="mt-6">
      <Swiper
        className="mySwiper"
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        modules={[Autoplay, Pagination]}
      >
        {banner.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="relative rounded-2xl overflow-hidden h-[300px] sm:h-[400px] md:h-[550px]">
              <Image
                src={item.imgLocation}
                alt={item.title}
                fill
                priority={index === 0}
                className="object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-black/80 sm:from-black/70 to-transparent" />

              <div className="relative h-full flex px-4 sm:px-20">
                <div className="sm:w-3/5 flex flex-col justify-center gap-4 sm:gap-6 text-white">
                  <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold">
                    {formatTitle(item.title)}
                  </h3>

                  <p className="text-xs sm:text-sm md:text-base lg:text-lg leading-snug max-w-[90%]">
                    {item.subtitle}
                  </p>

                  <Link href="/dashboard">
                    <button className="bg-primary px-5 py-2 rounded-full text-black font-semibold">
                      Adopt A Pet
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Banner;
