import React from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Navbar from "./component/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";

import Contact from "./pages/Contact";
import Footer from "./component/Footer";
import Skill from "./pages/Skill";
import Project from "./pages/Project";

function App() {
  return (
    <div className="bg-gray-50 text-gray-900">
      <Navbar />
      <Home />
      <About />
   <Skill />
      <Project />
      <Contact />
      <Footer />
      <ToastContainer />
    </div>
  );
}

export default App;
