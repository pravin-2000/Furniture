import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, User, Heart, ShoppingCart, Store } from 'lucide-react';
import AuthModal from './AuthModal';

const Navbar = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  
  const openAuthModal = (mode) => {
    setAuthMode(mode);
    setIsModalOpen(true);
  };

  // --- FULL MENU DATA RESTORED ---
  const menuItems = {
    Living: {
      columns: [
        { title: "Sofas", links: ["All Sofas", "Fabric Sofas", "Wooden Sofas", "3 Seater Sofas", "2 Seater Sofas", "1 Seater Sofas", "Sofa Sets", "L Shaped Sofas", "Chaise Loungers", "Divans"] },
        { title: "Sofa Cum Beds", links: ["All Sofa Cum Beds", "Wooden Sofa Cum Beds", "Fabric Sofa Cum Beds"] },
        { title: "Chairs", links: ["All Chairs", "Lounge Chairs", "Arm Chairs", "Wing Chairs", "Swing Chairs", "Rocking Chairs"] },
        { title: "Tables", links: ["All Tables", "Coffee Tables", "Coffee Table Sets", "Side Tables", "Nesting Tables", "Console Tables", "Laptop Tables"] },
        { title: "Storage", links: ["Bookshelves", "Chest of Drawers", "Cabinets & Sideboards", "Display Units", "Wall Shelves", "Shoe Racks"] }
      ],
      image: "https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&q=80&w=400",
      offer: "UP TO 55% OFF"
    },
    Bedroom: {
      columns: [
        { title: "Beds", links: ["All Beds", "King Size Beds", "Queen Size Beds", "Single Beds", "Hydraulic Storage Beds", "Upholstered Beds", "Poster Beds"] },
        { title: "Mattresses", links: ["All Mattresses", "King Size Mattress", "Queen Size Mattress", "Single Bed Mattress", "Orthopedic Mattress", "Latex Mattress"] },
        { title: "Wardrobes", links: ["All Wardrobes", "2 Door Wardrobes", "3 Door Wardrobes", "4 Door Wardrobes", "Sliding Door Wardrobes", "Wooden Wardrobes"] },
        { title: "Storage & Tables", links: ["Bedside Tables", "Chest of Drawers", "Dressing Tables", "Bedroom Benches", "Storage Chests"] }
      ],
      image: "https://images.unsplash.com/photo-1505693416388-b0346efee971?auto=format&fit=crop&q=80&w=400",
      offer: "FLAT 25% OFF"
    },
    Dining: {
      columns: [
        { title: "Dining Sets", links: ["2 Seater Dining Sets", "4 Seater Dining Sets", "6 Seater Dining Sets", "8 Seater Dining Sets", "Folding Dining Sets"] },
        { title: "Dining Tables", links: ["All Dining Tables", "Solid Wood Tables", "Glass Top Tables", "Extendable Tables"] },
        { title: "Dining Chairs", links: ["Wooden Chairs", "Upholstered Chairs", "Metal Chairs", "Dining Benches", "Stools"] },
        { title: "Storage", links: ["Crockery Units", "Kitchen Cabinets", "Sideboards", "Bar Cabinets", "Bar Trolleys"] }
      ],
      image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&q=80&w=400",
      offer: "UP TO 40% OFF"
    },
    "Study & Office": {
      columns: [
        { title: "Study Tables", links: ["All Study Tables", "Study Table with Storage", "Computer Tables", "Laptop Tables", "Corner Study Tables", "Writing Tables"] },
        { title: "Office Chairs", links: ["All Office Chairs", "High Back Chairs", "Mid Back Chairs", "Ergonomic Chairs", "Executive Chairs", "Visitor Chairs"] },
        { title: "Storage", links: ["File Cabinets", "Bookshelves", "Office Cabinets", "Wall Shelves"] },
        { title: "Office Furniture", links: ["Conference Tables", "Reception Tables", "Office Sofas", "Workstations"] }
      ],
      image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=400",
      offer: "Start @ ₹2,999"
    }
  };

  const navLinks = ["Sofas", "Living", "Bedroom", "Mattress", "Dining", "Storage", "Study & Office", "Outdoor", "Decor & Furnishing"];
  const profileMenuItems = ["My Profile", "My Orders", "My Wishlist", "Saved Address", "Wallet", "Track Order", "Help Desk"];

  const getCategoryPath = (name) => {
    return `/${name.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`;
  };

  return (
    <div className="bg-white sticky top-0 z-50 shadow-sm font-sans">
      
      {/* --- Main Header --- */}
      <div className="py-3 px-4 md:px-12 flex items-center justify-between bg-white relative z-50">
        <Link to="/" className="flex flex-col cursor-pointer">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-gray-900">
            Wooden <span className="text-orange-600">Street</span>
          </h1>
          <span className="text-[10px] md:text-xs text-gray-400 italic -mt-1 tracking-wider">Furniture... bonded with love</span>
        </Link>

        <div className="flex-1 mx-4 md:mx-12 max-w-2xl relative hidden md:block">
          <input 
            type="text" 
            placeholder="Search Products, Color & More..." 
            className="w-full border border-gray-300 rounded-sm py-2 px-4 text-sm focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 bg-gray-50"
          />
          <Search className="absolute right-3 top-2.5 text-gray-400 cursor-pointer hover:text-orange-600" size={18} />
        </div>

        <div className="flex gap-4 md:gap-6 items-center">
          <NavIcon icon={Store} label="Stores" />
          
          <div className="relative group z-50">
            <div className="h-full flex items-center">
               <NavIcon icon={User} label="Profile" />
            </div>
            <div className="absolute right-[-50px] md:right-0 top-full pt-2 hidden group-hover:block w-60">
                <div className="bg-white shadow-[0_4px_12px_rgba(0,0,0,0.15)] border border-gray-100 rounded-sm overflow-hidden">
                    <div className="p-4 border-b border-gray-100 text-center">
                        <button 
                          onClick={() => openAuthModal('login')} 
                          className="bg-[#333] hover:bg-black text-white text-xs font-bold uppercase w-full py-2.5 rounded-[2px] mb-2 tracking-wide transition-colors"
                        >
                            Sign In
                        </button>
                        <p className="text-[11px] text-gray-500">
                            New Customer? <span onClick={() => openAuthModal('register')} className="text-orange-600 font-semibold cursor-pointer hover:underline">Start Here</span>
                        </p>
                    </div>
                    <ul className="py-1">
                        {profileMenuItems.map((item, index) => (
                            <li key={index} className="px-5 py-2.5 text-xs text-gray-600 hover:bg-orange-50 hover:text-orange-600 cursor-pointer transition-colors">
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
          </div>

          <NavIcon icon={Heart} label="Wishlist" />
          <NavIcon icon={ShoppingCart} label="Cart" />
        </div>
      </div>

      {/* --- Mega Menu Navigation --- */}
      <div className="border-t border-b border-gray-200 bg-white relative">
        <div className="px-4 md:px-12">
          <ul className="flex justify-between items-center text-sm font-medium text-gray-700">
            {navLinks.map((category) => {
              const categoryPath = getCategoryPath(category);
              
              return (
                <li key={category} className="group py-3 cursor-pointer border-b-2 border-transparent hover:border-orange-600 transition-colors">
                  
                  {/* Category Link (Hover Trigger) */}
                  <Link 
                    to={categoryPath} 
                    className="group-hover:text-orange-600 block h-full w-full"
                  >
                    {category}
                  </Link>

                  {/* Dropdown Content */}
                  {menuItems[category] && (
                    <div className="absolute left-0 top-full w-full bg-white shadow-xl border-t border-gray-100 hidden group-hover:block transition-all duration-200 z-50 h-[450px]">
                      <div className="container mx-auto px-12 py-8 h-full">
                        <div className="flex h-full">
                          <div className="flex-1 grid grid-cols-4 gap-8 overflow-y-auto">
                            {menuItems[category].columns.map((col, idx) => (
                              <div key={idx} className="flex flex-col gap-2">
                                <h3 className="font-bold text-gray-900 mb-2 text-sm uppercase tracking-wide border-b pb-2 border-gray-100">
                                  {col.title}
                                </h3>
                                <ul className="space-y-1.5">
                                  {col.links.map((link, lIdx) => (
                                    <li key={lIdx}>
                                      <Link 
                                        to={`${categoryPath}/${getCategoryPath(link)}`}
                                        className="text-xs text-gray-500 hover:text-orange-600 hover:underline transition-colors block py-0.5"
                                      >
                                        {link}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                          
                          <div className="w-1/4 pl-8 border-l border-gray-100 flex flex-col justify-center bg-orange-50/30">
                             <div className="relative overflow-hidden rounded-lg group/img cursor-pointer h-64">
                               <img src={menuItems[category].image} alt={category} className="w-full h-full object-cover transition-transform duration-700 group-hover/img:scale-110" />
                               <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6 text-white">
                                 <h4 className="font-serif text-xl mb-1">Crafting Your Cozy Corner</h4>
                                 <p className="text-xs opacity-90 mb-3">With Our {category} Collection</p>
                                 <span className="bg-orange-600 text-white text-xs font-bold py-1 px-3 rounded w-max">{menuItems[category].offer}</span>
                               </div>
                             </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
            <li className="text-orange-600 font-bold cursor-pointer py-3">WS Luxe</li>
          </ul>
        </div>
      </div>

      <AuthModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} initialMode={authMode} />
    </div>
  );
};

const NavIcon = ({ icon: Icon, label }) => (
  <div className="flex flex-col items-center cursor-pointer group text-gray-600 hover:text-orange-600 transition-colors">
    <Icon size={20} strokeWidth={1.5} />
    <span className="text-[10px] mt-1 font-medium hidden md:block">{label}</span>
  </div>
);

export default Navbar;