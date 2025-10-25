import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { motion } from "framer-motion";
import hero1 from "../../assets/hero1.jpg";
import hero2 from "../../assets/hero2.jpg";
import hero3 from "../../assets/hero3.jpg";
import hero4 from "../../assets/hero4.jpg";
import hero5 from "../../assets/hero5.jpg";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { img } from "framer-motion/client";

export default function HeroSlider() {
  const slides = [hero1, hero2, hero3, hero4, hero5];

  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      slidesPerView={1}
      navigation
      pagination={{ clickable: true }}
      autoplay={{ delay: 3000 }}
      loop
      className="w-full h-screen"
    >
      {slides.map((img, index) => (
        <SwiperSlide key={index}>
          <div className="relative w-full h-full">
            {/* Background image */}
            <img
              src={img}
              alt={`slide-${index}`}
              className="w-full h-full object-cover"
            />

            {/* Text overlay with fade animation */}
            <motion.div
              className="absolute inset-0 flex flex-col items-center justify-center text-center text-white bg-black/40 px-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h1 className="text-[#f6ddc6]  text-5xl md:text-6xl font-bold mb-4">
                Cozy Moments
              </h1>
              <p className="text-[#fcd5b1] text-lg md:text-xl mb-6">
                Keep your pets warm and happy this winter.
              </p>
            </motion.div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
