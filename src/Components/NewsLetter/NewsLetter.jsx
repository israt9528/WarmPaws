import { FaEnvelopeOpenText } from "react-icons/fa";
import Swal from "sweetalert2";

const NewsLetter = () => {
  const handleSubscribe = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    if (email) {
      Swal.fire({
        position: "center",
        icon: "success",
        title: "🐾 Thanks for joining WarmPaws! Expect cozy care updates soon.",
        showConfirmButton: false,
        timer: 3000,
      });
    }
    e.target.reset();
  };

  return (
    <div className="w-full bg-linear-to-br from-[#f7f3f2] to-[#f0eae9] py-16 px-5 my-20 rounded-3xl">
      <div className="max-w-5xl mx-auto">
        {/* Card */}
        <div className="rounded-3xl shadow-lg bg-white p-10 md:p-14 flex flex-col md:flex-row items-center gap-10">
          {/* Icon + Text */}
          <div className="flex-1 text-center md:text-left">
            <div className="flex justify-center md:justify-start mb-5">
              <div className="bg-[#4e312d]/10 p-5 rounded-full">
                <FaEnvelopeOpenText className="text-[#4e312d] text-4xl" />
              </div>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-[#4e312d]">
              Subscribe to Our Newsletter
            </h2>

            <p className="text-[#8e7876] mt-3 text-base md:text-lg max-w-md">
              Stay updated with winter pet care tips, new services, and
              exclusive WarmPaws offers. We promise—no spam, only valuable care!
            </p>
          </div>

          {/* Form */}
          <div className="flex-1 w-full">
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row gap-4 w-full"
            >
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                className="input input-bordered w-full rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4e312d]"
                required
              />

              <button className="btn bg-[#4e312d] hover:bg-[#3a2422] text-white rounded-xl px-8">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsLetter;
