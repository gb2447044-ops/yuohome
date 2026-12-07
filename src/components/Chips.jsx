import React from 'react';

const Chips = () => {
  const categories = ["All", "Gaming", "Music", "Live", "News", "Sports", "Tech", "Anime"];
  return (
    <div className="flex gap-3 px-4 py-2 overflow-x-auto scrollbar-hide bg-yt-dark sticky top-[56px] z-40">
      {categories.map((cat, index) => (
        <button key={index} className={`px-3 py-1.5 rounded-lg text-sm whitespace-nowrap transition-colors ${index === 0 ? 'bg-white text-black font-bold' : 'bg-yt-gray text-white hover:bg-gray-700'}`}>
          {cat}
        </button>
      ))}
    </div>
  );
};
export default Chips;
