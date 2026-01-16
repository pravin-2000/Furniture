// src/pages/Home.jsx
import React from 'react';
import HeroSection from '../components/HeroSection';
import ProductListing from '../components/ProductListing';

const HomePage = () => {
  return (
    <div className="font-sans text-gray-800 bg-white min-h-screen pb-20">
      
      {/* Breadcrumbs */}
      <div className="px-4 md:px-12 py-3 text-xs text-gray-500">
        Home <span className="mx-1">&gt;</span> Living Room Furniture <span className="mx-1">&gt;</span> <span className="text-gray-800 font-medium">Sofa Cum Beds</span>
      </div>

      <HeroSection />

      {/* Section Title */}
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800">Sofa Cum Bed</h2>
        <p className="text-sm text-gray-500 mt-1">(39 Products)</p>
      </div>

      {/* Product Listing Section */}
      <ProductListing />

    </div>
  );
};

export default HomePage;