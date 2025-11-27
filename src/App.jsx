import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Service from "./pages/Service";
import Login from "./pages/Login";
import Signup from "./pages/Signup";


import ResumeBuilder from "./pages/ResumeBuilder";
import ResumeForm from "./pages/ResumeForm";
import ResumePreview from "./pages/ResumePreview";

import "./styles/App.css";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Service />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/resume-builder" element={<ResumeBuilder />} />
        <Route path="/resume-form" element={<ResumeForm />} />
        <Route path="/resume-preview" element={<ResumePreview />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
