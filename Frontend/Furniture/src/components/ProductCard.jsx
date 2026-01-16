import React from 'react';
import { Heart, Star } from 'lucide-react';

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white border border-gray-100 rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group relative">
      {/* Product Image */}
      <div className="relative h-64 overflow-hidden bg-gray-100">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Badges */}
        {product.isBestSeller && (
          <div className="absolute top-0 left-0 bg-orange-500 text-white text-[10px] font-bold px-3 py-1 uppercase tracking-wider">
            Best Seller
          </div>
        )}
        
        {/* Wishlist Icon */}
        <button className="absolute top-3 right-3 p-2 bg-white/80 rounded-full hover:bg-white hover:text-red-500 transition-colors shadow-sm">
          <Heart size={16} />
        </button>
      </div>

      {/* Product Details */}
      <div className="p-4">
        <h3 className="text-sm font-medium text-gray-800 line-clamp-2 min-h-[40px] leading-relaxed">
          {product.name}
        </h3>
        <p className="text-xs text-gray-500 mt-1">By Wooden Street</p>
        
        {/* Rating */}
        <div className="flex items-center gap-1 mt-2 mb-3">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={12} fill={i < 4 ? "currentColor" : "none"} />
            ))}
          </div>
          <span className="text-xs text-gray-400">({product.reviews})</span>
        </div>

        {/* Price Section */}
        <div className="border-t border-gray-100 pt-3">
          {product.limitedDeal && (
            <span className="text-[10px] font-bold text-red-500 uppercase block mb-1">
              Limited-Time Deal
            </span>
          )}
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-gray-900">₹{product.price.toLocaleString()}</span>
            <span className="text-xs text-gray-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
            <span className="text-xs font-bold text-green-600">{product.discount}% Off</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;