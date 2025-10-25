import React from "react";
import twodogsImg from "../../assets/twodogs.webp";
import dogsinsnow from "../../assets/dogsinsnow.jpeg";
import dogcatImg from "../../assets/dogcat.avif";
import "animate.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const WinterCareTips = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-in-out",
    });
  }, []);

  return (
    <div className="w-11/12 md:w-10/12 mx-auto pb-20 mt-20">
      <h1 className="text-[#4e312d] text-3xl md:text-4xl lg:text-5xl font-semibold text-center">
        Winter Care Tips for Pets
      </h1>

      <p className="text-[#aa9997] font-medium text-center mt-4 text-sm md:text-base lg:text-lg w-full md:w-[80%] mx-auto">
        Keep your furry friends warm, safe, and healthy this winter with our
        essential pet care tips. From cozy clothing and proper nutrition to
        protecting their paws and skin from the cold, discover simple ways to
        ensure your pets stay comfortable and happy throughout the chilly
        season.
      </p>

      {/* Grid layout */}
      <div className="grid grid-cols-1 lg:grid-cols-7 gap-10 mt-14">
        {/* Left section (text content) */}
        <div
          data-aos="fade-right"
          className="grid grid-cols-1 lg:col-span-4 space-y-8"
        >
          <div>
            <h2 className="text-[#d72f05e3] text-lg md:text-xl font-bold">
              1. Keep Them Warm Indoors
            </h2>
            <p className="text-[#d49071] font-medium ml-2 md:ml-5 mt-2 text-sm md:text-base">
              Pets feel the cold just like humans. Ensure your furry friend has
              a cozy, draft-free spot to sleep — preferably away from cold tiles
              or uncarpeted floors. A soft blanket or pet bed helps them stay
              comfortable.
            </p>
          </div>

          <div>
            <h2 className="text-[#d72f05e3] text-lg md:text-xl font-bold">
              2. Limit Outdoor Time
            </h2>
            <p className="text-[#d49071] font-medium ml-2 md:ml-5 mt-2 text-sm md:text-base">
              Reduce the time your pet spends outside during freezing
              temperatures. Short, frequent walks are better than long ones, and
              always dry them off when they come back inside — especially their
              paws and belly.
            </p>
          </div>

          <div>
            <h2 className="text-[#d72f05e3] text-lg md:text-xl font-bold">
              3. Protect Their Paws
            </h2>
            <p className="text-[#d49071] font-medium ml-2 md:ml-5 mt-2 text-sm md:text-base">
              Ice, salt, and chemicals on winter roads can irritate or crack
              your pet’s paw pads. Use pet-safe paw balm or booties, and clean
              their paws after walks to prevent licking off harmful residues.
            </p>
          </div>

          <div>
            <h2 className="text-[#d72f05e3] text-lg md:text-xl font-bold">
              4. Maintain Proper Nutrition
            </h2>
            <p className="text-[#d49071] font-medium ml-2 md:ml-5 mt-2 text-sm md:text-base">
              Pets burn more energy staying warm in cold weather. Make sure they
              get balanced nutrition and enough calories — but don’t overfeed.
              Consult your vet if you’re unsure about portion adjustments.
            </p>
          </div>

          <div>
            <h2 className="text-[#d72f05e3] text-lg md:text-xl font-bold">
              5. Keep Skin and Coat Healthy
            </h2>
            <p className="text-[#d49071] font-medium ml-2 md:ml-5 mt-2 text-sm md:text-base">
              Winter air can dry out your pet’s skin. Brush them regularly to
              distribute natural oils, and avoid over-bathing since it can
              remove protective oils. Use a moisturizing shampoo made for pets
              if needed.
            </p>
          </div>

          <div>
            <h2 className="text-[#d72f05e3] text-lg md:text-xl font-bold">
              6. Avoid Hypothermia and Frostbite
            </h2>
            <p className="text-[#d49071] font-medium ml-2 md:ml-5 mt-2 text-sm md:text-base">
              Never leave pets outside for extended periods. Watch for signs
              like shivering, weakness, or pale skin. Small, short-haired, and
              elderly pets are more vulnerable — they may need sweaters or coats
              for warmth.
            </p>
          </div>
        </div>

        {/* Right section (images) */}
        <div
          data-aos="fade-left"
          className="lg:col-span-3 flex flex-col gap-6 items-center relative"
        >
          <img
            className="w-full md:w-11/12 rounded-xl hover:translate-x-3 transition duration-300"
            src={twodogsImg}
            alt=""
          />
          <img
            className="w-full md:w-11/12 rounded-xl relative md:-top-10 md:left-10 z-10 hover:-translate-x-3 transition duration-300"
            src={dogsinsnow}
            alt=""
          />
          <img
            className="w-full md:w-11/12 rounded-xl relative md:-top-20 hover:translate-x-3 transition duration-300"
            src={dogcatImg}
            alt=""
          />
        </div>
      </div>
    </div>
  );
};

export default WinterCareTips;
