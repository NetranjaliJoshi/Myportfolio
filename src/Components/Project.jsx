import React from "react";
import { FaGithub } from "react-icons/fa";

const Projects = () => {
  const projects = [
    {
      title: "DrishtiConnect",
      repo: "https://github.com/NetranjaliJoshi/Drishti.git",
      desc: [
        "Bridge between blind individuals and volunteers through real-time communication.",
        "Empowers blind community with instant video assistance.",
        "Built using React JS, JavaScript, Bootstrap, Spring Boot, SQL.",
      ],
    },
    {
      title: "E-commerce App",
      repo: "https://github.com/NetranjaliJoshi/E-commerce",
      desc: [
        "Full e-commerce system with orders, payments & user authentication.",
        "Admin panel to add, delete, edit products, orders & users.",
        "Built using Angular, TypeScript, Node.js, Express, MongoDB, PrimeNG, Stripe.",
      ],
    },
    {
      title: "Movies Web Application",
      repo: "https://github.com/NetranjaliJoshi/movies-app",
      desc: [
        "Shows streaming movies & popular TV shows.",
        "Uses Angular services & real-world API data.",
        "Built using Angular, PrimeNG, Material UI.",
      ],
    },
  ];

  return (
    <section className="relative w-full min-h-screen bg-gradient-to-br from-purple-900 via-black to-gray-900 text-white pt-32 pb-16 px-6 overflow-hidden">
      {/* Glow */}
      <div className="absolute w-72 h-72 bg-purple-600 rounded-full blur-3xl opacity-20 animate-pulse -top-10 -right-10"></div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <h2 className="text-center text-4xl font-bold text-purple-400 mb-10">
          Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((p, i) => (
            <div
              key={i}
              className="bg-white/10 backdrop-blur-md border border-purple-500/20 rounded-2xl p-6 shadow-lg hover:shadow-purple-500/30 transition hover:scale-[1.02]"
            >
              <h3 className="text-2xl font-semibold text-purple-300">
                {p.title}
              </h3>

              <ul className="mt-4 space-y-2 text-gray-300">
                {p.desc.map((d, index) => (
                  <li key={index}>• {d}</li>
                ))}
              </ul>

              <a
                href={p.repo}
                target="_blank"
                className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg transition"
              >
                <FaGithub /> Repository
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Wave */}
      <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 1440 320">
        <path
          fill="#6b21a8"
          fillOpacity="0.2"
          d="M0,288L48,272C96,256,192,224,288,218.7C384,213,480,235,576,224C672,213,768,171,864,165.3C960,160,1056,192,1152,192C1248,192,1344,160,1392,144L1440,128L1440,320H0Z"
        ></path>
      </svg>
    </section>
  );
};

export default Projects;
