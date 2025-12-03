import React from "react";
import toast, { Toaster } from "react-hot-toast";
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router";

const DetailsCard = ({ service }) => {
  const navigate = useNavigate();

  const {
    serviceName,
    providerName,
    providerEmail,
    price,
    rating,
    slotsAvailable,
    description,
    image,
    category,
  } = service;

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Your booking has been submitted!");
    e.target.reset();
  };

  return (
    <div className="py-12 px-4 sm:px-8 lg:px-16">
      {/* Back Button */}
      <button
        onClick={() => navigate("/services")}
        className="mb-6 flex items-center gap-2 text-[#4e312d] font-bold hover:text-[#2a1a18] transition"
      >
        <FaArrowLeft></FaArrowLeft> Go Back
      </button>

      <div className="max-w-6xl mx-auto bg-white shadow-xl rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Image */}
        <div className="w-full h-72 sm:h-96 lg:h-full">
          <img
            src={image}
            alt={serviceName}
            className="w-full h-full object-cover rounded-xl lg:rounded-none"
          />
        </div>

        {/* Content */}
        <div className="p-6 sm:p-10 flex flex-col justify-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-[#d72f05e3] mb-4">
            {serviceName}
          </h1>

          <p className="text-[#7a6968] leading-relaxed text-sm sm:text-base mb-6">
            {description}
          </p>

          {/* Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm sm:text-base mb-8">
            <p>
              <span className="font-semibold text-[#3e1f01]">Category:</span>{" "}
              {category}
            </p>
            <p>
              <span className="font-semibold text-[#3e1f01]">Provider:</span>{" "}
              {providerName}
            </p>
            <p>
              <span className="font-semibold text-[#3e1f01]">Email:</span>{" "}
              {providerEmail}
            </p>
            <p>
              <span className="font-semibold text-[#3e1f01]">Price:</span> $
              {price}
            </p>
            <p>
              <span className="font-semibold text-[#3e1f01]">Rating:</span> ⭐{" "}
              {rating}
            </p>
            <p>
              <span className="font-semibold text-[#3e1f01]">
                Slots Available:
              </span>{" "}
              {slotsAvailable}
            </p>
          </div>

          {/* Booking Form */}
          <div className="bg-base-100 border border-[#e3dbd7] shadow-md rounded-xl p-6 w-full max-w-md">
            <h2 className="text-xl sm:text-2xl font-semibold text-[#3e1f01] text-center mb-4">
              Book This Service
            </h2>

            <form onSubmit={handleSubmit}>
              <label className="block mb-2 font-medium text-[#3e1f01]">
                Your Name
              </label>
              <input
                type="text"
                required
                className="input input-bordered w-full mb-4"
                placeholder="Enter your name"
              />

              <label className="block mb-2 font-medium text-[#3e1f01]">
                Your Email
              </label>
              <input
                type="email"
                required
                className="input input-bordered w-full mb-4"
                placeholder="Enter your email"
              />

              <button className="btn bg-[#4e312d] hover:bg-[#361f1d] text-white w-full mt-2">
                Book Now
              </button>
            </form>
          </div>
        </div>
      </div>

      <Toaster />
    </div>
  );
};

export default DetailsCard;
