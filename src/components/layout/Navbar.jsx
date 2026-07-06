import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <nav className="bg-white shadow-md px-6 py-4">
      <div className="max-w-6xl mx-auto flex justify-between items-center">

        {/* Logo */}
        <div
          className="text-3xl bg-linear-to-t from-sky-500 to-indigo-500 bg-clip-text text-transparent font-bold cursor-pointer"
          onClick={() => navigate("/")}
        >
          HireHub
        </div>

        {/* Links */}
        <div className="hidden md:flex gap-6 text-slate-600 font-medium">
          <Link to="/" className="hover:text-blue-600 ">
            Home
          </Link>

          <Link to="/jobs" className="hover:text-blue-600 ">
            Jobs
          </Link>

          <Link to="/companies" className="hover:text-blue-600 ">
            Companies
          </Link>
        </div>

        {/* Auth buttons */}
        <div className="flex gap-3">
            <>
              <button
                onClick={() => navigate("/login")}
                className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 cursor-pointer hover:translate-0.5 transition duration-200"
              >
                Login
              </button>

              <button
                onClick={() => navigate("/signup")}
                className="px-3 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 cursor-pointer hover:translate-0.5 transition duration-200"
              >
                Sign Up
              </button>
            </>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
