import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const AuthModal = ({ isOpen, onClose, initialMode = 'login' }) => {
  const [mode, setMode] = useState(initialMode);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setMode(initialMode);
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen, initialMode]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-4xl flex overflow-hidden relative">
        
        {/* Close Button */}
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-black z-10">
          <X size={24} />
        </button>

        {/* LEFT: Image Banner */}
        <div className="w-1/2 hidden md:block bg-[#fcf5f2] relative">
          <img 
            src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800" 
            alt="Sale" 
            className="w-full h-full object-cover mix-blend-multiply opacity-90"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 bg-gradient-to-t from-black/60 to-transparent">
             <h2 className="text-4xl font-serif font-bold text-white mb-2">REPUBLIC <br/> <span className="text-orange-500">DAY</span> Sale</h2>
             <span className="bg-white text-orange-600 text-xs font-bold px-3 py-1 mt-4 rounded-full uppercase">Up to 50% Off</span>
          </div>
        </div>

        {/* RIGHT: Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12 bg-white flex flex-col justify-center">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900">{mode === 'login' ? 'Login' : 'Register'}</h2>
            <p className="text-xs text-gray-500 mt-1">
              {mode === 'login' ? 'Track your order, create wishlist & more' : 'Get exclusive discounts, newsletters and more'}
            </p>
          </div>

          {mode === 'login' ? (
            <div className="space-y-4">
              <input type="text" placeholder="Email ID/ Mobile No" className="w-full border border-gray-300 rounded px-4 py-3 text-sm focus:border-orange-500 outline-none" />
              <div className="relative">
                <input type={showPassword ? "text" : "password"} placeholder="Password" className="w-full border border-gray-300 rounded px-4 py-3 text-sm focus:border-orange-500 outline-none" />
                <button onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-3 text-gray-400 text-xs font-bold uppercase hover:text-orange-600">
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              <button className="w-full bg-orange-600 text-white font-bold py-3 rounded text-sm uppercase hover:bg-orange-700 transition">Log In</button>
              <div className="text-center text-xs text-gray-500">
                New to Woodenstreet? <span onClick={() => setMode('register')} className="text-orange-600 font-bold cursor-pointer hover:underline">Register Here</span>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <input type="text" placeholder="Mobile No.*" className="w-full border border-gray-300 rounded px-4 py-3 text-sm focus:border-orange-500 outline-none" />
              <input type="text" placeholder="Pin Code*" className="w-full border border-gray-300 rounded px-4 py-3 text-sm focus:border-orange-500 outline-none" />
              <button className="w-full bg-orange-600 text-white font-bold py-3 rounded text-sm uppercase hover:bg-orange-700 transition">Continue</button>
              <div className="text-center text-xs text-gray-500">
                Already have an account? <span onClick={() => setMode('login')} className="text-orange-600 font-bold cursor-pointer hover:underline">Sign in</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthModal;