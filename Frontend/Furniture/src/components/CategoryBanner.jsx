import React from 'react';

const CategoryBanner = ({ image }) => {
  return (
    <div className="w-full relative mb-8">
      {/* 1. Static Image (Contains the 'Republic Day' & '50% Off' text design) */}
      <img 
        src={image} 
        alt="Sale Banner" 
        className="w-full h-auto object-cover block"
      />
      
      {/* 2. Dynamic Timer Overlay (Kept separate so it can tick) */}
     
    </div>
  );
};

export default CategoryBanner;