import React from "react";
import vet1 from "../../assets/vet1.jpg";
import vet2 from "../../assets/vet2.jpg";
import vet3 from "../../assets/vet3.jpg";
import "animate.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const ExpertVets = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-in-out",
    });
    AOS.refresh();
  }, []);

  return (
    <div className="bg-[#faeee3] lg:w-7xl mx-auto py-16 my-20 rounded-3xl">
      <div className="w-11/12  mx-auto ">
        {/* Title & Description */}
        <h1 className="text-[#4e312d] text-3xl md:text-4xl lg:text-5xl font-semibold text-center">
          Meet Our <span className="text-[#f2701f]">Expert</span> Vets
        </h1>
        <p className="text-[#aa9997] font-medium text-center mt-4 text-sm md:text-base lg:text-lg w-full md:w-[80%] mx-auto">
          Our team of compassionate and highly skilled veterinarians is
          dedicated to keeping your pets healthy, happy, and full of life. With
          years of experience and a deep love for animals, our expert vets
          provide personalized care, advanced treatments, and trusted advice to
          ensure your furry friends get the attention they deserve.
        </p>

        {/* Cards Layout */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div
            data-aos="fade-down"
            className="card shadow hover:shadow-lg shadow-orange-200 p-5 transition duration-300 bg-white"
          >
            <img
              className="w-full h-[250px] md:h-[300px] lg:h-[350px] object-cover rounded"
              src={vet1}
              alt="Dr. Md. Mamunur Rashid"
            />
            <h2 className="text-[#d72f05e3] text-xl md:text-2xl font-semibold mt-3">
              Dr. Md. Mamunur Rashid
            </h2>
            <p className="text-[#786b69] font-medium my-3 text-sm md:text-base">
              Veterinary Surgeon, DVM, MS in Theriogenology Central Veterinary
              Hospital
            </p>
            <p className="text-[#937a77] text-sm md:text-base">
              <span className="font-bold text-[#3e1f01]">Contact:</span>{" "}
              01725-808534
            </p>
            <p className="text-[#937a77] my-1 text-sm md:text-base">
              <span className="font-bold text-[#3e1f01]">Location: </span>
              48, Kazi Alauddin Road, New Pallabi, Dhaka-1000
            </p>
            <p className="text-[#937a77] text-sm md:text-base">
              <span className="font-bold text-[#3e1f01]">Services: </span> Pet
              Animal Treatment, Management, Vaccination
            </p>
          </div>

          {/* Card 2 */}
          <div
            data-aos="fade-up"
            className="card shadow hover:shadow-lg shadow-orange-200 p-5 transition duration-300 bg-white"
          >
            <img
              className="w-full h-[250px] md:h-[300px] lg:h-[350px] object-cover rounded"
              src={vet2}
              alt="Dr. Kaniz Farhana"
            />
            <h2 className="text-[#d72f05e3] text-xl md:text-2xl font-semibold mt-3">
              Dr. Kaniz Farhana
            </h2>
            <p className="text-[#786b69] font-medium my-3 text-sm md:text-base">
              Veterinary Practitioner, (DVM, Msc) Gulshan Pet Clinic
            </p>
            <p className="text-[#937a77] text-sm md:text-base">
              <span className="font-bold text-[#3e1f01]">Contact:</span>{" "}
              01912-013615, 01715-078434
            </p>
            <p className="text-[#937a77] my-1 text-sm md:text-base">
              <span className="font-bold text-[#3e1f01]">Location: </span>
              4-5 DCC Super Market, Gulshan-2, Dhaka-1212
            </p>
            <p className="text-[#937a77] text-sm md:text-base">
              <span className="font-bold text-[#3e1f01]">Services: </span> Pet
              Animal Treatment, Management, Vaccination
            </p>
          </div>

          {/* Card 3 */}
          <div
            data-aos="fade-down"
            className="card shadow hover:shadow-lg shadow-orange-200 p-5 transition duration-300 bg-white"
          >
            <img
              className="w-full h-[250px] md:h-[300px] lg:h-[350px] object-cover rounded"
              src={vet3}
              alt="Dr. Md. Luthfor Rahman"
            />
            <h2 className="text-[#d72f05e3] text-xl md:text-2xl font-semibold mt-3">
              Dr. Md. Luthfor Rahman
            </h2>
            <p className="text-[#786b69] font-medium my-3 text-sm md:text-base">
              Veterinary Surgeon, Central Veterinary Hospital, Dhaka
            </p>
            <p className="text-[#937a77] text-sm md:text-base">
              <span className="font-bold text-[#3e1f01]">Contact:</span>{" "}
              01552457085, 01731492093
            </p>
            <p className="text-[#937a77] my-1 text-sm md:text-base">
              <span className="font-bold text-[#3e1f01]">Location: </span>
              TA 173/2 Lake View Road, Godara Ghat to Hatirjheel Road, Dhaka
              1212
            </p>
            <p className="text-[#937a77] text-sm md:text-base">
              <span className="font-bold text-[#3e1f01]">Services: </span> Pet
              Animal Disease Diagnosis & Treatment, Pet Animal Vaccination.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpertVets;
