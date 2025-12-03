import React from "react";
import { FaPaw, FaSnowflake, FaHeart, FaShieldAlt } from "react-icons/fa";

const AboutUs = () => {
  return (
    <section className="bg-[#faeee3] py-16 px-10 md:px-12 lg:px-20 mt-16 rounded-3xl">
      <div className="lg:w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[#db5502] flex justify-center items-center gap-2">
            <FaPaw className="text-[#db5502]" /> About WarmPaws
          </h2>
          <p className="text-gray-700 mt-4 text-lg md:text-xl max-w-2xl mx-auto">
            Your cozy digital companion for keeping pets healthy, warm, and
            happy during winter.
          </p>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-6">
            <h3 className="text-3xl font-semibold text-[#db5502]">
              Caring for Pets in the Cold Season
            </h3>

            <p className="text-gray-700 leading-relaxed">
              WarmPaws – Pet Care in Winter is designed to support pet owners
              who want to ensure their furry companions stay safe, comfortable,
              and healthy during chilly weather.
            </p>

            <p className="text-gray-700 leading-relaxed">
              From grooming and coat fittings to seasonal health checkups,
              WarmPaws connects you with trusted pet care providers while also
              offering helpful winter-care tips and expert advice.
            </p>

            <p className="text-gray-700 leading-relaxed">
              Our mission is to build a warm digital space where pet owners feel
              confident and informed — creating better winter experiences for
              pets and strengthening the bond between them and their humans.
            </p>

            {/* Features List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
              <FeatureCard
                icon={<FaSnowflake />}
                title="Winter Safety"
                text="Protect pets from cold-related issues with expert guidance."
              />
              <FeatureCard
                icon={<FaHeart />}
                title="Trusted Services"
                text="Find reliable grooming, sitting, and care professionals."
              />
              <FeatureCard
                icon={<FaShieldAlt />}
                title="Health Protection"
                text="Stay informed about winter health needs and precautions."
              />
              <FeatureCard
                icon={<FaPaw />}
                title="Pet Comfort"
                text="Discover accessories and tips for cozy winter days."
              />
            </div>
          </div>

          {/* Right Image Section */}
          <div className="relative">
            <div className="bg-white shadow-lg rounded-3xl p-4 ">
              <img
                src="https://i.ibb.co.com/pjQz63gh/423dc294240b5bdb183bf9c9794a87c9.jpg"
                alt="WarmPaws Pets"
                className="rounded-2xl w-full object-cover"
              />
            </div>

            {/* Decorative snowflake */}
            <FaSnowflake className="text-[#db5502] absolute -top-6 -right-6 text-5xl spin-slow" />
          </div>
        </div>
      </div>
    </section>
  );
};

function FeatureCard({ icon, title, text }) {
  return (
    <div className="p-5 bg-white shadow-md rounded-xl border border-orange-200 hover:shadow-lg transition-all duration-300">
      <div className="text-[#db5502] text-3xl mb-2">{icon}</div>
      <h4 className="text-xl font-semibold text-[#db5502]">{title}</h4>
      <p className="text-gray-700 text-sm mt-1">{text}</p>
    </div>
  );
}

export default AboutUs;
