import React from 'react';
import { Link } from 'react-router-dom';
import { shortVideos } from '../data/shortVideos';
import { MoreVertical } from 'lucide-react';

const ShortsRow = () => {
  return (
    <div className="px-4 py-4 my-2 border-y border-gray-800 md:border-none">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-red-600 font-bold text-xl">▶</span>
        <h2 className="text-white font-bold text-lg">Shorts</h2>
        <MoreVertical className="text-gray-400 ml-auto" size={20} />
      </div>
      <div className="flex gap-2 overflow-x-auto scrollbar-hide">
        {shortVideos.map((short) => (
          <Link to="/shorts" key={short.id} className="flex-shrink-0 w-40">
            <div className="relative rounded-xl overflow-hidden aspect-[9/16] bg-yt-gray mb-2">
              <img src={short.thumbnail} alt={short.title} className="w-full h-full object-cover" />
              <div className="absolute bottom-2 left-2 text-white text-xs font-bold text-shadow">{short.title}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
export default ShortsRow;
