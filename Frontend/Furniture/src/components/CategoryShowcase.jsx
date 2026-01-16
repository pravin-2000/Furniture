import React from 'react';

const CategoryShowcase = ({ title, description, items }) => {
  return (
    <div className="container mx-auto px-4 md:px-12 py-8">
      {/* Section Header */}
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-2">{title}</h2>
        <p className="text-gray-500 text-sm max-w-2xl mx-auto">{description}</p>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 md:gap-8">
        {items.map((item, index) => (
          <div key={index} className="flex flex-col items-center group cursor-pointer">
            {/* Image Circle/Card */}
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-2 border-transparent group-hover:border-orange-600 transition-all duration-300 shadow-sm mb-3">
              <img 
                src={item.image} 
                alt={item.label} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            {/* Label */}
            <span className="text-sm font-medium text-gray-700 group-hover:text-orange-600 transition-colors text-center">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
    
  );
};

export default CategoryShowcase;