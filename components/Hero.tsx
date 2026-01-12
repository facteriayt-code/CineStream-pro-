
import React from 'react';
import { Movie } from '../types';

interface HeroProps {
  movie: Movie;
  onPlay: (movie: Movie) => void;
}

const Hero: React.FC<HeroProps> = ({ movie, onPlay }) => {
  return (
    <div className="relative h-[85vh] w-full">
      <div 
        className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
        style={{ backgroundImage: `url(${movie.thumbnailUrl})` }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 netflix-gradient" />
      </div>

      <div className="relative h-full flex flex-col justify-end px-4 md:px-12 pb-24 max-w-2xl">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-xl">{movie.title}</h1>
        <p className="text-lg md:text-xl mb-8 line-clamp-3 text-gray-100 drop-shadow-lg font-medium">
          {movie.description}
        </p>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => onPlay(movie)}
            className="flex items-center gap-2 bg-white text-black px-8 py-2 rounded-sm font-bold hover:bg-white/90 transition text-lg"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 fill-current" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
            Play
          </button>
          <button className="flex items-center gap-2 bg-gray-500/50 text-white px-8 py-2 rounded-sm font-bold hover:bg-gray-500/70 transition text-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            More Info
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
