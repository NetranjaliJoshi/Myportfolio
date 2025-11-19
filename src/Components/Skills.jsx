import React from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaAngular,
  FaJava,
  FaAws,
} from "react-icons/fa";
import { SiSpringboot } from "react-icons/si";

export default function Skills() {
  const skills = [
    { name: "HTML", icon: <FaHtml5 />, level: 95 },
    { name: "CSS", icon: <FaCss3Alt />, level: 92 },
    { name: "JavaScript", icon: <FaJs />, level: 88 },
    { name: "React", icon: <FaReact />, level: 90 },
    { name: "Angular", icon: <FaAngular />, level: 75 },
    { name: "Java", icon: <FaJava />, level: 85 },
    { name: "Spring Boot", icon: <SiSpringboot />, level: 80 },
    { name: "AWS", icon: <FaAws />, level: 70 },
  ];

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-purple-900 via-black to-gray-900 text-white pt-32 px-6">
      <h2 className="text-center text-4xl font-bold text-purple-300 mb-10">
        My Skills
      </h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-2xl shadow-lg hover:shadow-purple-500/50 hover:scale-[1.03] transition-all"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="text-4xl text-purple-400">{skill.icon}</div>

              <div className="flex-1">
                <div className="flex justify-between text-sm">
                  <p className="font-semibold text-lg">{skill.name}</p>
                  <span>{skill.level}%</span>
                </div>

                <div className="w-full h-3 bg-gray-700/40 rounded-full mt-3 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full transition-all duration-700"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Optional badges */}
            <div className="text-gray-300 text-sm mt-3">
              {skill.name === "React" && (
                <span className="bg-white/10 px-2 py-1 rounded-md mr-2">
                  Hooks
                </span>
              )}
              {skill.name === "JavaScript" && (
                <span className="bg-white/10 px-2 py-1 rounded-md mr-2">
                  ES6+
                </span>
              )}
              {skill.name === "AWS" && (
                <span className="bg-white/10 px-2 py-1 rounded-md mr-2">
                  EC2 • S3 • Lambda
                </span>
              )}
              {skill.name === "Spring Boot" && (
                <span className="bg-white/10 px-2 py-1 rounded-md mr-2">
                  REST • JPA
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
