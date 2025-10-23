import React, { useEffect } from "react";
import { useState } from "react";
import { useLoaderData, useParams } from "react-router";
import DetailsCard from "../DetailsCard/DetailsCard";

const ServiceDetails = () => {
  const { id } = useParams();
  const data = useLoaderData();
  const [serviceDetails, setServiceDetails] = useState([]);

  useEffect(() => {
    const filteredData = data.filter((el) => el.serviceId == id);
    setServiceDetails(filteredData);
  }, [data, id]);

  return (
    <div className="mt-10 bg-[#fdfaf8]">
      <h1 className="text-[#4e312d] text-5xl font-bold text-center">
        Service Details
      </h1>
      <div>
        {serviceDetails.map((service) => (
          <DetailsCard key={service.serviceId} service={service}></DetailsCard>
        ))}
      </div>
    </div>
  );
};

export default ServiceDetails;
