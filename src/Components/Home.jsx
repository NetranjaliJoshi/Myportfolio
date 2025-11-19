import React from "react";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import resume from "../assets/resume.pdf";
import myphoto from "../assets/myphoto.jpeg";
const Home = () => {
  return (
    <div className="relative w-full min-h-screen bg-gradient-to-br from-purple-900 via-black to-gray-900 text-white overflow-hidden">
      {/* Floating Glow Circle */}
      <div className="absolute w-72 h-72 bg-purple-600 rounded-full blur-3xl opacity-30 animate-pulse -top-10 -left-10"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-center min-h-screen px-6">
        {/* Left Section */}
        <div className="text-center md:text-left max-w-2xl space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold">
            Hi, I'm <span className="text-purple-400">Netranjali</span>
          </h1>

          <h2 className="text-2xl md:text-4xl font-semibold">
            <TypeAnimation
              sequence={[
                "Frontend Developer",
                1500,
                "React Developer",
                1500,
                "Java Developer ",
                1500,
                "Backend Developer",
                1500,
              ]}
              speed={50}
              repeat={Infinity}
            />
          </h2>

          <p className="text-gray-300 max-w-lg">
            I build beautiful, fast and modern web applications using React.
            Passionate about crafting clean UI with seamless user experience.
          </p>

          {/* Icons */}
          <div className="flex gap-6 justify-center md:justify-start text-3xl">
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

          <a
            href={resume}
            download
            className="inline-block mt-4 px-6 py-3 bg-purple-600 hover:bg-purple-700 transition rounded-full font-semibold"
          >
            Download Resume
          </a>
        </div>

        {/* Right Image */}
        <div className="mt-10 md:mt-0 md:ml-12 relative">
          <img
            src={myphoto}
            alt="profile"
            className="w-60 md:w-80 rounded-full border-4 border-purple-500 shadow-xl animate-floating"
          />
        </div>
      </div>

      {/* Bottom Wave */}
      <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 1440 320">
        <path
          fill="#6b21a8"
          fillOpacity="0.4"
          d="M0,288L48,272C96,256,192,224,288,218.7C384,213,480,235,576,224C672,213,768,171,864,165.3C960,160,1056,192,1152,192C1248,192,1344,160,1392,144L1440,128L1440,320H0Z"
        ></path>
      </svg>

      {/* Floating animation */}
      <style>{`
        @keyframes floating {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
          100% { transform: translateY(0px); }
        }
        .animate-floating {
          animation: floating 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Home;
