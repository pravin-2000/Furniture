import React from 'react';
import { Link } from 'react-router-dom';

const CategoryShowract = ({ title, description, categories }) => {
  return (
    <div className="container mx-auto px-4 md:px-12 py-12 bg-white">
      
      {/* Section Header */}
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          {title}
        </h2>
        <p className="text-gray-500 text-xs md:text-sm max-w-4xl mx-auto leading-relaxed">
          {description} 
          <span className="text-orange-600 font-medium cursor-pointer ml-1 hover:underline">
            More
          </span>
        </p>
      </div>

      {/* Categories Grid (Matches image_30288b.png) */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8">
        {categories.map((item, index) => (
          <Link 
            to={item.path || '#'} 
            key={index} 
            className="flex flex-col items-center group cursor-pointer"
          >
            {/* Image Container */}
            <div className="w-full aspect-square overflow-hidden rounded-xl bg-gray-100 shadow-sm border border-transparent group-hover:border-orange-200 transition-all duration-300">
              <img 
                src={item.image} 
                alt={item.label} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
            </div>
            
            {/* Label */}
            <h3 className="mt-3 text-sm font-medium text-gray-800 group-hover:text-orange-600 transition-colors text-center">
              {item.label}
            </h3>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CategoryShowract;