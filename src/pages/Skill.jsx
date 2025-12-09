// import React from "react";

// // Skills array
// const skills = [
//   { name: "React", level: "Expert" },
//   { name: "Node.js", level: "Intermediate" },
//   { name: "Express.js", level: "Intermediate" },
//   { name: "MongoDB", level: "Intermediate" },
//   { name: "Tailwind CSS", level: "Expert" },
//   { name: "JavaScript", level: "Expert" },
// ];

// const Skill = () => {
//   return (
//     <section id="skills" className="py-20 bg-gray-50">
//       <h2 className="text-4xl font-extrabold text-center mb-12 text-gray-800">
//         My Skills
//       </h2>
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
//         {skills.map((skill, idx) => (
//           <div
//             key={idx}
//             className="bg-white rounded-2xl p-8 shadow-lg transform transition duration-500 hover:-translate-y-3 hover:scale-105 hover:shadow-2xl"
//           >
//             <h3 className="text-2xl font-bold text-gray-900 mb-3">{skill.name}</h3>
//             <p className="text-gray-600 text-lg">{skill.level}</p>

//             {/* Skill Level Bar */}
//             <div className="h-2 w-full bg-gray-200 rounded-full mt-4">
//               <div
//                 className={`h-2 rounded-full bg-yellow-500 transition-all duration-500 ${
//                   skill.level === "Expert"
//                     ? "w-full"
//                     : skill.level === "Intermediate"
//                     ? "w-3/4"
//                     : "w-2/4"
//                 }`}
//               ></div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Skill;
import React from "react";

// Skills array
const skills = [
  { name: "React", level: "Expert" },
  { name: "Node.js", level: "Intermediate" },
  { name: "Express.js", level: "Intermediate" },
  { name: "MongoDB", level: "Intermediate" },
  { name: "Tailwind CSS", level: "Expert" },
  { name: "JavaScript", level: "Expert" },
];

const Skill = () => {
  return (
    <section id="skills" className="py-24 bg-gray-50 relative overflow-hidden">
      <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-16 text-gray-800">
        My Skills
      </h2>

      {/* Floating background blobs */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-yellow-400 rounded-full opacity-20 filter blur-3xl animate-floating"></div>
      <div className="absolute bottom-10 right-0 w-72 h-72 bg-yellow-300 rounded-full opacity-20 filter blur-3xl animate-floating"></div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
        {skills.map((skill, idx) => (
          <div
            key={idx}
            className="relative bg-white/70 backdrop-blur-lg rounded-3xl p-8 shadow-xl transform transition duration-500 hover:-translate-y-3 hover:scale-105 hover:shadow-2xl"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-4">{skill.name}</h3>
            <p className="text-gray-700 text-lg mb-4">{skill.level}</p>

            {/* Skill Level Bar with continuous animation */}
            <div className="h-3 w-full bg-gray-200 rounded-full overflow-hidden relative">
              <div
                className={`absolute h-3 rounded-full bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 w-full animate-moveBar`}
              ></div>
            </div>
          </div>
        ))}
      </div>

      {/* Animation styles */}
      <style>
        {`
          @keyframes floating {
            0%, 100% { transform: translateY(0) translateX(0); }
            50% { transform: translateY(-20px) translateX(15px); }
          }

          .animate-floating {
            animation: floating 8s ease-in-out infinite;
          }

          @keyframes moveBar {
            0% { transform: translateX(-100%); }
            50% { transform: translateX(0%); }
            100% { transform: translateX(-100%); }
          }

          .animate-moveBar {
            animation: moveBar 3s linear infinite;
          }
        `}
      </style>
    </section>
  );
};

export default Skill;
