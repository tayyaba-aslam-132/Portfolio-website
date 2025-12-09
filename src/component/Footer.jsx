// import React from "react";
// import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

// const Footer = () => {
//   return (
//     <footer className="bg-gray-900 text-white py-8">
//       <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
//         <p className="text-gray-400 mb-4 md:mb-0">&copy; {new Date().getFullYear()}. Tayyaba Aslam</p>

//         <div className="flex space-x-6">
//           <a href="mailto:youremail@example.com" className="hover:text-yellow-400 transition">
//             <FaEnvelope size={20} />
//           </a>
//           <a href="https://github.com/yourgithub" target="_blank" rel="noreferrer" className="hover:text-yellow-400 transition">
//             <FaGithub size={20} />
//           </a>
//           <a href="https://linkedin.com/in/yourlinkedin" target="_blank" rel="noreferrer" className="hover:text-yellow-400 transition">
//             <FaLinkedin size={20} />
//           </a>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;
import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-10 relative overflow-hidden">
      {/* Optional: subtle background gradient blobs for modern look */}
      <div className="absolute top-0 left-0 w-40 h-40 bg-yellow-500 rounded-full opacity-20 filter blur-3xl animate-blob"></div>
      <div className="absolute bottom-0 right-0 w-60 h-60 bg-pink-500 rounded-full opacity-20 filter blur-3xl animate-blob animation-delay-2000"></div>

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center relative z-10">
        <p className="text-gray-400 mb-4 md:mb-0 text-sm md:text-base">
          &copy; {new Date().getFullYear()} Tayyaba Aslam. All rights reserved.
        </p>

        <div className="flex space-x-6">
          <a 
            href="mailto:youremail@example.com" 
            className="text-gray-400 hover:text-yellow-400 transition-colors duration-300 transform hover:-translate-y-1"
          >
            <FaEnvelope size={22} />
          </a>
          <a 
            href="https://github.com/yourgithub" 
            target="_blank" 
            rel="noreferrer" 
            className="text-gray-400 hover:text-yellow-400 transition-colors duration-300 transform hover:-translate-y-1"
          >
            <FaGithub size={22} />
          </a>
          <a 
            href="https://linkedin.com/in/yourlinkedin" 
            target="_blank" 
            rel="noreferrer" 
            className="text-gray-400 hover:text-yellow-400 transition-colors duration-300 transform hover:-translate-y-1"
          >
            <FaLinkedin size={22} />
          </a>
        </div>
      </div>

      {/* Optional: blob animation CSS */}
      <style>
        {`
          @keyframes blob {
            0%, 100% { transform: translate(0,0) scale(1); }
            33% { transform: translate(20px,-10px) scale(1.05); }
            66% { transform: translate(-15px,15px) scale(0.95); }
          }
          .animate-blob {
            animation: blob 10s infinite;
          }
          .animation-delay-2000 {
            animation-delay: 2s;
          }
        `}
      </style>
    </footer>
  );
};

export default Footer;
