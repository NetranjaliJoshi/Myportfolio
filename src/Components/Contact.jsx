import React from "react";
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-purple-900 via-black to-gray-900 text-white px-6 py-20 relative overflow-hidden">
      {/* Glowing Background Effects */}
      <div className="absolute w-72 h-72 bg-purple-700 rounded-full blur-3xl opacity-20 -top-10 -left-10 animate-pulse"></div>
      <div className="absolute w-72 h-72 bg-pink-600 rounded-full blur-3xl opacity-20 bottom-10 right-10 animate-pulse"></div>

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold text-purple-400 text-center mb-10">
          Contact Me
        </h1>

        {/* Description */}
        <p className="text-gray-300 text-center max-w-2xl mx-auto mb-12">
          I'm open to opportunities, collaborations, and interesting projects.
          Feel free to reach out—I'll get back to you as soon as possible!
        </p>

        {/* Contact Container */}
        <div className="grid md:grid-cols-2 gap-10">
          {/* Left Side – Contact Info */}
          <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-lg border border-white/10 space-y-6">
            <h2 className="text-2xl font-semibold text-purple-300 mb-4">
              Get in Touch
            </h2>

            <div className="flex items-center gap-4">
              <FaEnvelope className="text-purple-400 text-2xl" />
              <p className="text-gray-300">netrajoshi2000@gmail.com</p>
            </div>

            {/* Social Icons */}
            <div className="mt-6">
              <h3 className="text-xl font-semibold text-purple-300 mb-3">
                Follow Me
              </h3>
              <div className="flex gap-6 text-3xl">
                <a href="#" className="hover:text-purple-400 transition">
                  <FaGithub />
                </a>
                <a href="#" className="hover:text-purple-400 transition">
                  <FaLinkedin />
                </a>
                <a href="#" className="hover:text-purple-400 transition">
                  <FaInstagram />
                </a>
              </div>
            </div>
          </div>

          {/* Right Side – Form */}
          <form className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-lg border border-white/10 space-y-6">
            <div>
              <label className="block text-gray-300 mb-1">Full Name</label>
              <input
                type="text"
                className="w-full p-3 rounded-lg bg-black/30 border border-white/20 text-white focus:border-purple-500 outline-none"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-1">Email</label>
              <input
                type="email"
                className="w-full p-3 rounded-lg bg-black/30 border border-white/20 text-white focus:border-purple-500 outline-none"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-1">Message</label>
              <textarea
                rows="4"
                className="w-full p-3 rounded-lg bg-black/30 border border-white/20 text-white focus:border-purple-500 outline-none"
                placeholder="Write your message..."
              ></textarea>
            </div>

            <button className="w-full py-3 bg-purple-600 hover:bg-purple-700 transition rounded-lg font-semibold">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
