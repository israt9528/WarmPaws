import React, { useEffect, useState } from "react";
import { FaUserCircle, FaMoon, FaSun } from "react-icons/fa";
import { AuthContext } from "../../Context/AuthContext";
import toast, { Toaster } from "react-hot-toast";
import logo from "../../assets/logo.jpg";
import { Link, NavLink } from "react-router";
import { MdLightMode, MdOutlineDarkMode } from "react-icons/md";

const Navbar = () => {
  const { user, userLogout } = React.useContext(AuthContext);

  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const html = document.querySelector("html");
    html.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const handleTheme = (checked) => {
    setTheme(checked ? "dark" : "light");
    setDark(!dark);
  };

  const handleLogout = () => {
    userLogout()
      .then(() => {
        toast.success(`${user.email} logged out successfully!`);
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  const links = (
    <>
      <li>
        <NavLink to="/">Home</NavLink>
      </li>
      <li>
        <NavLink to="/services">Services</NavLink>
      </li>
      <li>
        <NavLink to="/about-us">About Us</NavLink>
      </li>
      <li>
        <NavLink to="/contact">Contact</NavLink>
      </li>

      {user && (
        <>
          <li>
            <NavLink to="/tips">Winter Care Tips</NavLink>
          </li>
          <li>
            <NavLink to="/myProfile">My Profile</NavLink>
          </li>
        </>
      )}
    </>
  );

  return (
    <div className="navbar bg-[#faeee3] shadow-lg fixed top-0 w-full z-50 transition-colors duration-300 lg:px-30">
      <div className="navbar-start">
        <div className="dropdown">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost text-[#4e312d] lg:hidden"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul className="menu menu-sm dropdown-content bg-white text-[#4e312d] rounded-box z-1000 mt-3 w-52 p-4 shadow-lg">
            {links}
          </ul>
        </div>

        <Link
          to="/"
          className="flex items-center font-bold text-2xl max-md:text-lg text-[#f2701f]"
        >
          <img
            className="w-10 h-10 mr-2 rounded-full"
            src={logo}
            alt="WarmPaws"
          />
          WarmPaws
        </Link>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-2 text-[#4e312d] font-medium ">
          {links}
        </ul>
      </div>

      <div className="navbar-end flex items-center gap-3">
        <div className="">
          <button className="relative top-1.5 right-1">
            {dark ? (
              <MdLightMode size={20} className="text-[#f2701f]" />
            ) : (
              <MdOutlineDarkMode size={20} className="text-[#f2701f]" />
            )}
          </button>

          <input
            onChange={(e) => handleTheme(e.target.checked)}
            type="checkbox"
            defaultChecked={localStorage.getItem("theme") === "dark"}
            className="toggle bg-base-100"
          />
        </div>

        {/* User Avatar & Auth */}
        {user ? (
          <>
            <div className="relative group">
              <img
                className="w-10 h-10 rounded-full cursor-pointer ring-2 ring-[#db5502] dark:ring-orange-400"
                src={user.photoURL || "/default-avatar.png"}
                alt={user.displayName}
              />
              <span className="absolute left-1/2 -translate-x-1/2 top-12 px-3 py-1 text-sm text-white bg-gray-800 dark:bg-gray-700 rounded-md opacity-0 group-hover:opacity-100 transition-opacity z-10 whitespace-nowrap">
                {user.displayName || user.email}
              </span>
            </div>

            <button
              onClick={handleLogout}
              className="btn bg-[#db5502] text-white border-none"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <FaUserCircle size={34} className="text-[#db5502]" />
            <Link to="/login" className="btn bg-[#db5502] text-white">
              Login
            </Link>
          </>
        )}
      </div>
      <Toaster position="top-right" />
    </div>
  );
};

export default Navbar;
