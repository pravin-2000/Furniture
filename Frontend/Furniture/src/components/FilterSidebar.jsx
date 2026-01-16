import React from 'react';
import { SlidersHorizontal } from 'lucide-react';

const FilterSidebar = ({ filters, handleFilterChange, handlePriceChange }) => {
  return (
    <div className="w-full md:w-1/4 pr-0 md:pr-8 hidden md:block shrink-0">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-bold text-lg text-gray-800">Filters</h3>
        <SlidersHorizontal size={18} className="text-gray-400" />
      </div>

      {/* Fast Delivery Toggle (Visual Only) */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-5 bg-gray-200 rounded-full relative cursor-pointer">
          <div className="w-4 h-4 bg-white rounded-full absolute top-0.5 left-0.5 shadow-sm"></div>
        </div>
        <span className="text-xs font-bold text-gray-600 tracking-wide">FAST DELIVERY</span>
      </div>

      {/* Price Range Slider (Real-time) */}
      <div className="mb-8 pb-6 border-b border-gray-100">
        <div className="flex justify-between items-center mb-4">
          <span className="text-xs font-bold text-gray-700 uppercase tracking-wider">Price Range</span>
        </div>
        
        {/* The Range Input */}
        <input 
          type="range" 
          min="0" 
          max="200000" 
          value={filters.maxPrice} 
          onChange={handlePriceChange}
          className="w-full accent-orange-600 h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer" 
        />
        
        <div className="flex justify-between mt-2 text-xs text-gray-500">
          <span>₹0</span>
          <span>₹{filters.maxPrice.toLocaleString()}</span>
        </div>
      </div>

      {/* Dynamic Filters */}
      <FilterGroup 
        title="Material" 
        category="materials"
        selected={filters.materials}
        onChange={handleFilterChange}
        options={[
          { label: 'Sheesham Wood', count: 12 },
          { label: 'Velvet', count: 7 },
          { label: 'Cotton', count: 6 },
          { label: 'Engineered Wood', count: 8 }
        ]} 
      />

      <FilterGroup 
        title="Finish" 
        category="finishes"
        selected={filters.finishes}
        onChange={handleFilterChange}
        options={[
          { label: 'Honey Finish', count: 8 },
          { label: 'Teak Finish', count: 4 },
          { label: 'Walnut Finish', count: 4 }
        ]} 
      />

      <FilterGroup 
        title="Seater" 
        category="seaters"
        selected={filters.seaters}
        onChange={handleFilterChange}
        options={[
          { label: '3 Seater', count: 31 },
          { label: 'L Shape', count: 8 },
          { label: '2 Seater', count: 1 },
          { label: '1 Seater', count: 1 }
        ]} 
      />

      <FilterGroup 
        title="Mechanism" 
        category="mechanisms"
        selected={filters.mechanisms}
        onChange={handleFilterChange}
        options={[
          { label: 'Pull out', count: 27 },
          { label: 'Fold out', count: 11 },
          { label: 'Electric', count: 3 }
        ]} 
      />

      <FilterGroup 
        title="Storage" 
        category="storage"
        selected={filters.storage}
        onChange={handleFilterChange}
        options={[
          { label: 'With Storage', count: 22 },
          { label: 'Without Storage', count: 21 }
        ]} 
      />

    </div>
  );
};

// Helper Component for Checkboxes
const FilterGroup = ({ title, category, options, selected, onChange }) => (
  <div className="mb-6 pb-6 border-b border-gray-100 last:border-0">
    <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-4">{title}</h4>
    <div className="space-y-3">
      {options.map((opt, idx) => (
        <label key={idx} className="flex items-center justify-between cursor-pointer group">
          <div className="flex items-center gap-3">
            <input 
              type="checkbox" 
              checked={selected.includes(opt.label)}
              onChange={() => onChange(category, opt.label)}
              className="w-4 h-4 border-gray-300 rounded text-orange-600 focus:ring-orange-500" 
            />
            <span className="text-sm text-gray-600 group-hover:text-orange-600 transition-colors">{opt.label}</span>
          </div>
          <span className="text-xs text-gray-400">({opt.count})</span>
        </label>
      ))}
    </div>
  </div>
);

export default FilterSidebar;