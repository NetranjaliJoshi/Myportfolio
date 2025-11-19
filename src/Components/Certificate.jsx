import React from "react";

import { FaDownload } from "react-icons/fa";

const Certificate = () => {
  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-purple-900 via-black to-gray-900 text-white py-20 px-6 relative overflow-hidden">
      {/* Floating Glow Circles */}
      <div className="absolute w-72 h-72 bg-purple-600 rounded-full blur-3xl opacity-20 -top-10 -left-10 animate-pulse"></div>
      <div className="absolute w-72 h-72 bg-pink-600 rounded-full blur-3xl opacity-20 bottom-10 right-10 animate-pulse"></div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-purple-400 mb-12">
          Education
        </h1>

        {/* Card 1 – CDAC PG-DAC */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 md:p-8 shadow-lg border border-white/10 mb-10 hover:scale-[1.02] transition">
          <h2 className="text-2xl md:text-3xl font-semibold text-purple-300">
            PG Diploma in Advanced Computing (PG-DAC)
          </h2>

          <p className="text-lg mt-2 text-gray-300">
            Infoway Technologies Pvt. Ltd, Pune (2023 – 2024)
          </p>

          <p className="text-lg mt-1 text-gray-300 font-semibold">
            Percentage: <span className="text-purple-400">68.00%</span>
          </p>

          <a
            href="/cdac_certificate.pdf"
            download
            className="inline-flex items-center gap-2 mt-4 px-6 py-3 bg-purple-600 hover:bg-purple-700 transition rounded-full font-semibold"
          >
            <FaDownload /> Download Certificate
          </a>
        </div>

        {/* Card 2 – Java Full Stack */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 md:p-8 shadow-lg border border-white/10 hover:scale-[1.02] transition">
          <h2 className="text-2xl md:text-3xl font-semibold text-purple-300">
            Java Full Stack Development
          </h2>

          <p className="text-lg mt-2 text-gray-300">
            Itvedant Industry-Relevant Training Institute
          </p>

          <p className="text-lg mt-1 text-gray-300 font-semibold">
            Percentage: <span className="text-purple-400">90.00%</span>
          </p>

          <a
            href="/java_full_stack_certificate.pdf"
            download
            className="inline-flex items-center gap-2 mt-4 px-6 py-3 bg-purple-600 hover:bg-purple-700 transition rounded-full font-semibold"
          >
            <FaDownload /> Download Certificate
          </a>
        </div>
      </div>
    </div>
  );
};

export default Certificate;
