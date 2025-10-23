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
    <div>
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl mx-auto my-30 p-5">
        <h1 className="text-5xl font-bold text-center">
          Login <span className="text-2xl">to your account!</span>
        </h1>

        <div className="card-body">
          <form onSubmit={handleResetPassword}>
            <fieldset className="fieldset">
              <label className="label">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input"
                placeholder="Enter your email"
              />
              <button className="btn btn-neutral mt-4">Reset Password</button>
            </fieldset>
          </form>
        </div>
      </div>
      <Toaster />
    </div>
  );
};

export default ForgetPassword;
