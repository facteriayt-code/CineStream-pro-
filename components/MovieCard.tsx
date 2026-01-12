
import React, { useState } from 'react';
import { Movie } from '../types';

interface MovieCardProps {
  movie: Movie;
  onClick: () => void;
  onDownload: (e: React.MouseEvent, movie: Movie) => void;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, onClick, onDownload }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="relative flex-none w-[180px] md:w-[260px] aspect-video rounded-sm overflow-hidden cursor-pointer group transition-all duration-300 hover:scale-110 hover:z-10"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      <img 
        src={movie.thumbnailUrl} 
        alt={movie.title} 
        className="w-full h-full object-cover transition duration-300"
      />
      
      {isHovered && (
        <div className="absolute inset-0 bg-zinc-900/90 p-4 flex flex-col justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center hover:bg-gray-200">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 fill-black" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </button>
                <button className="w-8 h-8 rounded-full border border-gray-500 flex items-center justify-center hover:border-white">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
              </div>
              <button 
                onClick={(e) => onDownload(e, movie)}
                className="w-8 h-8 rounded-full border border-gray-500 flex items-center justify-center hover:border-white"
                title="Download"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </button>
            </div>
            <h3 className="text-white font-bold text-sm line-clamp-1">{movie.title}</h3>
            <p className="text-green-500 text-xs font-bold mt-1">98% Match</p>
          </div>
          <div className="flex items-center gap-2 text-[10px] text-gray-400 font-bold">
            <span className="border border-gray-500 px-1 rounded-sm">{movie.rating}</span>
            <span>{movie.duration}</span>
            <span>{movie.year}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieCard;
