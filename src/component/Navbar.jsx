


import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import "../App.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  const navItems = ["About", "Projects", "Skills", "Contact"];

  return (
    <nav className="fixed w-full bg-gray-900/40 backdrop-blur-xl shadow-lg z-50 nav-drop">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-3xl font-extrabold text-yellow-400 tracking-wide lift cursor-pointer">
          Portfolio
        </h1>

        {/* Desktop Links */}
        <ul className="hidden md:flex space-x-10 items-center text-gray-200 font-medium">
          {navItems.map((item) => (
            <li
              key={item}
              className="lift link-underline cursor-pointer"
            >
              <a href={`#${item.toLowerCase()}`}>{item}</a>
            </li>
          ))}
        </ul>

        {/* Resume Button */}
        <div className="hidden md:block">
          <a
            href="/Resume.pdf"
            download
            className="resume-bt px-5 py-2 bg-yellow-400 text-black font-semibold rounded-lg
                       border border-yellow-400 hover:bg-transparent hover:text-yellow-400"
          >
            Resume
          </a>
        </div>

        {/* Mobile Menu Icon */}
        <div
          className="md:hidden cursor-pointer absolute right-6 transition-transform hover:scale-110"
          onClick={toggleMenu}
        >
          {isOpen ? <FaTimes size={26} /> : <FaBars size={26} />}
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul
          className="md:hidden bg-glass menu-bounce flex flex-col items-center
                     space-y-6 py-6 text-lg font-medium"
        >
          {navItems.map((item) => (
            <li
              key={item}
              className="lift link-underline cursor-pointer"
            >
              <a href={`#${item.toLowerCase()}`} onClick={toggleMenu}>
                {item}
              </a>
            </li>
          ))}

          <li>
            <a
              href="/Resume.pdf"
              className="resume-bt px-4 py-2 bg-yellow-400 text-black font-semibold rounded-lg 
                         border border-yellow-400 hover:bg-transparent hover:text-yellow-400"
            >
              Resume
            </a>
          </li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
