import { useState, useRef } from "react";
import { Volume2, VolumeX, Play, Pause } from "lucide-react";

const ChristmasMusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Kevin MacLeod royalty-free Christmas music from Incompetech
  const musicUrl = "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Jingle%20Bells.mp3";

  const handleCanPlay = () => {
    setIsLoaded(true);
    setHasError(false);
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
    }
  };

  const handleError = () => {
    setHasError(true);
    setIsLoaded(false);
  };

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play()
          .then(() => setIsPlaying(true))
          .catch((error) => {
            console.error("Erro ao tocar áudio:", error);
            setHasError(true);
          });
      }
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <audio
        ref={audioRef}
        src={musicUrl}
        loop
        preload="auto"
        crossOrigin="anonymous"
        onCanPlayThrough={handleCanPlay}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={handleError}
      />
      
      <div className="glass-effect rounded-full p-3 flex items-center gap-2 animate-pulse-glow shadow-lg">
        <button
          onClick={togglePlay}
          className="w-12 h-12 rounded-full bg-primary flex items-center justify-center hover:bg-primary/80 transition-all hover:scale-110 disabled:opacity-50"
          aria-label={isPlaying ? "Pausar música" : "Tocar música"}
        >
          {isPlaying ? (
            <Pause className="w-6 h-6 text-primary-foreground" />
          ) : (
            <Play className="w-6 h-6 text-primary-foreground ml-1" />
          )}
        </button>
        
        <button
          onClick={toggleMute}
          className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-all hover:scale-110"
          aria-label={isMuted ? "Ativar som" : "Silenciar"}
        >
          {isMuted ? (
            <VolumeX className="w-5 h-5 text-secondary-foreground" />
          ) : (
            <Volume2 className="w-5 h-5 text-secondary-foreground" />
          )}
        </button>
        
        <div className="flex items-center gap-2 px-2">
          <span className="text-lg animate-bounce-soft">🔔</span>
          <span className="text-xs text-foreground/90 font-christmas whitespace-nowrap">
            {hasError ? "❌ Erro" : isPlaying ? "🎵 Jingle Bells" : isLoaded ? "Clique ▶️" : "A carregar..."}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ChristmasMusicPlayer;
