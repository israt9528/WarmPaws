import React from "react";
import toast, { Toaster } from "react-hot-toast";

const DetailsCard = ({ service }) => {
  const {
    serviceId,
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
    toast.success("Service booked!");
    e.target.reset();
  };

  return (
    <div>
      <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-16 flex items-center justify-center">
        <div className="bg-base-100 shadow-xl rounded-2xl overflow-hidden w-full max-w-6xl grid grid-cols-1 md:grid-cols-2">
          {/* Image Section */}
          <div className="w-full h-80 sm:h-96  md:h-[700px] lg:h-[600px] ">
            <img
              src={image}
              alt={serviceName}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content Section */}
          <div className="p-5 sm:p-8 flex flex-col justify-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#d72f05e3] mb-3">
              {serviceName}
            </h2>

            <p className="text-[#786b69]  mb-5 text-sm sm:text-base leading-relaxed">
              {description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm sm:text-base text-[#937a77] ">
              <p>
                <span className="font-semibold  text-[#3e1f01]">Category:</span>{" "}
                {category}
              </p>
              <p>
                <span className="font-semibold  text-[#3e1f01]">Provider:</span>{" "}
                {providerName}
              </p>
              <p>
                <span className="font-semibold  text-[#3e1f01]">Email:</span>{" "}
                {providerEmail}
              </p>
              <p>
                <span className="font-semibold  text-[#3e1f01]">Price:</span> $
                {price}
              </p>
              <p>
                <span className="font-semibold  text-[#3e1f01]">Rating:</span>{" "}
                ⭐ {rating}
              </p>
              <p>
                <span className="font-semibold text-[#3e1f01]">
                  Slots Available:
                </span>{" "}
                {slotsAvailable}
              </p>
            </div>
            {/* Book Service Form */}
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl mt-5">
              <div className="card-body">
                <h2 className="text-2xl font-medium text-center text-[#3e1f01]">
                  Book Service
                </h2>
                <form onSubmit={handleSubmit}>
                  <fieldset className="fieldset">
                    <label className="label">Name</label>
                    <input
                      type="text"
                      className="input"
                      placeholder="Enter your name"
                    />
                    <label className="label">Email</label>
                    <input
                      type="Email"
                      className="input"
                      placeholder="Enter your email"
                    />

                    <button className="btn mt-4 w-fit bg-[#da945a] text-white">
                      Book Now
                    </button>
                  </fieldset>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Toaster />
    </div>
  );
};

export default DetailsCard;
