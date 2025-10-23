import React from "react";
import vet1 from "../../assets/vet1.jpg";
import vet2 from "../../assets/vet2.jpg";
import vet3 from "../../assets/vet3.jpg";

const ExpertVets = () => {
  return (
    <div className="w-10/12 mx-auto pb-20">
      <h1 className="text-5xl font-semibold text-center">
        Meet Our Expert Vets
      </h1>
      <p className="font-medium text-center mt-4 w-[80%] mx-auto">
        Our team of compassionate and highly skilled veterinarians is dedicated
        to keeping your pets healthy, happy, and full of life. With years of
        experience and a deep love for animals, our expert vets provide
        personalized care, advanced treatments, and trusted advice to ensure
        your furry friends get the attention they deserve.
      </p>
      <div className="flex gap-10 mt-10">
        <div className="card shadow-2xl p-5 flex-1 hover:scale-95 transition duration-300">
          <img className="w-full h-[350px] rounded" src={vet1} alt="" />
          <h2 className="text-2xl font-semibold mt-3">
            Dr. Md. Mamunur Rashid
          </h2>
          <p className="font-medium my-3">
            Veterinary Surgeon, DVM, MS in Theriogenology Central Veterinary
            Hospital
          </p>
          <p className="">
            <span className="font-bold">Contact:</span> 01725-808534
          </p>
          <p className="my-1">
            <span className="font-bold">Location: </span>
            48,Kazi Alauddin Road, new-pallabi, Dhaka-1000
          </p>
          <p>
            <span className="font-bold">Services: </span> Pet animal
            Treatment,Management, Vaccination
          </p>
        </div>
        <div className="card shadow-2xl p-5 flex-1 hover:scale-95 transition duration-300">
          <img className="w-full h-[350px] rounded" src={vet2} alt="" />
          <h2 className="text-2xl font-semibold mt-3">Dr. Kaniz Farhana</h2>
          <p className="font-medium my-3">
            Veterinary Practitioner, (DVM, Msc) Gulshan Pet Clinic
          </p>
          <p className="">
            <span className="font-bold">Contact:</span> 01912-013615,
            01715-078434
          </p>
          <p className="my-1">
            <span className="font-bold">Location: </span>
            4-5 DCC Super Market, Gulshan-2, Dhaka- 1212
          </p>
          <p>
            <span className="font-bold">Services: </span> Pet animal
            Treatment,Management, Vaccination
          </p>
        </div>
        <div className="card shadow-2xl p-5 flex-1 hover:scale-95 transition duration-300">
          <img className="w-full h-[350px] rounded" src={vet3} alt="" />
          <h2 className="text-2xl font-semibold mt-3">
            {" "}
            Dr. Md. Luthfor Rahman
          </h2>
          <p className="font-medium my-3">
            Veterinary Surgeon, Central Veterinary Hospital, Dhaka
          </p>
          <p className="">
            <span className="font-bold">Contact:</span> 01552457085, 01731492093
          </p>
          <p className="my-1">
            <span className="font-bold">Location: </span>
            TA 173/2 Lake view road, Godara ghat to Hatirjheel Road, Dhaka 1212
          </p>
          <p>
            <span className="font-bold">Services: </span> Pet Animal Disease
            Diagnosis & Treatment, Pet Animal Vaccination, Dog & Cat Vaccine,
            Pet Animal Deworming
          </p>
        </div>
      </div>
    </div>
  );
};

export default ExpertVets;
