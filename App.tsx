
import React, { useState, useEffect, useCallback } from 'react';
import { Movie, User } from './types';
import { INITIAL_MOVIES } from './constants';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MovieCard from './components/MovieCard';
import VideoPlayer from './components/VideoPlayer';
import UploadModal from './components/UploadModal';
import LoginScreen from './components/LoginScreen';

const App: React.FC = () => {
  const [movies, setMovies] = useState<Movie[]>(INITIAL_MOVIES);
  const [user, setUser] = useState<User>({
    name: '',
    email: '',
    photoURL: '',
    isLoggedIn: false
  });
  const [activeMovie, setActiveMovie] = useState<Movie | null>(null);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [featuredMovie, setFeaturedMovie] = useState<Movie>(INITIAL_MOVIES[0]);

  // Handle fake Google login
  const handleLogin = () => {
    setUser({
      name: 'Guest User',
      email: 'guest@example.com',
      photoURL: 'https://picsum.photos/seed/pika/100/100',
      isLoggedIn: true
    });
  };

  const handleLogout = () => {
    setUser({
      name: '',
      email: '',
      photoURL: '',
      isLoggedIn: false
    });
  };

  const handleUploadSuccess = (newMovie: Movie) => {
    setMovies(prev => [newMovie, ...prev]);
  };

  const handleDownload = async (e: React.MouseEvent, movie: Movie) => {
    e.stopPropagation();
    try {
      const response = await fetch(movie.videoUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${movie.title.replace(/\s+/g, '_')}.mp4`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      alert(`Downloading ${movie.title}...`);
    } catch (err) {
      console.error('Download failed', err);
      alert('Download failed. Some sample videos might have CORS restrictions.');
    }
  };

  if (!user.isLoggedIn) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  const categories = Array.from(new Set(movies.map(m => m.category)));

  return (
    <div className="min-h-screen bg-black overflow-x-hidden animate-fade-in">
      <Navbar 
        user={user} 
        onLogin={handleLogin} 
        onLogout={handleLogout}
        onUploadClick={() => setIsUploadOpen(true)}
      />

      <main>
        <Hero movie={featuredMovie} onPlay={(m) => setActiveMovie(m)} />

        <div className="relative z-20 -mt-32 pb-20 space-y-12">
          {/* My Uploads Row */}
          {movies.some(m => m.isUserUploaded) && (
            <div className="px-4 md:px-12">
              <h2 className="text-xl md:text-2xl font-bold mb-4">Your Uploads</h2>
              <div className="flex gap-2 overflow-x-auto no-scrollbar pb-4 -mx-1 px-1">
                {movies.filter(m => m.isUserUploaded).map(movie => (
                  <MovieCard 
                    key={movie.id} 
                    movie={movie} 
                    onClick={() => setActiveMovie(movie)}
                    onDownload={handleDownload}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Dynamic Category Rows */}
          {categories.map(category => (
            <div key={category} className="px-4 md:px-12">
              <h2 className="text-xl md:text-2xl font-bold mb-4">{category}</h2>
              <div className="flex gap-2 overflow-x-auto no-scrollbar pb-4 -mx-1 px-1">
                {movies.filter(m => m.category === category).map(movie => (
                  <MovieCard 
                    key={movie.id} 
                    movie={movie} 
                    onClick={() => setActiveMovie(movie)}
                    onDownload={handleDownload}
                  />
                ))}
              </div>
            </div>
          ))}

          {/* Trending Row */}
          <div className="px-4 md:px-12">
            <h2 className="text-xl md:text-2xl font-bold mb-4">Trending Now</h2>
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-4 -mx-1 px-1">
              {movies.map(movie => (
                <MovieCard 
                  key={`trending-${movie.id}`} 
                  movie={movie} 
                  onClick={() => setActiveMovie(movie)}
                  onDownload={handleDownload}
                />
              ))}
            </div>
          </div>
        </div>
      </main>

      {activeMovie && (
        <VideoPlayer 
          movie={activeMovie} 
          onClose={() => setActiveMovie(null)} 
        />
      )}

      <UploadModal 
        isOpen={isUploadOpen} 
        onClose={() => setIsUploadOpen(false)}
        onUploadSuccess={handleUploadSuccess}
      />

      <footer className="bg-zinc-950 px-4 md:px-12 py-12 border-t border-zinc-900 mt-12">
        <div className="max-w-6xl mx-auto flex flex-col items-center gap-8">
          <div className="flex gap-8 text-gray-500 text-sm">
            <a href="#" className="hover:underline">Audio Description</a>
            <a href="#" className="hover:underline">Help Center</a>
            <a href="#" className="hover:underline">Gift Cards</a>
            <a href="#" className="hover:underline">Media Center</a>
          </div>
          <p className="text-gray-600 text-xs">© 1997-2024 CineStream Pro, Inc.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
