// import React, { Suspense } from "react";
// import { useLoaderData } from "react-router";
// import ServiceCard from "../Components/ServiceCard/ServiceCard";

// const Services = () => {
//   const services = useLoaderData();

//   return (
//     <div className=" mt-5">
//       <div className="w-7xl mx-auto py-20 bg-[#fdfaf8]">
//         <h1 className="text-[#3e1f01] text-4xl md:text-5xl font-semibold text-center">
//           Popular Winter Care Services
//         </h1>

//         <p className="text-[#aa9997] text-base md:text-lg font-medium text-center mt-5 max-w-4xl mx-auto">
//           Welcome to WarmPaws, your trusted partner in pet care! We believe
//           every pet deserves love, comfort, and the best care possible. Our
//           platform offers everything pet owners need — from expert advice on
//           nutrition, grooming, and training to reliable information about pet
//           health and wellness.
//         </p>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-10">
//           {services.map((service) => (
//             <ServiceCard key={service.serviceId} service={service} />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Services;

import React, { useState, useMemo } from "react";
import { useLoaderData } from "react-router";
import ServiceCard from "../Components/ServiceCard/ServiceCard";

const Services = () => {
  const services = useLoaderData();

  // States for filtering & sorting
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sortBy, setSortBy] = useState("default");

  // Generate unique categories from your data
  const categories = ["all", ...new Set(services.map((s) => s.category))];

  // Filtering + Sorting logic
  const filteredServices = useMemo(() => {
    let list = [...services];

    // FILTER by search text
    if (search.trim() !== "") {
      list = list.filter((s) =>
        s.serviceName.toLowerCase().includes(search.toLowerCase())
      );
    }

    // SORT
    if (sortBy === "price-low-high") {
      list.sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-high-low") {
      list.sort((a, b) => b.price - a.price);
    }
    if (sortBy === "name-az") {
      list.sort((a, b) =>
        (a.serviceName || "").localeCompare(b.serviceName || "")
      );
    }

    if (sortBy === "name-za") {
      list.sort((a, b) =>
        (b.serviceName || "").localeCompare(a.serviceName || "")
      );
    }

    return list;
  }, [services, search, sortBy]);

  return (
    <div className="">
      <div className="lg:w-7xl mx-auto py-25 px-8">
        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-semibold text-center text-[#db5502]">
          Popular Winter Care Services
        </h1>

        <p className="text-base md:text-lg font-medium text-center mt-5 max-w-4xl mx-auto text-[#aa9997]">
          Welcome to WarmPaws — your trusted partner in winter pet care!
        </p>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-5 mt-10 justify-between">
          {/* Search */}
          <input
            type="text"
            placeholder="Search services..."
            className="input input-bordered md:w-1/3 border-[#4e312d]"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {/* Sorting */}
          <select
            className="select select-bordered md:w-1/4 border-[#4e312d]"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="default">Sort By</option>
            <option value="price-low-high">Price: Low → High</option>
            <option value="price-high-low">Price: High → Low</option>
            <option value="name-az">Name: A → Z</option>
            <option value="name-za">Name: Z → A</option>
          </select>
        </div>

        {/* Responsive grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
          {filteredServices.map((service) => (
            <ServiceCard key={service.serviceId} service={service} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
