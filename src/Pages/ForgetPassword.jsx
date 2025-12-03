import React, { use, useEffect, useState } from "react";
import { AuthContext } from "../Context/AuthContext";
import { useLocation } from "react-router";
import toast, { Toaster } from "react-hot-toast";

const ForgetPassword = () => {
  const { user, resetPassword } = use(AuthContext);

  const [email, setEmail] = useState("");

  const location = useLocation();

  const passedEmail = location.state.email ? location.state.email : "";

  useEffect(() => setEmail(passedEmail), [passedEmail]);

  const handleResetPassword = (e) => {
    e.preventDefault();
    resetPassword(email)
      .then(() => {
        // Password reset email sent!
        window.location.href = "https://mail.google.com";
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        toast.error(errorMessage, errorCode);
      });
  };
  return (
    <div className=" py-30">
      <div className="card bg-[#fdfaf8] w-full max-w-sm shrink-0 shadow-2xl mx-auto p-5">
        <h1 className="text-[#4e312d] text-5xl font-bold text-center">
          Reset <span className="text-2xl text-[#aa9997]">your password!</span>
        </h1>

        <div className="card-body">
          <form onSubmit={handleResetPassword}>
            <fieldset className="fieldset">
              <label className="label text-black">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input"
                placeholder="Enter your email"
              />
              <button className="btn mt-4 bg-[#4e312d] text-white">
                Reset Password
              </button>
            </fieldset>
          </form>
        </div>
      </div>
      <Toaster />
    </div>
  );
};

export default ForgetPassword;
