import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { longVideos, channels } from '../data/longVideos';
import VideoCard from '../components/VideoCard';
import { ArrowRight } from 'lucide-react';

const ChannelPage = () => {
  const { id } = useParams();
  const channel = channels.find(c => c.id === id);
  const channelVideos = longVideos.filter(v => v.channelId === id);

  if (!channel) return <div className="p-10 text-center text-white">Channel not found</div>;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="h-32 md:h-48 bg-gray-700 w-full"></div>
      
      <div className="px-4 md:px-6 py-4 flex flex-col md:flex-row items-center md:items-start gap-4">
        <div className="w-20 h-20 md:w-32 md:h-32 rounded-full overflow-hidden bg-gray-600 -mt-10 md:-mt-16 border-4 border-yt-dark">
          <img src={channel.thumbnail} alt={channel.name} className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 text-center md:text-left mt-2">
          <h1 className="text-2xl font-bold text-white">{channel.name}</h1>
          <p className="text-gray-400 text-sm">{channel.subscribers}</p>
          <button className="mt-3 bg-white text-black px-4 py-1.5 rounded-full font-bold text-sm hover:bg-gray-200">Subscribe</button>
        </div>
      </div>

      <div className="px-4 md:px-6 pb-6">
        <h2 className="text-lg font-bold text-white mb-4 border-b border-gray-800 pb-2">Videos</h2>
        {channelVideos.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {channelVideos.map(video => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        ) : (
          <p className="text-gray-400">No videos yet.</p>
        )}
      </div>
    </div>
  );
};
export default ChannelPage;
