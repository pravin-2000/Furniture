// src/components/SaleBanner.jsx
import React from 'react';

const SaleBanner = () => {
  return (
    <div className="bg-orange-100 py-3 flex justify-center items-center gap-2 md:gap-4 text-center overflow-hidden">
      <div className="flex items-baseline gap-2 scale-90 md:scale-100">
        <span className="text-orange-600 font-bold uppercase text-xs md:text-sm tracking-widest text-left leading-tight">
          Republic <br/> Day Sale
        </span>
        <span className="text-2xl md:text-4xl font-extrabold text-gray-800">
          BIG SAVINGS
        </span>
        <div className="bg-gray-800 text-white px-2 md:px-3 py-1 text-lg md:text-2xl font-bold transform -skew-x-12 ml-2">
          UP TO 50% OFF
        </div>
      </div>
    </div>
  );
};

export default SaleBanner;