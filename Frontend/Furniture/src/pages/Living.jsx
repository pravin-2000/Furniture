import React from 'react';
import CategoryBanner from '../components/CategoryBanner';
import CategoryShowcase from '../components/CategoryShowcase';

// Import your static banner image here
// Ensure this image is in your assets folder
import livingBannerImg from '../assets/images/sofa-bannerofffer.jpg'; 

const Living = () => {
  const livingCategories = [
    { label: "Sofa Sets", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=300" },
    { label: "Coffee Tables", image: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&q=80&w=300" },
    { label: "TV Units", image: "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?auto=format&fit=crop&q=80&w=300" },
    { label: "Wall Shelves", image: "https://images.unsplash.com/photo-1595514020180-27f2c6014605?auto=format&fit=crop&q=80&w=300" },
    { label: "Bookshelves", image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&q=80&w=300" },
    { label: "Lounge Chairs", image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&q=80&w=300" },
  ];

  return (
    <div>
      {/* Clean Banner Usage */}
      <CategoryBanner image={livingBannerImg} />

      {/* Category Grid */}
      <CategoryShowcase 
        title="Living Room Furniture" 
        description="When it comes to decorating any home, the living room furniture is usually the first thought that strikes every mind..."
        items={livingCategories}
      />
    </div>
  );
};

export default Living;