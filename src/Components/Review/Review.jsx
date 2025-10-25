import React from "react";
import { FaCheckCircle } from "react-icons/fa";

const reviews = [
  {
    name: "Nolan Baptista",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
    text: "The service is a brilliant idea! It’s affordable and easy to get an appointment. The Mizo I spoke to was very helpful and knowledgeable.",
  },
  {
    name: "Angel Aminoff",
    img: "https://randomuser.me/api/portraits/women/45.jpg",
    text: "The service is a brilliant idea! It’s affordable and easy to get an appointment. The Mizo I spoke to was very helpful and knowledgeable.",
  },
  {
    name: "Phillip Schleifer",
    img: "https://randomuser.me/api/portraits/men/75.jpg",
    text: "The service is a brilliant idea! It’s affordable and easy to get an appointment. The Mizo I spoke to was very helpful and knowledgeable.",
  },
  {
    name: "Zaire Geidt",
    img: "https://randomuser.me/api/portraits/women/65.jpg",
    text: "The service is a brilliant idea! It’s affordable and easy to get an appointment. The Mizo I spoke to was very helpful and knowledgeable.",
  },
  {
    name: "Wilson Septimus",
    img: "https://randomuser.me/api/portraits/men/50.jpg",
    text: "The service is a brilliant idea! It’s affordable and easy to get an appointment. The Mizo I spoke to was very helpful and knowledgeable.",
  },
  {
    name: "Alfonso Rosser",
    img: "https://randomuser.me/api/portraits/men/11.jpg",
    text: "The service is a brilliant idea! It’s affordable and easy to get an appointment. The Mizo I spoke to was very helpful and knowledgeable.",
  },
];

const Review = () => {
  return (
    <section className="py-16 px-4 md:px-8 lg:px-16 text-center ">
      <h2 className="text-[#4e312d] text-3xl md:text-4xl font-bold mb-5 ">
        Pet parents love <span className="text-[#db5502]">WarmPaws</span>
      </h2>
      <p className="text-[#aa9997] font-medium text-center text-sm md:text-base lg:text-lg w-full md:w-[80%] mx-auto">
        Pet parents trust WarmPaws for keeping their furry friends happy,
        healthy, and cozy all year round. From expert grooming and vet care to
        personalized winter protection, our caring team treats every pet like
        family — because your best friend deserves the best care.
      </p>

      {/* Review grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-10">
        {reviews.map((r, i) => (
          <div
            key={i}
            className="card bg-[#d6cecd] border border-[#e0dad9] shadow-sm hover:shadow-lg transition-all duration-300 p-5 text-left rounded-xl"
          >
            <div className="flex items-center gap-3 mb-3">
              <img
                src={r.img}
                alt={r.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h3 className="font-semibold text-gray-800">{r.name}</h3>
                <div className="flex items-center text-sm text-gray-500">
                  <FaCheckCircle className="text-blue-500 mr-1" />
                  Verified WarmPaws member
                </div>
              </div>
            </div>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              “{r.text}”
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Review;
