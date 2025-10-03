import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-5 flex justify-between items-center h-16">
        {/* Logo */}
        <Link to="/" className="text-primaryColor font-bold text-xl">
          MediConnect
        </Link>

        {/* Navigation */}
        <nav className="space-x-4 flex items-center">
          <Link
            to="/"
            className="text-gray-700 hover:text-primaryColor font-medium"
          >
            Home
          </Link>
          <Link
            to="/services"
            className="text-gray-700 hover:text-primaryColor font-medium"
          >
            Services
          </Link>
          <Link
            to="/doctors"
            className="text-gray-700 hover:text-primaryColor font-medium"
          >
            Doctors
          </Link>
          <Link
            to="/contact"
            className="text-gray-700 hover:text-primaryColor font-medium"
          >
            Contact
          </Link>

          {/* Auth Buttons */}
          {!user ? (
            <>
              <Link
                to="/login"
                className="bg-primaryColor text-white px-4 py-1 rounded hover:bg-blue-700 transition"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="bg-yellowColor text-primaryColor px-4 py-1 rounded hover:bg-yellow-500 transition"
              >
                Signup
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600 transition"
            >
              Logout
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
