import React, { useState } from 'react';
import FilterSidebar from './FilterSidebar';
import ProductCard from './ProductCard';
import { ArrowUpDown, Grid, List } from 'lucide-react';

const ProductListing = () => {
  // 1. Full Product Database (Added extra fields for filtering)
  const allProducts = [
    {
      id: 1,
      name: "Feltro Sheesham Wood Sofa Bed With Storage (King Size, Honey Irish Cream)",
      price: 34999,
      originalPrice: 50989,
      discount: 60,
      image: "https://images.unsplash.com/photo-1550254478-ead40cc54513?auto=format&fit=crop&q=80&w=800",
      reviews: 1176,
      isBestSeller: true,
      limitedDeal: true,
      material: "Sheesham Wood",
      finish: "Honey Finish",
      seater: "3 Seater",
      storage: "With Storage"
    },
    {
      id: 2,
      name: "Vaastu 3 Seater Sheesham Wood Sofa Cum Bed in Premium Upholstery",
      price: 59989,
      originalPrice: 108000,
      discount: 45,
      image: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&q=80&w=800",
      reviews: 34,
      isBestSeller: false,
      limitedDeal: true,
      material: "Sheesham Wood",
      finish: "Teak Finish",
      seater: "3 Seater",
      storage: "Without Storage"
    },
    {
      id: 3,
      name: "Ayaana Sheesham Wood 3 Seater Sofa Cum Bed with Cane Weaving",
      price: 62989,
      originalPrice: 113900,
      discount: 45,
      image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&q=80&w=800",
      reviews: 36,
      isBestSeller: true,
      limitedDeal: true,
      material: "Sheesham Wood",
      finish: "Walnut Finish",
      seater: "3 Seater",
      storage: "With Storage"
    },
    {
      id: 4,
      name: "Reltro Wooden Sofa Cum Bed (Queen Size, Walnut Finish)",
      price: 28999,
      originalPrice: 45000,
      discount: 35,
      image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800",
      reviews: 89,
      isBestSeller: false,
      limitedDeal: false,
      material: "Engineered Wood",
      finish: "Walnut Finish",
      seater: "2 Seater",
      storage: "With Storage"
    },
    {
      id: 5,
      name: "Nectar Sofa Cum Bed with Box Storage",
      price: 41500,
      originalPrice: 65000,
      discount: 36,
      image: "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&q=80&w=800",
      reviews: 210,
      isBestSeller: true,
      limitedDeal: true,
      material: "Velvet",
      finish: "Teak Finish",
      seater: "3 Seater",
      storage: "With Storage"
    },
    {
      id: 6,
      name: "Delphi Metal Sofa Cum Bed",
      price: 19999,
      originalPrice: 30000,
      discount: 33,
      image: "https://images.unsplash.com/photo-1505693314120-0d443867891c?auto=format&fit=crop&q=80&w=800",
      reviews: 55,
      isBestSeller: false,
      limitedDeal: false,
      material: "Metal",
      finish: "Black",
      seater: "3 Seater",
      storage: "Without Storage"
    }
  ];

  // 2. State for Filters
  const [filters, setFilters] = useState({
    maxPrice: 200000,
    materials: [],
    finishes: [],
    seaters: [],
    mechanisms: [],
    storage: []
  });

  // 3. Handler for Checkboxes
  const handleFilterChange = (category, value) => {
    setFilters(prev => {
      const currentList = prev[category];
      const newList = currentList.includes(value) 
        ? currentList.filter(item => item !== value) // Remove if exists
        : [...currentList, value]; // Add if not exists
      
      return { ...prev, [category]: newList };
    });
  };

  // 4. Handler for Price Slider
  const handlePriceChange = (e) => {
    setFilters(prev => ({ ...prev, maxPrice: parseInt(e.target.value) }));
  };

  // 5. Filtering Logic
  const filteredProducts = allProducts.filter(product => {
    // Check Price
    if (product.price > filters.maxPrice) return false;

    // Check Material (if any selected)
    if (filters.materials.length > 0 && !filters.materials.includes(product.material)) return false;

    // Check Finish (if any selected)
    if (filters.finishes.length > 0 && !filters.finishes.includes(product.finish)) return false;

    // Check Seater (if any selected)
    if (filters.seaters.length > 0 && !filters.seaters.includes(product.seater)) return false;
    
    // Check Storage (if any selected)
    if (filters.storage.length > 0 && !filters.storage.includes(product.storage)) return false;

    return true;
  });

  return (
    <div className="bg-white px-4 md:px-12 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Left Sidebar - Now Interactive */}
        <FilterSidebar 
          filters={filters} 
          handleFilterChange={handleFilterChange}
          handlePriceChange={handlePriceChange}
        />

        {/* Right Product Grid */}
        <div className="w-full md:w-3/4">
          
          {/* Sort Header */}
          <div className="flex justify-between items-center mb-6 bg-gray-50 p-3 rounded-lg border border-gray-100">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">Sort By :</span>
              <div className="flex items-center gap-1 cursor-pointer font-medium text-gray-800">
                Recommended <ArrowUpDown size={14} />
              </div>
            </div>
            
            <div className="flex items-center gap-3 text-gray-400">
              <span className="text-xs font-bold uppercase tracking-wider hidden sm:block">View As</span>
              <div className="p-1 bg-white shadow-sm rounded cursor-pointer text-gray-800"><Grid size={18} /></div>
              <div className="p-1 hover:bg-white hover:shadow-sm rounded cursor-pointer"><List size={18} /></div>
            </div>
          </div>

          {/* Product Grid - Renders Filtered Results */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <div className="col-span-full text-center py-20 text-gray-500">
                No products found matching your filters.
              </div>
            )}
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default ProductListing;