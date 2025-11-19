import React from "react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="w-full bg-black text-white py-4 px-4">
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center space-y-2">
        {/* Name */}
        <h2 className="text-lg font-semibold text-purple-400">
          Netranjali Joshi
        </h2>

        {/* Social Icons */}
        <div className="flex gap-4 text-xl">
          <a href="#" className="hover:text-purple-500 transition">
            <FaGithub />
          </a>
          <a href="#" className="hover:text-purple-500 transition">
            <FaLinkedin />
          </a>
          <a href="#" className="hover:text-purple-500 transition">
            <FaInstagram />
          </a>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gray-700"></div>

        {/* Copyright */}
        <p className="text-gray-500 text-xs">
          © {new Date().getFullYear()} Your Name — All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
