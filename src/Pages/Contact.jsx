import React, { use } from "react";
import {
  FaPaw,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebook,
  FaInstagram,
} from "react-icons/fa";
import Swal from "sweetalert2";
import { AuthContext } from "../Context/AuthContext";

const Contact = () => {
  const { user } = use(AuthContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    Swal.fire({
      position: "center",
      icon: "success",
      title:
        "🐾 Thanks for reaching out! Our team will get back to you shortly.",
      showConfirmButton: false,
      timer: 3000,
    });
    e.target.reset();
  };

  return (
    <section className="bg-[#faeee3] py-25 px-6 md:px-12 lg:px-20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[#db5502] flex justify-center items-center gap-3">
            <FaPaw /> Contact Us
          </h2>
          <p className="text-gray-700 text-lg md:text-xl mt-4 max-w-2xl mx-auto">
            We’re here to help you keep your furry friends warm, healthy, and
            happy all winter long.
          </p>
        </div>

        {/* Grid Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left - Contact Details */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-[#db5502] mb-3">
                Get in Touch
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Have questions about winter pet care, services, or appointments?
                Reach out to us anytime — WarmPaws is always ready to help!
              </p>
            </div>

            <div className="space-y-4">
              <ContactInfo
                icon={<FaPhoneAlt />}
                title="Phone"
                value="+880 1234 567 890"
              />

              <ContactInfo
                icon={<FaEnvelope />}
                title="Email"
                value="support@warmpaws.com"
              />

              <ContactInfo
                icon={<FaMapMarkerAlt />}
                title="Location"
                value="Dhaka, Bangladesh"
              />
            </div>

            {/* Social Media */}
            <div>
              <h3 className="text-xl font-semibold text-[#db5502] mb-2">
                Follow Us
              </h3>
              <div className="flex items-center gap-4 text-3xl text-[#db5502]">
                <a href="#" className="hover:text-orange-600 transition">
                  <FaFacebook />
                </a>
                <a href="#" className="hover:text-orange-600 transition">
                  <FaInstagram />
                </a>
              </div>
            </div>
          </div>

          {/* Right - Contact Form */}
          <div className="bg-white shadow-lg rounded-2xl p-8 border border-orange-200">
            <h3 className="text-2xl font-semibold text-[#db5502] mb-6">
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block mb-1 font-medium">Your Name</label>
                <input
                  type="text"
                  className="input input-bordered w-full"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="block mb-1 font-medium">Email</label>
                <input
                  type="email"
                  defaultValue={user?.email}
                  className="input input-bordered w-full"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className="block mb-1 font-medium">Message</label>
                <textarea
                  className="textarea textarea-bordered w-full h-32"
                  placeholder="Type your message..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn w-full bg-[#db5502] text-white text-lg border-0 hover:bg-[#c14d02]"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

/* Reusable Contact Info Card */
function ContactInfo({ icon, title, value }) {
  return (
    <div className="flex items-center gap-4 bg-white shadow-sm p-4 rounded-xl border border-orange-200">
      <div className="text-3xl text-[#db5502]">{icon}</div>
      <div>
        <h4 className="text-lg font-semibold text-[#db5502]">{title}</h4>
        <p className="text-gray-700">{value}</p>
      </div>
    </div>
  );
}

export default Contact;
