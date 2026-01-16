// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Layout Components
import TopBar from "./components/TopBar";
import Navbar from "./components/Navbar";
import SaleBanner from "./components/SaleBanner";
import Footer from "./components/Footer";

// Page Components
import HomePage from './pages/HomePage'; // Ensure this matches your actual filename
import Living from './pages/Living';     // Import the Living page created previously

const App = () => {
  return (
    <Router>
      <div className="font-sans text-gray-800 bg-white min-h-screen">
        
        {/* --- Header Section (Visible on ALL pages) --- */}
        <TopBar />
        <Navbar />
        <SaleBanner />

        {/* --- Main Content (Changes based on URL) --- */}
        <Routes>
          {/* 1. Home Page Route (http://localhost:5173/) */}
          <Route path="/" element={<HomePage />} />

          {/* 2. Living Category Route (http://localhost:5173/living) */}
          <Route path="/living" element={<Living />} />
          
          {/* You can add more routes here later, e.g.:
          <Route path="/bedroom" element={<Bedroom />} /> 
          */}
        </Routes>

        {/* --- Footer Section (Visible on ALL pages) --- */}
        <Footer />
        
      </div>
    </Router>
  );
};

export default App;