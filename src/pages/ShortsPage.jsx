import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Mousewheel } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/mousewheel';
import { shortVideos } from '../data/shortVideos';
import { ThumbsUp, MessageCircle, Share2 } from 'lucide-react';

const ShortsPage = () => {
  return (
    <div className="h-[calc(100vh-120px)] bg-black flex justify-center">
      <Swiper direction="vertical" modules={[Mousewheel]} mousewheel={true} className="w-full max-w-md h-full">
        {shortVideos.map((short) => (
          <SwiperSlide key={short.id}>
            <div className="relative w-full h-full flex items-center justify-center bg-black">
              <video src={short.videoUrl} className="w-full h-full object-cover" loop playsInline controls />
              <div className="absolute bottom-10 left-4 text-white z-10">
                <p className="font-bold text-lg">{short.channel}</p>
                <p className="text-sm">{short.title}</p>
              </div>
              <div className="absolute bottom-10 right-4 flex flex-col gap-4 text-white z-10">
                <button className="flex flex-col items-center"><ThumbsUp /><span className="text-xs">12K</span></button>
                <button className="flex flex-col items-center"><MessageCircle /><span className="text-xs">340</span></button>
                <button className="flex flex-col items-center"><Share2 /><span className="text-xs">??????</span></button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};
export default ShortsPage;
