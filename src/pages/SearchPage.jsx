import React from 'react';
import { useLocation } from 'react-router-dom';
import { longVideos } from '../data/longVideos';
import VideoCard from '../components/VideoCard';

const SearchPage = () => {
  const location = useLocation();
  const query = new URLSearchParams(location.search).get('q') || '';
  
  const results = longVideos.filter(v => 
    v.title.toLowerCase().includes(query.toLowerCase()) || 
    v.channel.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto">
      <h1 className="text-white text-lg mb-4">Search results for: <span className="text-red-500">{query}</span></h1>
      {results.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {results.map(video => <VideoCard key={video.id} video={video} />)}
        </div>
      ) : (
        <p className="text-gray-400">No results found.</p>
      )}
    </div>
  );
};
export default SearchPage;
