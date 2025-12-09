
// import React from "react";

// const Contact = () => {
//   return (
//     <div id="contact" className="w-full h-[800px] bg-gradient-to-b from-[#cbd6e8] to-[#a0b8d6] flex justify-center py-16 px-[15px]">
//       <div className="w-full max-w-5xl">

//         {/* Heading */}
//         <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-gray-800 via-gray-900 to-black bg-clip-text text-transparent">
//           Get in Touch
//         </h2>

//         {/* Paragraph */}
//         <p className="mb-8 text-sm bg-gradient-to-r from-gray-800 via-gray-900 to-black bg-clip-text text-transparent">
//           Feel free to reach out to me for any inquiries or collaboration opportunities.
//         </p>

//         {/* FORM */}
//         <form className="space-y-8">

//           {/* NAME + EMAIL ROW */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

//             {/* Name */}
//             <div>
//               <label className="block mb-2 text-sm bg-gradient-to-r from-gray-800 via-gray-900 to-black bg-clip-text text-transparent">
//                 Name
//               </label>
//               <input
//                 type="text"
//                 placeholder="Your name"
//                 className="w-full px-4 py-3 bg-transparent 
//                 border-2 border-gray-600 rounded-md 
//                 text-black focus:outline-none focus:border-gray-900"
//               />
//             </div>

//             {/* Email */}
//             <div>
//               <label className="block mb-2 text-sm bg-gradient-to-r from-gray-800 via-gray-900 to-black bg-clip-text text-transparent">
//                 Email
//               </label>
//               <input
//                 type="email"
//                 placeholder="email@domain.com"
//                 className="w-full px-4 py-3 bg-transparent 
//                 border-2 border-gray-600 rounded-md 
//                 text-black focus:outline-none focus:border-gray-900"
//               />
//             </div>

//           </div>

//           {/* SUBJECT */}
//           <div>
//             <label className="block mb-2 text-sm bg-gradient-to-r from-gray-800 via-gray-900 to-black bg-clip-text text-transparent">
//               Subject
//             </label>
//             <input
//               type="text"
//               placeholder="Purpose of writing"
//               className="w-full px-4 py-3 bg-transparent 
//               border-2 border-gray-600 rounded-md 
//               text-black focus:outline-none focus:border-gray-900"
//             />
//           </div>

//           {/* MESSAGE */}
//           <div>
//             <label className="block mb-2 text-sm bg-gradient-to-r from-gray-800 via-gray-900 to-black bg-clip-text text-transparent">
//               Message
//             </label>
//             <textarea
//               placeholder="Your message..."
//               className="w-full px-4 py-3 bg-transparent 
//               border-2 border-gray-600 rounded-md 
//               text-black focus:outline-none focus:border-gray-900 h-35"
//             ></textarea>
//           </div>

//           {/* BUTTON */}
//           <button
//             type="submit"
//             className="w-full py-3 rounded-md text-base 
//                        bg-gradient-to-r from-gray-800 via-gray-900 to-black 
//                        text-white hover:from-gray-700 hover:via-gray-800 hover:to-gray-900"
//           >
//             Send Message
//           </button>

//         </form>
//       </div>
//     </div>
//   );
// };

// export default Contact;

import React from "react";

// Floating blobs for subtle background animation
const FloatingBlob = ({ size, x, y, delay, duration, color }) => (
  <div id="contact"
    className="absolute rounded-full opacity-30"
    style={{
      width: size,
      height: size,
      top: y,
      left: x,
      backgroundColor: color,
      animation: `float ${duration}s ease-in-out ${delay}s infinite alternate`,
    }}
  ></div>
);

const Contact = () => {
  return (
    <div className="relative min-h-screen flex justify-center items-center py-20 bg-gradient-to-b from-[#f0f4f8] to-[#dceeff] overflow-hidden">

      {/* Floating blobs */}
      <FloatingBlob size="150px" x="10%" y="10%" delay={0} duration={12} color="rgba(255,200,180,0.25)" />
      <FloatingBlob size="120px" x="70%" y="5%" delay={2} duration={10} color="rgba(180,220,255,0.2)" />
      <FloatingBlob size="80px" x="50%" y="75%" delay={1} duration={8} color="rgba(255,180,220,0.2)" />
      <FloatingBlob size="130px" x="20%" y="80%" delay={3} duration={14} color="rgba(180,255,200,0.25)" />

      {/* Form card */}
      <div className="w-full max-w-4xl px-10 py-12 bg-white/60 backdrop-blur-lg rounded-3xl shadow-2xl relative z-10">

        {/* Heading */}
        <h2 className="text-4xl font-extrabold mb-4 text-gray-900 text-center">
          Get in Touch
        </h2>
        <p className="text-center text-gray-700 mb-10 text-lg">
          Feel free to reach out for collaboration or inquiries.
        </p>

        {/* Form */}
        <form className="space-y-6">

          {/* Name + Email */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {["Name", "Email"].map((field, i) => (
              <div key={i} className="relative">
                <input
                  type={field === "Email" ? "email" : "text"}
                  placeholder={field}
                  className="peer w-full px-5 py-4 bg-white shadow-inner border border-gray-200 rounded-2xl text-gray-800 placeholder-transparent focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition"
                />
                <label className="absolute left-5 top-4 text-gray-400 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-500 peer-focus:top-0 peer-focus:text-cyan-500 peer-focus:text-xs">
                  {field}
                </label>
              </div>
            ))}
          </div>

          {/* Subject */}
          <div className="relative">
            <input
              type="text"
              placeholder="Subject"
              className="peer w-full px-5 py-4 bg-white shadow-inner border border-gray-200 rounded-2xl text-gray-800 placeholder-transparent focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition"
            />
            <label className="absolute left-5 top-4 text-gray-400 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-500 peer-focus:top-0 peer-focus:text-cyan-500 peer-focus:text-xs">
              Subject
            </label>
          </div>

          {/* Message */}
          <div className="relative">
            <textarea
              placeholder="Your message..."
              className="peer w-full px-5 py-4 bg-white shadow-inner border border-gray-200 rounded-2xl text-gray-800 placeholder-transparent focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition h-36 resize-none"
            ></textarea>
            <label className="absolute left-5 top-4 text-gray-400 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-500 peer-focus:top-0 peer-focus:text-cyan-500 peer-focus:text-xs">
              Message
            </label>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full py-4 rounded-2xl text-base font-semibold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 text-white shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300"
          >
            Send Message
          </button>

        </form>
      </div>

      {/* Animation keyframes */}
      <style>
        {`
          @keyframes float {
            0% { transform: translateY(0px) translateX(0px); }
            50% { transform: translateY(-20px) translateX(10px); }
            100% { transform: translateY(0px) translateX(0px); }
          }
        `}
      </style>

    </div>
  );
};

export default Contact;
