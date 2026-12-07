import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import Home from './pages/Home';
import WatchPage from './pages/WatchPage';
import ShortsPage from './pages/ShortsPage';
import UploadPage from './pages/UploadPage';
import ChannelPage from './pages/ChannelPage';
import SearchPage from './pages/SearchPage';
import { Home as HomeIcon, Clapperboard, PlusSquare, Users, Library, Menu, Search, Bell } from 'lucide-react';

const BottomNav = () => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path ? "text-white" : "text-gray-400";
  return (
    <div className="fixed bottom-0 w-full bg-yt-dark border-t border-gray-800 h-14 flex justify-around items-center z-50">
      <Link to="/" className={`flex flex-col items-center ${isActive('/')}`}><HomeIcon size={22} /><span className="text-[10px] mt-0.5">Home</span></Link>
      <Link to="/shorts" className={`flex flex-col items-center ${isActive('/shorts')}`}><Clapperboard size={22} /><span className="text-[10px] mt-0.5">Shorts</span></Link>
      <Link to="/upload" className={`flex flex-col items-center ${isActive('/upload')}`}><PlusSquare size={26} /><span className="text-[10px] mt-0.5">Add</span></Link>
      <Link to="/subscriptions" className={`flex flex-col items-center ${isActive('/subscriptions')}`}><Users size={22} /><span className="text-[10px] mt-0.5">Subscriptions</span></Link>
      <Link to="/library" className={`flex flex-col items-center ${isActive('/library')}`}><Library size={22} /><span className="text-[10px] mt-0.5">Library</span></Link>
    </div>
  );
};

const Header = () => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) navigate(`/search?q=${query}`);
  };

  return (
    <header className="sticky top-0 z-50 bg-yt-dark flex items-center justify-between px-4 h-14">
      <div className="flex items-center gap-4">
        <Menu size={24} className="text-white cursor-pointer" />
        <Link to="/" className="flex items-center gap-1"><span className="text-red-600 text-xl font-bold tracking-tighter">YouTube</span></Link>
      </div>
      <form onSubmit={handleSearch} className="flex-1 max-w-md mx-4 hidden sm:flex">
        <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search" className="w-full bg-black border border-gray-700 rounded-l-full px-4 py-1.5 text-sm text-white focus:outline-none focus:border-blue-500" />
        <button type="submit" className="bg-yt-gray border border-l-0 border-gray-700 rounded-r-full px-4 py-1.5"><Search size={18} className="text-white" /></button>
      </form>
      <div className="flex items-center gap-4">
        <Search size={24} className="text-white sm:hidden" />
        <div className="relative">
          <Bell size={24} className="text-white" />
          <span className="absolute top-0 right-0 bg-red-600 text-[10px] w-4 h-4 rounded-full flex items-center justify-center text-white font-bold">9+</span>
        </div>
        <div className="w-7 h-7 rounded-full bg-gray-500"></div>
      </div>
    </header>
  );
};

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-yt-dark pb-14">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/watch/:id" element={<WatchPage />} />
            <Route path="/shorts" element={<ShortsPage />} />
            <Route path="/upload" element={<UploadPage />} />
            <Route path="/channel/:id" element={<ChannelPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/subscriptions" element={<div className="p-6 text-white text-center mt-20">Subscriptions</div>} />
            <Route path="/library" element={<div className="p-6 text-white text-center mt-20">Library</div>} />
          </Routes>
        </main>
        <BottomNav />
      </div>
    </BrowserRouter>
  );
}
export default App;
