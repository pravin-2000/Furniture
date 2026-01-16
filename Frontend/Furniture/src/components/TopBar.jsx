// src/components/TopBar.jsx
import React from 'react';
import { Phone, Store, Truck, HelpCircle } from 'lucide-react';

const TopBar = () => {
  return (
    <div className="bg-gray-50 border-b border-gray-200 text-xs py-2 px-4 md:px-12 flex justify-between items-center text-gray-600 hidden md:flex">
      <div className="flex gap-4">
        <span className="text-orange-600 font-medium cursor-pointer">Furniture</span>
        <span className="hover:text-orange-600 cursor-pointer">Home Interiors</span>
        <span className="hover:text-orange-600 cursor-pointer">Bulk Order</span>
      </div>
      <div className="flex gap-4 items-center">
        <div className="flex items-center gap-1 cursor-pointer hover:text-orange-600">
          <Phone size={12} /> +91-9314444747
        </div>
        <div className="flex items-center gap-1 cursor-pointer hover:text-orange-600 border-l border-gray-300 pl-4">
          <Store size={12} /> Become a Franchise
        </div>
        <div className="flex items-center gap-1 cursor-pointer hover:text-orange-600 border-l border-gray-300 pl-4">
          <Truck size={12} /> Track Order
        </div>
        <div className="flex items-center gap-1 cursor-pointer hover:text-orange-600 border-l border-gray-300 pl-4">
          <HelpCircle size={12} /> Help Center
        </div>
      </div>
    </div>
  );
};

export default TopBar;