import React from "react";
import { IoStar, IoStarHalf } from "react-icons/io5";
import { Link } from "react-router";

const ServiceCard = ({ service }) => {
  // console.log(service);
  const { image, serviceName, rating, price, description, serviceId } = service;

  return (
    <div className="card p-5 shadow hover:shadow-2xl shadow-[#4e312d80] hover:scale-105 transition-all duration-500 bg-[#faeee3]">
      <img className="w-100% h-[300px] rounded" src={image} alt="" />
      <h1 className="text-lg font-bold my-3 text-[#d72f05e3]">{serviceName}</h1>
      <div className="flex justify-between">
        <span className="font-medium text-[#4e312d] bg-white px-3 py-1 rounded-2xl">
          Price: ${price}
        </span>
        <span className="font-medium text-base flex items-center gap-1">
          <IoStar color="orange" size={16} />{" "}
          <IoStar color="orange" size={16} />
          <IoStar color="orange" size={16} />
          <IoStar color="orange" size={16} />
          <IoStarHalf color="orange" size={16} /> {rating}
        </span>
      </div>
      <div className="mt-3 text-gray-600 text-sm">
        <p>
          {description.slice(0, 40)}...
          <Link
            to={`/serviceDetails/${serviceId}`}
            className="text-[#4e312d] font-semibold cursor-pointer"
          >
            {" "}
            See More
          </Link>
        </p>
      </div>

      {/* <Link
        to={`/serviceDetails/${serviceId}`}
        className="btn w-fit mt-5 mx-auto text-white bg-[#da945a]"
      >
        View Details
      </Link> */}
    </div>
  );
};

export default ServiceCard;
