
import React from 'react';

interface LoginScreenProps {
  onLogin: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  return (
    <div className="relative h-screen w-full flex flex-col items-center justify-center bg-black overflow-hidden">
      {/* Background Image with Gradient Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-60 scale-110"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1574267432553-4b4628081c31?q=80&w=2073&auto=format&fit=crop)' }}
      >
        <div className="absolute inset-0 bg-black/60 bg-gradient-to-t from-black via-black/20 to-black" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl animate-fade-in">
        <h1 className="text-[#e50914] font-bold text-6xl md:text-8xl mb-8 tracking-tighter drop-shadow-2xl select-none">
          CINESTREAM
        </h1>
        <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-white">
          Unlimited movies, TV shows, and community uploads.
        </h2>
        <p className="text-xl md:text-2xl mb-12 text-gray-300 font-light">
          Watch anywhere. Create your own channel. Upload in seconds.
        </p>
        
        <div className="flex flex-col items-center gap-6">
          <button 
            onClick={onLogin}
            className="group bg-[#e50914] hover:bg-[#f40612] text-white text-xl font-bold py-5 px-14 rounded-sm shadow-2xl transition-all hover:scale-105 active:scale-95 flex items-center gap-4"
          >
            <div className="bg-white p-1.5 rounded-sm flex items-center justify-center">
               <svg viewBox="0 0 24 24" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
            </div>
            Sign In with Google
          </button>
          <p className="text-gray-400 text-sm">Step into the future of entertainment.</p>
        </div>
      </div>

      <div className="absolute bottom-10 text-gray-500 text-xs flex gap-6 z-10">
        <span>Questions? Call 1-800-CINESTREAM</span>
        <a href="#" className="hover:underline">Privacy</a>
        <a href="#" className="hover:underline">Terms of Use</a>
      </div>
    </div>
  );
};

export default LoginScreen;
