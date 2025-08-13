import { useState, useEffect } from "react";
import { Music, X } from "lucide-react";

export default function SpotifyButton() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const popup = document.getElementById('spotify-popup');
      const button = document.getElementById('music-btn');
      
      if (isOpen && popup && button && !popup.contains(e.target as Node) && !button.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('click', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 bg-brand-green text-brand-black px-4 py-3 rounded-full shadow-lg flex items-center gap-2 z-50 transition-transform hover:scale-105" 
        id="music-btn"
        data-testid="button-spotify"
      >
        <Music className="h-5 w-5" />
        <span className="font-semibold text-sm">Conheça minha playlist</span>
      </button>
      
      <div 
        className={`fixed bottom-28 right-8 z-50 transition-all duration-300 ease-in-out ${
          isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 hidden'
        }`}
        id="spotify-popup"
        style={{ transformOrigin: 'bottom right' }}
        data-testid="spotify-popup"
      >
        <div className="bg-brand-black p-4 rounded-lg relative w-full max-w-sm shadow-2xl">
          <button 
            onClick={() => setIsOpen(false)}
            className="absolute -top-3 -right-3 text-white bg-black rounded-full w-8 h-8 flex items-center justify-center text-xl font-bold"
            data-testid="button-close-spotify"
          >
            <X size={16} />
          </button>
          <iframe 
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
            allowFullScreen 
            frameBorder="0" 
            height="352" 
            loading="lazy" 
            src="https://open.spotify.com/embed/playlist/2SOM8y5JDp7Xaad5nRdjrR?utm_source=generator&theme=0" 
            style={{borderRadius: '12px'}} 
            width="100%"
            data-testid="iframe-spotify"
          />
        </div>
      </div>
    </>
  );
}
