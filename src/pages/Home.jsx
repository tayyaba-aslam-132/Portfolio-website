// import React from "react";
// import myImage from "../assets/ttttt.png"; // replace with your image

// const Home = () => {
//   return (
//     <section
//       id="home"
//       className="h-[650px] sm:h-[700px] lg:h-[700px] flex flex-col md:flex-row items-center justify-start sm:justify-center pt-10 sm:pt-16 px-4 sm:px-6 md:px-20 lg:px-32 bg-gradient-to-r from-gray-800 via-gray-900 to-black text-white"
//     >
//       {/* Left Side: Text */}
//       <div className="flex-1 flex flex-col justify-center items-center md:items-start text-center md:text-left space-y-4 md:pr-10">
//         <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight whitespace-normal lg:whitespace-nowrap">
//           Hello, I'm <span className="text-yellow-500">Tayyaba</span>
//         </h1>
//         <p className="text-sm sm:text-base md:text-lg text-gray-300 max-w-full md:max-w-[450px] leading-relaxed">
//           I'm a software engineer passionate about crafting beautiful, interactive, and functional web applications.
//         </p>

//         {/* Buttons */}
//         <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4 mt-4 w-full sm:w-auto justify-center md:justify-start">
//           <a
//             href="#projects"
//             className="px-5 py-2 bg-gray-700 text-white font-semibold rounded-lg hover:bg-gray-600 transition text-center"
//           >
//             View Projects
//           </a>

//           <a
//             href="#contact"
//             className="px-5 py-2 bg-black text-white font-semibold rounded-lg border border-white hover:bg-white hover:text-black transition text-center"
//           >
//             Contact Me
//           </a>
//         </div>
//       </div>

//       {/* Right Side: Profile Image */}
//       <div className="flex-1 flex justify-center md:justify-end mt-6 md:mt-0">
//         <img
//           src=""
//           alt="Tayyaba"
//           className="w-40 sm:w-48 md:w-64 lg:w-72 xl:w-80 h-auto object-cover rounded-full shadow-2xl"
//         />
//       </div>
//     </section>
//   );
// };

// export default Home;

import React from "react";
import myImage from "../assest/Tayy.jpg"

// Floating umbrellas configuration
const umbrellas = [
  { size: 80, top: "10%", left: "15%", delay: 0 },
  { size: 100, top: "50%", left: "70%", delay: 4 },
  { size: 70, top: "75%", left: "30%", delay: 2 },
  { size: 90, top: "20%", left: "80%", delay: 6 },
  { size: 60, top: "60%", left: "85%", delay: 1 },
];

// SVG for umbrella
const umbrellaSVG = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 64 64"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-yellow-400"
  >
    <path d="M32 12C10 12 8 34 8 34h48s-2-22-24-22z" fill="currentColor" />
    <line x1="32" y1="12" x2="32" y2="54" stroke="#b8860b" strokeWidth="2" />
    <circle cx="32" cy="58" r="4" fill="#b8860b" />
  </svg>
);

const Home = () => {
  return (
    <>
      {/* Inline CSS animations */}
      <style>
        {`
        /* Floating umbrella animation */
        @keyframes floatUmbrella {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-15px) translateX(10px); }
        }
        .animate-floatUmbrella { animation: floatUmbrella 8s ease-in-out infinite; }

        /* Glow button animation */
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 8px 0 rgba(255, 204, 0, 0.8); }
          50% { box-shadow: 0 0 20px 5px rgba(255, 204, 0, 1); }
        }
        .animate-glowButton { animation: glow 3s ease-in-out infinite; }

        /* Floating profile image */
        @keyframes floatRotate {
          0%,100% { transform: translateY(0) rotate(0deg); }
          25% { transform: translateY(-15px) rotate(2deg); }
          50% { transform: translateY(-8px) rotate(-1deg); }
          75% { transform: translateY(-12px) rotate(1deg); }
        }
        .float-img { animation: floatRotate 6s ease-in-out infinite; }

        /* Floating abstract blobs */
        @keyframes floatBlob {
          0% { transform: translateY(0) translateX(0) scale(1); opacity: 0.7; }
          50% { transform: translateY(-25px) translateX(15px) scale(1.1); opacity: 1; }
          100% { transform: translateY(0) translateX(0) scale(1); opacity: 0.7; }
        }
        .blob { position: absolute; border-radius: 50%; opacity: 0.6; filter: blur(45px); animation: floatBlob 8s ease-in-out infinite; }
        .blob.slow { animation-duration: 12s; }
        .blob.fast { animation-duration: 7s; }

        /* Button lift effect */
        .btn-lift { transition: all 0.3s ease; }
        .btn-lift:hover { transform: translateY(-4px) scale(1.05); box-shadow: 0 10px 30px rgba(250, 204, 21, 0.5); }
        `}
      </style>

      <section className="relative min-h-screen flex flex-col md:flex-row items-center justify-center px-6 md:px-20 py-16 text-black bg-white overflow-hidden">
        {/* Floating yellow blobs */}
        <div className="blob bg-yellow-400 w-72 h-72 top-10 left-20 slow"></div>
        <div className="blob bg-yellow-300 w-56 h-56 top-1/2 right-10 fast"></div>
        <div className="blob bg-yellow-500 w-64 h-64 bottom-10 left-1/3 slow"></div>

        {/* Floating umbrellas */}
        {umbrellas.map(({ size, top, left, delay }, i) => (
          <div
            key={i}
            className="absolute text-yellow-400 opacity-40 animate-floatUmbrella pointer-events-none"
            style={{ width: size, height: size, top, left, animationDelay: `${delay}s` }}
          >
            {React.cloneElement(umbrellaSVG, { width: size, height: size })}
          </div>
        ))}

        {/* Text Content */}
        <div className="flex-1 flex flex-col justify-center items-center md:items-start text-center md:text-left space-y-6 z-10">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight">
            Hello, I&apos;m <span className="text-yellow-500">Tayyaba</span>
          </h1>

          <p className="max-w-md text-gray-700 text-lg">
            I&apos;m a software engineer passionate about crafting beautiful, interactive, and functional web applications.
          </p>

          <div className="flex space-x-6 mt-4">
            <a
              href="#projects"
              className="px-6 py-3 bg-yellow-500 text-black font-semibold rounded-lg shadow-lg hover:bg-yellow-400 transition duration-300 ease-in-out animate-glowButton btn-lift"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-6 py-3 border border-yellow-500 text-yellow-500 font-semibold rounded-lg hover:bg-yellow-500 hover:text-black transition duration-300 ease-in-out animate-glowButton btn-lift"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* Profile Image */}
        <div className="flex-1 flex justify-center md:justify-end mt-10 md:mt-0 z-10">
          <img
            src={myImage}
            alt="Tayyaba"
            className="w-48 h-64 md:w-64 rounded-2xl shadow-2xl object-cover float-img"
          />
        </div>
      </section>
    </>
  );
};

export default Home;
