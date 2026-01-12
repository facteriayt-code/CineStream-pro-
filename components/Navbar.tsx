
import React, { useState, useEffect } from 'react';
import { User } from '../types';

interface NavbarProps {
  user: User;
  onLogin: () => void;
  onLogout: () => void;
  onUploadClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogin, onLogout, onUploadClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-colors duration-300 px-4 md:px-12 py-4 flex items-center justify-between ${isScrolled ? 'bg-black' : 'bg-transparent'}`}>
      <div className="flex items-center gap-8">
        <h1 className="text-red-600 font-bold text-2xl md:text-3xl tracking-tighter cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          CINESTREAM
        </h1>
        <div className="hidden md:flex gap-6 text-sm font-medium text-gray-300">
          <button className="hover:text-white transition">Home</button>
          <button className="hover:text-white transition">TV Shows</button>
          <button className="hover:text-white transition">Movies</button>
          <button className="hover:text-white transition">New & Popular</button>
          <button className="hover:text-white transition">My List</button>
        </div>
      </div>

      <div className="flex items-center gap-4 md:gap-6">
        {user.isLoggedIn ? (
          <>
            <button 
              onClick={onUploadClick}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-1.5 rounded-sm text-sm font-bold transition flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Upload
            </button>
            <div className="group relative flex items-center gap-2 cursor-pointer">
              <img src={user.photoURL} alt="Profile" className="w-8 h-8 rounded-sm" />
              <div className="hidden group-hover:block absolute top-full right-0 mt-2 bg-zinc-900 border border-zinc-800 p-2 rounded shadow-xl min-w-[120px]">
                <button onClick={onLogout} className="text-sm text-gray-300 hover:text-white w-full text-left p-1">Sign Out</button>
              </div>
            </div>
          </>
        ) : (
          <button 
            onClick={onLogin}
            className="bg-red-600 text-white px-4 py-1.5 rounded-sm text-sm font-bold hover:bg-red-700 transition"
          >
            Sign In
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
