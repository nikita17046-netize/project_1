import React from 'react';

const Icecream = () => {
  return (
    <div className="flex items-center justify-center min-h-[600px] bg-[#fffcf5] p-10 font-sans">
      {/* Main Card Container with soft orange shadow */}
      <div className="w-[360px] bg-white rounded-[2.5rem] overflow-hidden shadow-[0_25px_60px_rgba(255,165,0,0.18)] border border-white transition-all hover:scale-[1.02] duration-500">
        
        {/* Image Section (Updated with your Link) */}
        <div className="h-[280px] w-full overflow-hidden flex items-center justify-center bg-[#fdf2e9]">
          <img 
            src="https://i.scdn.co/image/ab67616d00001e0262135a5cc5530d7ccf385380" // Aapka link yahan add kiya hai
            alt="Vanilla Ice Cream" 
            className="w-full h-full object-contain"
          />
        </div>

        {/* Content Section */}
        <div className="p-9 pt-7">
          <h2 className="text-3xl font-bold text-gray-800 tracking-tight">Vanilla ice cream</h2>
          
          {/* Main Tags Section */}
          <div className="flex gap-2.5 mt-3.5 flex-wrap">
            <span className="text-[11px] text-gray-400 font-semibold px-3 py-1.5 rounded-full border border-gray-100 bg-gray-50/50">Vegan</span>
            <span className="text-[11px] text-gray-400 font-semibold px-3 py-1.5 rounded-full border border-gray-100 bg-gray-50/50">Gluten free</span>
            <span className="text-[11px] text-gray-400 font-semibold px-3 py-1.5 rounded-full border border-gray-100 bg-gray-50/50">Organic</span>
          </div>

          <p className="text-gray-400 text-[13px] mt-6 leading-relaxed font-medium">
            Lorem ipsum dolor sit amet consectetur. <br /> Adipiscing elit sed do eiusmod tempor.
          </p>

          {/* Toppings Section */}
          <div className="mt-5 border-t border-gray-100 pt-5">
             <div className="flex items-center gap-3">
               <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider">Toppings</span>
               <span className="text-[11px] text-orange-600 font-bold px-3 py-1.5 rounded-full border border-orange-200 bg-orange-50">Choco chips</span>
               <span className="text-[11px] text-gray-400 font-medium px-3 py-1.5 rounded-full border border-gray-100">Nuts</span>
             </div>
          </div>

          {/* Footer Section (Price & Button) */}
          <div className="mt-9 flex items-center justify-between gap-4 pb-2">
            <div>
              <span className="text-2xl font-black text-orange-400">$10.00</span>
              <p className="text-[10px] text-gray-400 font-bold tracking-tight">+$2 delivery</p>
            </div>
            
            <button className="bg-gradient-to-r from-[#ffae33] to-[#ffda66] text-white px-9 py-3.5 rounded-full font-bold text-sm shadow-xl shadow-orange-100 hover:brightness-110 active:scale-95 transition-all duration-300 flex items-center gap-2">
              Add to cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Icecream;