import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-10 pb-5">
      <div className="max-w-7xl mx-auto px-5 md:px-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* About Section */}
        <div>
          <h2 className="text-xl font-bold text-white mb-3">MediConnect</h2>
          <p className="text-gray-400">
            MediConnect is a platform to connect patients with the best doctors, manage appointments, and provide healthcare insights efficiently.
          </p>
          <div className="flex space-x-4 mt-4">
            <a href="#" className="hover:text-white"><FaFacebookF /></a>
            <a href="#" className="hover:text-white"><FaTwitter /></a>
            <a href="#" className="hover:text-white"><FaInstagram /></a>
            <a href="#" className="hover:text-white"><FaLinkedinIn /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="hover:text-white">Home</Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-white">Services</Link>
            </li>
            <li>
              <Link to="/doctors" className="hover:text-white">Doctors</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white">Contact</Link>
            </li>
            <li>
              <Link to="/login" className="hover:text-white">Login</Link>
            </li>
            <li>
              <Link to="/signup" className="hover:text-white">Signup</Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Contact Us</h3>
          <p className="text-gray-400">123 Health Street, Wellness City, Country</p>
          <p className="text-gray-400 mt-1">Email: support@mediconnect.com</p>
          <p className="text-gray-400 mt-1">Phone: +123 456 7890</p>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8 pt-5 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} MediConnect. All rights reserved.
      </div>
    </footer>
  );
}
