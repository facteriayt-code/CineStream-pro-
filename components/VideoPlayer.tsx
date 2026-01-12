
import React from 'react';
import { Movie } from '../types';

interface VideoPlayerProps {
  movie: Movie;
  onClose: () => void;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ movie, onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col">
      <div className="absolute top-0 w-full p-4 flex items-center gap-4 z-10 bg-gradient-to-b from-black/80 to-transparent">
        <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-full transition">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <div>
          <h2 className="text-xl font-bold text-white">Watching: {movie.title}</h2>
          <p className="text-sm text-gray-400">{movie.year} • {movie.category}</p>
        </div>
      </div>
      
      <video 
        autoPlay 
        controls 
        className="w-full h-full"
        src={movie.videoUrl}
      >
        Your browser does not support the video tag.
      </video>
    </div>
  );
};

export default VideoPlayer;
