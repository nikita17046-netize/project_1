import React from 'react'
import Cards from '/components/card' 
import Sixcard from "./all_card/Sixcard";
import Twocard from "./all_card/Twocard";
import Nike from "./all_card/Nike"; 
import Icecream from "./all_card/Icecream";

const App = () => {
  const data = [
    {
      "photo": "https://randomuser.me/api/portraits/men/1.jpg",
      "name": "Aarav Sharma",
      "username": "aarav_dev",
      "bio": "Frontend developer & UI lover.",
      "points": 1250,
      "friends": 340,
      "joinedAt": "March 2023"
    },
    {
      "photo": "https://randomuser.me/api/portraits/women/2.jpg",
      "name": "Diya Patel",
      "username": "diya_design",
      "bio": "Creative designer and photographer.",
      "points": 980,
      "friends": 275,
      "joinedAt": "July 2022"
    },
    {
      "photo": "https://randomuser.me/api/portraits/men/3.jpg",
      "name": "Rohan Mehta",
      "username": "rohan_codes",
      "bio": "Full stack developer building cool apps.",
      "points": 1520,
      "friends": 410,
      "joinedAt": "January 2024"
    },
    {
      "photo": "https://randomuser.me/api/portraits/women/4.jpg",
      "name": "Ananya Gupta",
      "username": "ananya.art",
      "bio": "Digital artist & illustrator.",
      "points": 870,
      "friends": 198,
      "joinedAt": "May 2023"
    },
    {
      "photo": "https://randomuser.me/api/portraits/men/5.jpg",
      "name": "Karan Singh",
      "username": "karan_travels",
      "bio": "Travel blogger exploring the world.",
      "points": 1100,
      "friends": 320,
      "joinedAt": "September 2021"
    },
    {
      "photo": "https://randomuser.me/api/portraits/women/6.jpg",
      "name": "Neha Verma",
      "username": "neha_fit",
      "bio": "Fitness coach and healthy lifestyle promoter.",
      "points": 1340,
      "friends": 450,
      "joinedAt": "December 2022"
    },
    {
      "photo": "https://randomuser.me/api/portraits/men/7.jpg",
      "name": "Vikram Joshi",
      "username": "vikram_tech",
      "bio": "Tech enthusiast and gadget reviewer.",
      "points": 920,
      "friends": 260,
      "joinedAt": "April 2023"
    },
    {
      "photo": "https://randomuser.me/api/portraits/women/8.jpg",
      "name": "Priya Shah",
      "username": "priya_writer",
      "bio": "Story writer and blogger.",
      "points": 760,
      "friends": 180,
      "joinedAt": "August 2024"
    },
    {
      "photo": "https://randomuser.me/api/portraits/men/9.jpg",
      "name": "Aditya Rao",
      "username": "aditya_gamer",
      "bio": "Gamer | Streaming daily.",
      "points": 1450,
      "friends": 500,
      "joinedAt": "February 2022"
    },
    {
      "photo": "https://randomuser.me/api/portraits/women/10.jpg",
      "name": "Sneha Kulkarni",
      "username": "sneha_music",
      "bio": "Singer and music lover.",
      "points": 890,
      "friends": 210,
      "joinedAt": "June 2023"
    }
  ];

  return (
    <div className="App overflow-x-hidden bg-gray-50">
      
      {/* 1. Icecream Section - Sabse Upar */}
      <div className="py-16 bg-[#fffcf5]">
        <h1 className="text-center text-3xl font-bold mb-5 text-orange-400">Ice Cream Shop</h1>
        <Icecream />
      </div>

      <hr className="border-gray-200" />

      {/* 2. Nike Premium Section */}
      <div className="py-16">
        <h1 className="text-center text-3xl font-bold mb-5">Nike Premium Collection</h1>
        <Nike />
      </div>

      {/* 3. Glassmorphism Two Cards Section */}
      <div className="py-16 bg-white shadow-inner">
        <h1 className="text-center text-3xl font-bold mb-10">Glassmorphism Designs</h1>
        <Twocard />
      </div>

      {/* 4. Job Board Six Cards Section */}
      <div className="py-16 bg-gray-100">
        <h1 className="text-center text-3xl font-bold mb-10">Current Job Openings</h1>
        <Sixcard />
      </div>

      {/* 5. User List Section (Purana Data) */}
      <div className="py-16 bg-white">
        <h1 className="text-center text-3xl font-bold mb-10 text-gray-800">Community Members</h1>
        <section className="flex flex-wrap justify-center gap-8 p-10">
          {data.map(function (user, index) {
            return <Cards key={index} data={user} />;
          })}
        </section>
      </div>
      
    </div>
  )
};

export default App;