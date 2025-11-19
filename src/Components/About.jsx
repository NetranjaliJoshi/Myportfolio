import React from "react";

const About = () => {
  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-purple-900 via-black to-gray-900 text-white px-6 py-20 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute w-72 h-72 bg-purple-600 rounded-full blur-3xl opacity-20 -top-10 -left-10 animate-pulse"></div>
      <div className="absolute w-72 h-72 bg-pink-600 rounded-full blur-3xl opacity-20 bottom-10 right-10 animate-pulse"></div>

      <div className="relative z-10 max-w-5xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-purple-400 text-center mb-10">
          About Me
        </h1>

        {/* Intro Section */}
        <p className="text-lg text-gray-300 leading-relaxed mb-10 text-center">
          I am a passionate and dedicated Full Stack Developer with a strong
          foundation in frontend and backend technologies. I enjoy creating
          modern, responsive, and user-friendly web applications. My goal is to
          build meaningful digital experiences that solve real-world problems.
        </p>

        {/* EDUCATION DETAILS INSIDE ABOUT */}
        <div className="space-y-8">
          {/* B.Tech */}
          <div className="bg-white/10 backdrop-blur-md border border-white/10 p-6 rounded-2xl shadow-lg hover:scale-[1.02] transition">
            <h2 className="text-2xl font-semibold text-purple-300">
              Bachelor of Technology in Computer Science
            </h2>
            <p className="text-gray-300 mt-1">DBATU University (2019 – 2022)</p>
            <p className="text-gray-300 mt-1">
              SSVPS’s Bapusaheb Shivajirao Deore College of Engineering
            </p>
            <p className="text-gray-300 font-semibold mt-1">
              Current CGPA: <span className="text-purple-400">9.28</span>
            </p>
          </div>

          {/* Diploma */}
          <div className="bg-white/10 backdrop-blur-md border border-white/10 p-6 rounded-2xl shadow-lg hover:scale-[1.02] transition">
            <h2 className="text-2xl font-semibold text-purple-300">
              Diploma in Computer Science
            </h2>
            <p className="text-gray-300 mt-1">MSBTE University (2016 – 2019)</p>
            <p className="text-gray-300 mt-1">
              SSVPS’s Bapusaheb Shivajirao Deore College of Engineering
            </p>
            <p className="text-gray-300 font-semibold mt-1">
              Percentage: <span className="text-purple-400">78.56%</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
