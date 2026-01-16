// src/components/HeroSection.jsx
import React from 'react';
import sofabanner from "../assets/images/sofa-banner.jpg"

const HeroSection = () => {
  return (
    <div className="px-4 md:px-12 mb-8 mt-4">
      {/* Container for the single banner image */}
      <div className="w-full rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
        <img 
          /* IMPORTANT: Replace the src below with your actual image file.
             I am using a placeholder, but you should put your banner image 
             (which includes the text) in your 'public' folder or 'src/assets' folder.
          */
          src={sofabanner}
          alt="Sofa Cum Bed Sale Banner" 
          className="w-full h-auto object-cover block"
        />
      </div>
    </div>
  );
};

export default HeroSection;