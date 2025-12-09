// import React from "react";

// const project = [
//   {
//     title: "Portfolio Website",
//     description: "A fully responsive personal portfolio built with React and Tailwind CSS.",
//     github: "https://github.com/yourgithub/portfolio",
//     tags: ["React", "Tailwind CSS", "JavaScript"],
//   },
//   {
//     title: "E-commerce MERN App",
//     description: "Online store using MongoDB, Express, React, Node.js with authentication and payment integration.",
//     github: "https://github.com/yourgithub/ecommerce-mern",
//     tags: ["MongoDB", "Express", "React", "Node.js"],
//   },
//   {
//     title: "Weather App",
//     description: "Real-time weather application using OpenWeather API and React.",
//     github: "https://github.com/yourgithub/weather-app",
//     tags: ["React", "API", "JavaScript"],
//   },
//   {
//     title: "Frontend Restaurant Website",
//     description: "A modern, responsive restaurant website built with React featuring interactive menus and smooth UI.",
//     github: "https://github.com/yourgithub/frontend-restaurant",
//     tags: ["React", "CSS Modules", "Responsive Design"],
//   },
// ];

// const Project = () => {
//   return (
//     <section
//       id="projects"
//       className="py-12 bg-gradient-to-r from-gray-800 via-gray-900 to-black text-white"
//     >
//       <h2 className="text-3xl font-extrabold text-center mb-10">Projects</h2>
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto px-6">
//         {project.map((project, idx) => (
//           <div
//             key={idx}
//             className="p-5 rounded-xl shadow-lg
//                        bg-gradient-to-b from-[#cbd6e8] to-[#a0b8d6] text-gray-900
//                        hover:shadow-2xl transition-transform duration-300
//                        hover:-translate-y-1 hover:scale-[1.02]"
//           >
//             <h3 className="text-xl font-bold mb-2">{project.title}</h3>
//             <p className="mb-4 text-sm leading-relaxed">{project.description}</p>

//             {/* Show only first 3 tags */}
//             <div className="flex flex-wrap gap-2 mb-4">
//               {project.tags.slice(0, 3).map((tag, i) => (
//                 <span
//                   key={i}
//                   className="bg-white/70 text-gray-900 px-3 py-1 rounded-full text-xs font-semibold
//                              cursor-default select-none shadow"
//                 >
//                   {tag}
//                 </span>
//               ))}
//             </div>

//             <a
//               href={project.github}
//               target="_blank"
//               rel="noreferrer"
//               className="inline-block px-5 py-2 bg-yellow-500 text-gray-900 font-semibold rounded shadow
//                          hover:bg-yellow-400 transition transform hover:-translate-y-1 hover:scale-105 text-sm"
//             >
//               View on GitHub
//             </a>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Project;


import React from "react";

const projects = [
  {
    title: "Portfolio Website",
    description:
      "Developed a fully responsive personal portfolio using React and Tailwind CSS, showcasing projects, skills, and professional experience with a modern UI design.",
    github: "https://github.com/yourgithub/portfolio",
    tags: ["React", "Tailwind CSS", "JavaScript"],
  },
  {
    title: "E-commerce MERN App",
    description:
      "Built a full-stack e-commerce application leveraging MongoDB, Express, React, and Node.js, featuring secure authentication, product management, and integrated payment processing.",
    github: "https://github.com/yourgithub/ecommerce-mern",
    tags: ["MongoDB", "Express", "React", "Node.js"],
  },
  {
    title: "Weather App",
    description:
      "Created a real-time weather forecasting app with React and the OpenWeather API, providing dynamic, location-based weather updates with intuitive UI elements.",
    github: "https://github.com/yourgithub/weather-app",
    tags: ["React", "API", "JavaScript"],
  },
  {
    title: "Frontend Restaurant Website",
    description:
      "Designed a modern, responsive frontend for a restaurant website using React, incorporating interactive menus, smooth animations, and an engaging user interface.",
    github: "https://github.com/yourgithub/frontend-restaurant",
    tags: ["React", "CSS Modules", "Responsive Design"],
  },
];


const Project = () => {
  return (
    <section
      id="projects"
      className="relative py-12 bg-gradient-to-b from-[#cbd6e8] to-[#a0b8d6] overflow-hidden"
    >
      {/* Animated blobs */}
      <div className="absolute top-[-50px] left-[-50px] w-72 h-72 bg-yellow-300 rounded-full opacity-30 filter blur-3xl animate-blob"></div>
      <div className="absolute top-[200px] right-[-60px] w-96 h-96 bg-pink-300 rounded-full opacity-20 filter blur-3xl animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-[-80px] left-[50px] w-80 h-80 bg-purple-300 rounded-full opacity-25 filter blur-3xl animate-blob animation-delay-4000"></div>

      <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-10 text-gray-900 relative z-10">
        Projects
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto px-6 relative z-10">
        {projects.map((project, idx) => (
          <div
            key={idx}
            className="p-6 rounded-xl shadow-lg bg-white/80 backdrop-blur-md text-gray-900
                       hover:shadow-2xl transition-transform duration-300 hover:-translate-y-1 hover:scale-[1.02]"
          >
            <h3 className="text-xl font-bold mb-2">{project.title}</h3>
            <p className="mb-4 text-sm leading-relaxed">{project.description}</p>

            <div className="flex flex-wrap gap-2 mb-4">
              {project.tags.slice(0, 3).map((tag, i) => (
                <span
                  key={i}
                  className="bg-white/70 text-gray-900 px-3 py-1 rounded-full text-xs font-semibold shadow"
                >
                  {tag}
                </span>
              ))}
            </div>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-block px-5 py-2 bg-yellow-500 text-gray-900 font-semibold rounded shadow
                         hover:bg-yellow-400 transition transform hover:-translate-y-1 hover:scale-105 text-sm"
            >
              View on GitHub
            </a>
          </div>
        ))}
      </div>

      {/* Blob animation CSS */}
      <style>
        {`
          @keyframes blob {
            0%, 100% { transform: translate(0,0) scale(1); }
            33% { transform: translate(20px,-10px) scale(1.05); }
            66% { transform: translate(-15px,15px) scale(0.95); }
          }

          .animate-blob {
            animation: blob 8s infinite;
          }

          .animation-delay-2000 {
            animation-delay: 2s;
          }

          .animation-delay-4000 {
            animation-delay: 4s;
          }
        `}
      </style>
    </section>
  );
};

export default Project;
