import React from 'react';

const CardData = [
  {
    id: 1,
    type: "image-bg",
    badge: "New-Instagram Reels Creator",
    title: "Craft Your",
    italicTitle: "Imaginary Escape",
    desc: "The leading AI art generation and image editing tool with 3.5B+ creations.",
    bgImage: "https://img.freepik.com/premium-photo/tranquil-spring-meadow_605022-128479.jpg",
  },
  {
    id: 2,
    type: "solid-bg",
    badge: "New-Instagram Reels Creator",
    title: "Craft Your",
    italicTitle: "Imaginary Escape",
    desc: "The leading AI art generation and image editing tool with 3.5B+ creations.",
    topImage: "https://img.freepik.com/premium-photo/tranquil-spring-meadow_605022-128479.jpg",
  }
];

export default function Twocard() {
  return (
    // Background ko thoda light cream rakha hai jaisa screenshot mein hai
    <div className="flex flex-wrap items-center justify-center py-20 gap-10 bg-[#f8f6f2] font-sans">
      {CardData.map((card) => (
        <div 
          key={card.id}
          // Width aur Height mein brackets [] add kiye hain
          className="relative w-[300px] h-[450px] rounded-[3rem] overflow-hidden shadow-2xl border-[10px] border-white transition-all duration-500 hover:scale-105 bg-white"
        >
          {/* --- Card 1: Full Image Background --- */}
          {card.type === "image-bg" && (
            <div className="relative h-full w-full">
              <img src={card.bgImage} className="absolute inset-0 w-full h-full object-cover" alt="background" />
              <div className="absolute inset-0 bg-black/10" /> 
              
              <div className="relative z-10 p-6 h-full flex flex-col">
                <Badge text={card.badge} />
                <div className="mt-8 text-left">
                  <h2 className="text-[26px] font-bold leading-[1.1] text-gray-900">{card.title}</h2>
                  <h2 className="text-[26px] italic font-serif text-gray-800 leading-[1.1]">{card.italicTitle}</h2>
                  <p className="mt-4 text-[11px] text-gray-800 font-bold leading-relaxed pr-4">{card.desc}</p>
                </div>
                <div className="mt-auto">
                   <GenerateButton />
                </div>
              </div>
            </div>
          )}

          {/* --- Card 2: Green Solid Background --- */}
          {card.type === "solid-bg" && (
            <div className="h-full w-full bg-[#a3d64c] flex flex-col">
              {/* Image Section height set to 42% for better balance */}
              <div className="h-[42%] w-full p-2">
                <div className="relative h-full w-full rounded-[2.5rem] overflow-hidden">
                    <img src={card.topImage} className="w-full h-full object-cover" alt="top illustration" />
                    <div className="absolute top-3 left-3">
                        <Badge text={card.badge} isSmall />
                    </div>
                </div>
              </div>
              
              {/* Bottom Content Section */}
              <div className="p-6 pt-3 flex flex-col flex-1">
                <div className="text-left">
                  <h2 className="text-[26px] font-bold leading-[1.1] text-white">{card.title}</h2>
                  <h2 className="text-[26px] italic font-serif text-white/95 leading-[1.1]">{card.italicTitle}</h2>
                  <p className="mt-4 text-[11px] text-white/90 font-medium leading-relaxed pr-2">{card.desc}</p>
                </div>
                <div className="mt-auto">
                   <GenerateButton />
                </div>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

const Badge = ({ text, isSmall }) => (
  <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full w-fit border border-white/50 shadow-sm">
    <div className="w-1.5 h-1.5 rounded-full bg-[#b5e600]" />
    <span className={`font-bold text-gray-800 ${isSmall ? 'text-[8px]' : 'text-[9px]'}`}>{text}</span>
  </div>
);

const GenerateButton = () => (
  <button className="w-full py-4 rounded-2xl bg-[#d9f94c] text-gray-900 font-black text-[16px] shadow-lg hover:brightness-105 active:scale-95 transition-all">
    Generate Image
  </button>
);