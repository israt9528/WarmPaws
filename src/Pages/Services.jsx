import React, { Suspense } from "react";
import { useLoaderData } from "react-router";
import ServiceCard from "../Components/ServiceCard/ServiceCard";

const Services = () => {
  const services = useLoaderData();

  return (
    <div className="bg-[#fdfaf8]">
      <div className="w-10/12 mx-auto py-20 bg-[#fdfaf8]">
        <h1 className="text-[#3e1f01] text-4xl md:text-5xl font-semibold text-center">
          Popular Winter Care Services
        </h1>

        <p className="text-[#aa9997] text-base md:text-lg font-medium text-center mt-5 max-w-3xl mx-auto">
          Welcome to WarmPaws, your trusted partner in pet care! We believe
          every pet deserves love, comfort, and the best care possible. Our
          platform offers everything pet owners need — from expert advice on
          nutrition, grooming, and training to reliable information about pet
          health and wellness.
        </p>

        {/* Responsive grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
          {services.map((service) => (
            <ServiceCard key={service.serviceId} service={service} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
