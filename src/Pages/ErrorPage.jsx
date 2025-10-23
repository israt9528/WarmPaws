import React from "react";
import { FaHome } from "react-icons/fa";
import { useNavigate } from "react-router";

const ErrorPage = () => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate("/");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#f9fafb] text-center px-6">
      {/* Error Illustration */}
      <div className="max-w-md w-full">
        <img
          src="https://cdn.dribbble.com/users/285475/screenshots/2083086/dribbble_1.gif"
          alt="404 Error"
          className="w-full rounded-lg shadow-lg"
        />
      </div>

      {/* Error Text */}
      <h1 className="text-6xl font-extrabold text-[#03032a] mt-8">404</h1>
      <h2 className="text-2xl font-semibold text-gray-800 mt-4">
        Oops! Page Not Found 😿
      </h2>
      <p className="text-gray-600 mt-2 max-w-md">
        The page you’re looking for doesn’t exist or has been moved. Let’s get
        you back to safety.
      </p>

      {/* Go Home Button */}
      <button
        onClick={handleGoHome}
        className="mt-8 flex items-center gap-2 bg-[#03032a] hover:bg-[#242470] text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300"
      >
        <FaHome />
        Go to Homepage
      </button>
    </div>
  );
};

export default ErrorPage;
