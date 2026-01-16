import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react';
import Qrologo from "../assets/images/Qro-logo.webp"
import Ukcert from "../assets/images/Ukcert-logo.webp"


const Footer = () => {
  return (
    <footer className="bg-gray-50 pt-16 pb-8 border-t border-gray-200 mt-12 text-sm">
      <div className="container mx-auto px-4 md:px-12">
        
        {/* Top Section: Links */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12 text-gray-600">
          
          {/* Column 1 */}
          <div>
            <h4 className="font-bold text-gray-900 mb-4 uppercase text-xs tracking-wider">Our Company</h4>
            <ul className="space-y-2 text-xs">
              <li className="hover:text-orange-600 cursor-pointer">About Us</li>
              <li className="hover:text-orange-600 cursor-pointer">Career</li>
              <li className="hover:text-orange-600 cursor-pointer">Media</li>
              <li className="hover:text-orange-600 cursor-pointer">Blog</li>
              <li className="hover:text-orange-600 cursor-pointer">Our Stores</li>
              <li className="hover:text-orange-600 cursor-pointer">Customer Stories</li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <h4 className="font-bold text-gray-900 mb-4 uppercase text-xs tracking-wider">Useful Links</h4>
            <ul className="space-y-2 text-xs">
              <li className="hover:text-orange-600 cursor-pointer">Custom Furniture</li>
              <li className="hover:text-orange-600 cursor-pointer">Hotel Furniture</li>
              <li className="hover:text-orange-600 cursor-pointer">Delivery Location</li>
              <li className="hover:text-orange-600 cursor-pointer">Sitemap</li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h4 className="font-bold text-gray-900 mb-4 uppercase text-xs tracking-wider">Shop By Room</h4>
            <ul className="space-y-2 text-xs">
              <li className="hover:text-orange-600 cursor-pointer">Living Room</li>
              <li className="hover:text-orange-600 cursor-pointer">Bedroom</li>
              <li className="hover:text-orange-600 cursor-pointer">Dining Room</li>
              <li className="hover:text-orange-600 cursor-pointer">Kids Room</li>
              <li className="hover:text-orange-600 cursor-pointer">Modular Kitchen Designs</li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h4 className="font-bold text-gray-900 mb-4 uppercase text-xs tracking-wider">Partners</h4>
            <ul className="space-y-2 text-xs mb-6">
              <li className="hover:text-orange-600 cursor-pointer">Become a Franchise</li>
              <li className="hover:text-orange-600 cursor-pointer">Sell on WoodenStreet</li>
            </ul>

            <h4 className="font-bold text-gray-900 mb-4 uppercase text-xs tracking-wider">Trusted By</h4>
            <div className="flex gap-2">
               {/* Placeholders for certification logos */}
               <div className="w-8 h-8  rounded-full">
                <img src={Qrologo} alt='Qro-logo'></img>
               </div>
               <div className="w-8 h-8  rounded-full">
                <img src={Ukcert} alt='Ukcert-logo'></img>
               </div>
            </div>
          </div>

          {/* Column 5 */}
          <div>
            <h4 className="font-bold text-gray-900 mb-4 uppercase text-xs tracking-wider">Need Help</h4>
            <ul className="space-y-2 text-xs mb-6">
              <li className="hover:text-orange-600 cursor-pointer">Help Center</li>
              <li className="hover:text-orange-600 cursor-pointer">Contact Us</li>
              <li className="hover:text-orange-600 cursor-pointer">Track your order</li>
              <li className="hover:text-orange-600 cursor-pointer">Ask an Expert</li>
            </ul>
            
            <div className="flex gap-3 text-gray-600">
               <Instagram size={18} className="hover:text-orange-600 cursor-pointer" />
               <Facebook size={18} className="hover:text-orange-600 cursor-pointer" />
               <Twitter size={18} className="hover:text-orange-600 cursor-pointer" />
               <Linkedin size={18} className="hover:text-orange-600 cursor-pointer" />
               <Youtube size={18} className="hover:text-orange-600 cursor-pointer" />
            </div>
          </div>
        </div>

        {/* Middle Section: Payment & App */}
        <div className="border-t border-gray-200 pt-8 pb-8">
           <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <div>
                 <h5 className="font-bold text-xs mb-2">We accept</h5>
                 <div className="flex gap-2">
                    {/* CSS Badge Placeholders for Cards */}
                    <span className="bg-blue-900 text-white text-[10px] px-2 py-1 font-bold rounded">VISA</span>
                    <span className="bg-red-600 text-white text-[10px] px-2 py-1 font-bold rounded">MasterCard</span>
                    <span className="bg-blue-600 text-white text-[10px] px-2 py-1 font-bold rounded">Maestro</span>
                    <span className="bg-blue-400 text-white text-[10px] px-2 py-1 font-bold rounded">Amex</span>
                    <span className="bg-orange-500 text-white text-[10px] px-2 py-1 font-bold rounded">RuPay</span>
                 </div>
              </div>
              
              <div>
                 <h5 className="font-bold text-xs mb-2">Download App</h5>
                 <div className="flex gap-2">
                    <button className="bg-black text-white text-[10px] px-3 py-1.5 rounded flex items-center gap-1">
                       <span className="text-xl"></span> App Store
                    </button>
                    <button className="bg-black text-white text-[10px] px-3 py-1.5 rounded flex items-center gap-1">
                       <span className="text-sm">▶</span> Google Play
                    </button>
                 </div>
              </div>
           </div>
        </div>

        {/* Bottom Copyright */}
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-start text-[10px] text-gray-500">
           <div className="mb-4 md:mb-0">
              <h2 className="text-xl font-bold text-gray-800 mb-1">Wooden Street</h2>
              <p>© 2015-2026 Woodenstreet.com. All rights reserved.</p>
              <p>The Woodenstreet Furnitures Private Limited</p>
           </div>
           
           <div className="flex flex-col md:items-end gap-1">
              <div className="flex gap-2 mb-2">
                 <span>Terms of Use</span> | <span>Security</span> | <span>Return & Refund</span> | <span>Payment Policy</span> | <span>Grievance Cell</span>
              </div>
              <p>Registered Office: The Woodenstreet Furniture's Pvt.Ltd.-101-104, Luhadia Tower,</p>
              <p>Ashok Marg, C Scheme, Jaipur-302001.</p>
              <p>Corporate Identity Number: U36100RJ2015PTC047992</p>
           </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;