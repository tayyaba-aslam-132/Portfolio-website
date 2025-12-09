import React, { useEffect } from "react";
import { FaCode, FaCubes, FaDatabase, FaCloud } from "react-icons/fa";
import { motion } from "framer-motion";

// Skill data
const skills = [
  { icon: <FaCode />, title: "Languages", items: ["JavaScript", "TypeScript"], gradient: "from-blue-400 to-purple-500" },
  { icon: <FaCubes />, title: "Frameworks", items: ["React.js", "Tailwind CSS", "Bootstrap"], gradient: "from-green-400 to-teal-500" },
  { icon: <FaDatabase />, title: "Databases", items: ["PostgreSQL", "MongoDB", "Mongoose"], gradient: "from-yellow-400 to-orange-500" },
  { icon: <FaCloud />, title: "Cloud", items: ["MongoDB Atlas", "Cloud Services"], gradient: "from-pink-400 to-red-500" },
];

const About = () => {
  return (
    <section
      id="about"
      className="relative py-28 bg-gradient-to-b from-[#cbd6e8] to-[#a0b8d6] overflow-hidden"
    >
      {/* Floating background particles */}
      <div className="absolute w-72 h-72 bg-yellow-300 rounded-full opacity-20 -top-16 -left-16 animate-blob"></div>
      <div className="absolute w-56 h-56 bg-pink-300 rounded-full opacity-20 -bottom-16 right-24 animate-blob animation-delay-2000"></div>
      <div className="absolute w-96 h-96 bg-purple-400 rounded-full opacity-10 top-1/3 left-1/2 animate-blob animation-delay-4000"></div>

      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 relative z-10">
        {/* Text section */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col justify-center space-y-6"
        >
          <h2 className="text-5xl font-extrabold leading-tight text-gray-900">About Me</h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            I'm a software engineer who crafts modern, responsive, and interactive web applications. My focus is on performance, smooth UI/UX, and clean code.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed">
            Skills include React.js, Tailwind CSS, Bootstrap, PostgreSQL, MongoDB, and Mongoose. I enjoy experimenting with new technologies and creating professional web solutions.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed">
            My passion is to make web apps beautiful, functional, and enjoyable for users.
          </p>
        </motion.div>

        {/* Skills cards */}
        <div className="grid sm:grid-cols-2 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, rotate: 2 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-lg transform transition duration-500 hover:shadow-2xl group overflow-hidden cursor-pointer"
            >
              {/* Neon gradient accent */}
              <div className={`absolute -top-6 -right-6 w-24 h-24 rounded-full bg-gradient-to-tr ${skill.gradient} opacity-30 group-hover:opacity-50 transition duration-500 blur-2xl`}></div>

              {/* Card icon & title */}
              <div className="flex items-center gap-3 mb-4 text-xl font-bold text-white z-10 relative group-hover:text-yellow-400 transition-colors duration-500">
                <div className="text-2xl">{skill.icon}</div>
                <h3 className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-pink-400">{skill.title}</h3>
              </div>

              {/* Card items — ONLY CHANGED TO BLACK */}
              <div className="flex flex-col gap-1 text-black z-10 relative">
                {skill.items.map((item, i) => (
                  <p key={i} className="font-bold group-hover:text-yellow-200 transition-colors duration-300">
                    {item}
                  </p>
                ))}
              </div>

              {/* Floating top-right accent */}
              <div className="absolute top-0 right-0 w-12 h-12 bg-white/10 rounded-tr-xl clip-path-[polygon(100%_0,0_0,100%_100%)]"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;




