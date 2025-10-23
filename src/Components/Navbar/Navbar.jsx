import React, { use } from "react";
import logo from "../../assets/logo.jpg";
import { Link, NavLink } from "react-router";
import { FaUserCircle } from "react-icons/fa";
import { AuthContext } from "../../Context/AuthContext";
import toast, { Toaster } from "react-hot-toast";

const Navbar = () => {
  const { user, userLogout } = use(AuthContext);

  const handleLogout = () => {
    userLogout()
      .then(() => {
        // console.log("You logged out successfully");
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        toast.error(errorMessage, errorCode);
      });
  };

  const links = (
    <>
      <div className="font-semibold text-base flex gap-8 text-[#aea6a6]">
        <NavLink to="/">
          <li>Home</li>
        </NavLink>
        <NavLink to="/services">
          <li>Services</li>
        </NavLink>
        <NavLink to="/myProfile">
          <li>My Profile</li>
        </NavLink>
      </div>
    </>
  );

  return (
    <div>
      <div className="navbar bg-[#faeee3] shadow-sm lg:px-10">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {links}
            </ul>
          </div>
          <a className="max-md:btn flex font-bold border-0 bg-none p-0 text-xl max-md:text-lg text-[#db5502]">
            <img
              className="w-14 h-14 mr-2 max-md:w-12 max-md:h-12 rounded-full"
              src={logo}
              alt=""
            />
            WarmPaws - <br /> Pet Care in Winter
          </a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{links}</ul>
        </div>
        <div className="navbar-end">
          {/* {user ? (
            <img
              className="w-10 h-10 rounded-full"
              src={user.photoURL}
              alt=""
            />
          ) : (
            <FaUserCircle size={32} />
          )} */}

          {user ? (
            <div className="relative group">
              <img
                className="w-10 h-10 rounded-full cursor-pointer"
                src={user.photoURL}
                alt={user.displayName || "User avatar"}
              />
              {/* Tooltip */}
              <span className="absolute left-1/2 -translate-x-1/2 top-12 px-3 py-1 text-sm text-white bg-gray-800 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap z-10">
                {user.displayName}
              </span>
            </div>
          ) : (
            <FaUserCircle size={32} />
          )}

          {user ? (
            <button
              onClick={handleLogout}
              className="btn text-lg ml-3 bg-[#da945a] text-white"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="btn text-lg ml-3 bg-[#da945a] text-white"
            >
              Login
            </Link>
          )}
        </div>
      </div>
      <Toaster></Toaster>
    </div>
  );
};

export default Navbar;
