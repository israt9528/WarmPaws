import React from "react";
import { useLoaderData } from "react-router";
import ServiceCard from "../ServiceCard/ServiceCard";
const Services = () => {
  const services = useLoaderData();
  return (
    <div className=" w-full ">
      {" "}
      <div className="lg:w-7xl mx-auto px-8">
        {" "}
        <h1 className="text-4xl md:text-5xl font-semibold text-center text-[#4e312d]">
          {" "}
          Popular Winter <span className="text-[#f2701f]">
            Care
          </span> Services{" "}
        </h1>{" "}
        <p className="text-base md:text-lg font-medium text-center mt-5 max-w-4xl mx-auto text-[#aa9997]">
          {" "}
          Welcome to WarmPaws, your trusted partner in pet care! We believe
          every pet deserves love, comfort, and the best care possible. Our
          platform offers everything pet owners need — from expert advice on
          nutrition, grooming, and training to reliable information about pet
          health and wellness.{" "}
        </p>{" "}
        {/* Responsive grid */}{" "}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
          {" "}
          {services.map((service) => (
            <ServiceCard key={service.serviceId} service={service} />
          ))}{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
};
export default Services;
