import React from 'react';
import { FiArrowUpRight } from "react-icons/fi"; 

const NikeCard = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-6 font-sans">
      {/* Container width/height fix aur shadow refinement */}
      <div className="w-[340px] h-[550px] bg-white rounded-[2.8rem] p-4 shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-gray-100 flex flex-col">
        
        {/* Image Section - Using the specific link provided */}
        <div className="relative w-full h-[320px] rounded-[2.2rem] overflow-hidden flex-shrink-0">
          <img 
            src="https://assets.bizclikmedia.net/1336/8600470c555564dd8f6e5a100272a73a:8aaa2663b9085374dec45e8c9cf0f74a/nike-gf9f9810bf-1920.jpg" 
            alt="Nike Airforce 1" 
            className="w-full h-full object-cover"
          />
          
          {/* Top Badges - Refined position and blur */}
          <div className="absolute top-4 left-4">
            <span className="text-white/90 text-[10px] font-bold bg-black/30 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10">
              Best Seller
            </span>
          </div>
          
          {/* Nike Circle Logo */}
          <div className="absolute top-4 right-4 bg-white w-10 h-10 rounded-full shadow-lg flex items-center justify-center">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg" 
              alt="Nike Logo" 
              className="w-6"
            />
          </div>

          {/* Carousel Dots - Matching screenshot positions */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
            <div className="w-2 h-2 rounded-full bg-white"></div>
            <div className="w-2 h-2 rounded-full bg-white/40"></div>
            <div className="w-2 h-2 rounded-full bg-white/40"></div>
            <div className="w-2 h-2 rounded-full bg-white/40"></div>
          </div>
        </div>

        {/* Content Section - Refined typography */}
        <div className="mt-6 px-2 flex flex-col flex-grow">
          <h2 className="text-[24px] font-bold text-gray-900 leading-tight">
            Nike Airforce 1 Premium
          </h2>
          <p className="text-gray-400 text-sm font-medium mt-1">
            Own the Airforce
          </p>
          
          <p className="text-gray-400 text-[12px] leading-relaxed mt-4 font-medium max-w-[95%]">
            Step back into classic hoops style with a durable leather. This premium iteration brings refined textures.
          </p>

          {/* Footer Section */}
          <div className="mt-auto flex items-center justify-between pb-3">
            <div className="bg-[#f2f2f2] px-6 py-3 rounded-2xl border border-gray-100">
              <span className="text-gray-900 font-bold text-[18px] tracking-tight">$111</span>
            </div>
            
            <button className="bg-black text-white pl-6 pr-3 py-3 rounded-full flex items-center gap-3 font-bold hover:brightness-110 transition-all active:scale-95 shadow-md">
              <span className="text-[13px] font-extrabold uppercase tracking-tight">Buy Now</span>
              <div className="bg-white rounded-full w-7 h-7 flex items-center justify-center">
                <FiArrowUpRight className="text-black text-sm" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NikeCard;