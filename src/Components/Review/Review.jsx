import React, { useEffect } from "react";
import { FaCheckCircle } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

const reviews = [
  {
    name: "Nolan Baptista",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
    text: "WarmPaws is an amazing service! Booking is smooth and the support team is incredibly helpful.",
  },
  {
    name: "Angel Aminoff",
    img: "https://randomuser.me/api/portraits/women/45.jpg",
    text: "Such a thoughtful platform for pets! Affordable, reliable, and super friendly assistance.",
  },
  {
    name: "Phillip Schleifer",
    img: "https://randomuser.me/api/portraits/men/75.jpg",
    text: "Got instant help and great advice. Truly impressed by their service quality!",
  },
  {
    name: "Zaire Geidt",
    img: "https://randomuser.me/api/portraits/women/65.jpg",
    text: "WarmPaws made winter care easy. Lovely support team and super quick responses!",
  },
  {
    name: "Wilson Septimus",
    img: "https://randomuser.me/api/portraits/men/50.jpg",
    text: "I love how pet-friendly and gentle their service is. My dog loved it!",
  },
  {
    name: "Alfonso Rosser",
    img: "https://randomuser.me/api/portraits/men/11.jpg",
    text: "A must-have platform for pet owners. Everything is easy and stress-free.",
  },
];

const Review = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, easing: "ease-in-out", once: true });
    AOS.refresh();
  }, []);

  return (
    <section className="px-5 md:px-10 rounded-3xl my-20">
      {/* Heading */}
      <div data-aos="fade-up">
        <h2 className="text-[#4e312d] text-3xl md:text-4xl lg:text-5xl font-bold text-center">
          Pet Parents Love <span className="text-[#db5502]">WarmPaws</span>
        </h2>

        <p className="text-[#aa9997] mt-4 text-center text-sm md:text-base lg:text-lg w-full md:w-[80%] mx-auto leading-relaxed">
          Trusted by thousands of pet parents who want comfort, care, and
          protection for their furry friends. Your pet’s happiness is always our
          top priority!
        </p>
      </div>

      {/* Review Cards */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 mt-14">
        {reviews.map((r, i) => (
          <div
            key={i}
            data-aos="zoom-in"
            data-aos-delay={i * 150}
            className="bg-white/80 backdrop-blur-md border border-[#ecd8d6] shadow-md hover:shadow-xl transition-all duration-500 p-6 rounded-2xl"
          >
            {/* Header */}
            <div className="flex items-center gap-4 mb-4">
              <img
                src={r.img}
                alt={r.name}
                className="w-14 h-14 rounded-full object-cover shadow-md"
              />
              <div>
                <h3 className="font-semibold text-[#4e312d] text-lg">
                  {r.name}
                </h3>
                <div className="flex items-center text-sm text-[#6b5f5e]">
                  <FaCheckCircle className="text-green-600 mr-1" />
                  Verified WarmPaws Member
                </div>
              </div>
            </div>

            {/* Review Text */}
            <p className="text-[#7a6563] text-sm md:text-base leading-relaxed italic">
              "{r.text}"
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Review;
