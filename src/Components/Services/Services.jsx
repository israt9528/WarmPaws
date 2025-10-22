import React from "react";
import { useLoaderData } from "react-router";
import ServiceCard from "../ServiceCard/ServiceCard";

const Services = () => {
  const services = useLoaderData();

  return (
    <div className="w-10/12 mx-auto py-20">
      <h1 className="text-5xl font-semibold text-center">
        Popular Winter Care Services
      </h1>
      <p className="text-lg font-medium text-center mt-5">
        Welcome to WarmPaws, your trusted partner in pet care! We believe every
        pet deserves love, comfort, and the best care possible. Our platform
        offers everything pet owners need — from expert advice on nutrition,
        grooming, and training to reliable information about pet health and
        wellness.
      </p>
      <div className="grid grid-cols-3 gap-10 mt-10">
        {services.map((service) => (
          <ServiceCard service={service}></ServiceCard>
        ))}
      </div>
    </div>
  );
};

export default Services;
