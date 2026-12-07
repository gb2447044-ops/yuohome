import React from 'react';
import { Link } from 'react-router-dom';
import VideoCard from '../components/VideoCard';
import Chips from '../components/Chips';
import ShortsRow from '../components/ShortsRow';
import { longVideos } from '../data/longVideos';
import { ArrowUpRight } from 'lucide-react';

const Home = () => {
  const bannerVideo = longVideos[0];
  const regularVideos = longVideos.slice(1);

  return (
    <div>
      <Chips />
      <div className="p-4 md:p-6 max-w-7xl mx-auto">
        {bannerVideo && (
          <Link to={`/watch/${bannerVideo.id}`} className="block relative rounded-xl overflow-hidden aspect-video mb-6 group max-h-[400px]">
            <img src={bannerVideo.thumbnail} alt="Banner" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-6">
              <h2 className="text-white font-bold text-xl md:text-2xl">{bannerVideo.title}</h2>
              <div className="flex items-center justify-between mt-2">
                <p className="text-gray-300 text-sm">{bannerVideo.channel} • {bannerVideo.views} views</p>
                <div className="bg-white/20 p-2 rounded-full"><ArrowUpRight className="text-white" size={24} /></div>
              </div>
            </div>
          </Link>
        )}
        <ShortsRow />
        {/* الشبكة المتجاوبة */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 mt-4">
          {regularVideos.map((video) => <VideoCard key={video.id} video={video} />)}
        </div>
      </div>
    </div>
  );
};
export default Home;
