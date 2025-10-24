import React from "react";
import { IoStar, IoStarHalf } from "react-icons/io5";
import { Link } from "react-router";

const ServiceCard = ({ service }) => {
  // console.log(service);
  const { image, serviceName, rating, price, serviceId } = service;

  return (
    <div className="card p-5 shadow hover:scale-105 transition duration-200 bg-[#f5d8c2]">
      <img className="w-100% h-[350px] rounded" src={image} alt="" />
      <h1 className="text-xl font-bold my-3 text-[#d72f05e3]">{serviceName}</h1>
      <div className="flex justify-between">
        <span className="font-medium bg-[#ffecdc] text-[#928786] px-3 py-1 rounded-2xl">
          Price: {price}
        </span>
        <span className="font-medium text-lg flex items-center gap-1">
          <IoStar color="orange" size={20} />{" "}
          <IoStar color="orange" size={20} />
          <IoStar color="orange" size={20} />
          <IoStar color="orange" size={20} />
          <IoStarHalf color="orange" size={20} /> {rating}
        </span>
      </div>
      <Link
        to={`/serviceDetails/${serviceId}`}
        className="btn w-fit mt-5 mx-auto text-white bg-[#da945a]"
      >
        View Details
      </Link>
    </div>
  );
};

export default ServiceCard;
