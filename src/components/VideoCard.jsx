import React from 'react';
import { Link } from 'react-router-dom';
import { MoreVertical } from 'lucide-react';

const VideoCard = ({ video }) => {
  return (
    <div className="flex flex-col w-full mb-4 cursor-pointer group">
      <Link to={`/watch/${video.id}`} className="relative rounded-xl overflow-hidden w-full bg-yt-gray" style={{ aspectRatio: '16/9' }}>
        <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200" />
        <span className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1 rounded font-medium">{video.duration}</span>
      </Link>
      <div className="flex mt-3 gap-3 items-start">
        <Link to={`/channel/${video.channelId}`}>
          <div className="w-9 h-9 rounded-full bg-gray-600 flex-shrink-0 overflow-hidden">
            <img src={`https://picsum.photos/seed/${video.channelId}/100/100`} alt={video.channel} className="w-full h-full object-cover" />
          </div>
        </Link>
        <div className="flex-1">
          <Link to={`/watch/${video.id}`}>
            <h3 className="text-white font-medium text-[15px] leading-tight line-clamp-2 hover:text-gray-300">{video.title}</h3>
          </Link>
          <Link to={`/channel/${video.channelId}`}>
            <p className="text-gray-400 text-xs mt-1 hover:text-white">{video.channel}</p>
          </Link>
          <p className="text-gray-400 text-xs">{video.views} views • {video.time}</p>
        </div>
        <button className="text-gray-400 flex-shrink-0"><MoreVertical size={20} /></button>
      </div>
    </div>
  );
};
export default VideoCard;
