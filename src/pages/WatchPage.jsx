import React, { useEffect, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import videojs from 'video.js';
import 'video.js/dist/video-js.css';
import { longVideos } from '../data/longVideos';
import { ArrowRight, ThumbsUp, ThumbsDown, Share2, Save } from 'lucide-react';

const WatchPage = () => {
  const { id } = useParams();
  const videoRef = useRef(null);
  const playerRef = useRef(null);
  const [liked, setLiked] = useState(false);
  const video = longVideos.find(v => v.id === id);

  useEffect(() => {
    if (!playerRef.current && videoRef.current && video) {
      const videoElement = document.createElement("video-js");
      videoElement.classList.add('vjs-big-play-centered');
      videoRef.current.appendChild(videoElement);
      playerRef.current = videojs(videoElement, {
        controls: true, autoplay: false, preload: 'auto', fluid: true,
        sources: [{ src: video.videoUrl, type: 'video/mp4' }]
      });
    }
    return () => {
      if (playerRef.current) { playerRef.current.dispose(); playerRef.current = null; }
    };
  }, [video]);

  if (!video) return <div className="p-10 text-center text-white">Video not found</div>;

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto">
      <Link to="/" className="flex items-center gap-2 text-gray-400 hover:text-white mb-4"><ArrowRight size={20} /> Back to Home</Link>
      
      <div className="rounded-xl overflow-hidden bg-black aspect-video mb-4" ref={videoRef}></div>
      
      <h1 className="text-xl font-bold text-white mb-2">{video.title}</h1>
      
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-800 pb-4 mb-4">
        <div className="flex items-center gap-3">
          <Link to={`/channel/${video.channelId}`}>
            <div className="w-10 h-10 rounded-full bg-gray-600 overflow-hidden">
               <img src={`https://picsum.photos/seed/${video.channelId}/100/100`} alt={video.channel} />
            </div>
          </Link>
          <div>
            <Link to={`/channel/${video.channelId}`} className="text-white font-bold text-sm hover:text-gray-300 block">{video.channel}</Link>
            <p className="text-gray-400 text-xs">{video.views} views</p>
          </div>
          <button className="bg-white text-black px-4 py-1.5 rounded-full font-bold text-sm ml-2">Subscribe</button>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex bg-yt-gray rounded-full overflow-hidden">
            <button onClick={() => setLiked(!liked)} className={`flex items-center gap-2 px-4 py-2 hover:bg-gray-700 transition ${liked ? 'text-blue-500' : 'text-white'}`}>
              <ThumbsUp size={18} /> {liked ? 'Liked' : 'Like'}
            </button>
            <div className="w-px bg-gray-600 my-2"></div>
            <button className="px-4 py-2 hover:bg-gray-700 transition text-white"><ThumbsDown size={18} /></button>
          </div>
          <button className="flex items-center gap-2 bg-yt-gray px-4 py-2 rounded-full hover:bg-gray-700 text-white text-sm"><Share2 size={18} /> Share</button>
          <button className="flex items-center gap-2 bg-yt-gray px-4 py-2 rounded-full hover:bg-gray-700 text-white text-sm"><Save size={18} /> Save</button>
        </div>
      </div>

      <div className="bg-yt-gray p-4 rounded-xl text-gray-300 text-sm mb-6">
        <p className="font-bold text-white mb-2">Description</p>
        <p>This is a sample video description. You can add a real description later when connecting a database.</p>
      </div>

      <div>
        <h2 className="text-white font-bold mb-3">Comments</h2>
        <div className="flex gap-3 mb-4">
          <div className="w-8 h-8 rounded-full bg-gray-500 flex-shrink-0"></div>
          <input type="text" placeholder="Add a comment..." className="w-full bg-transparent border-b border-gray-600 focus:border-white outline-none text-white pb-1 text-sm" />
        </div>
        <p className="text-gray-500 text-sm">No comments yet. Be the first to comment!</p>
      </div>
    </div>
  );
};
export default WatchPage;
