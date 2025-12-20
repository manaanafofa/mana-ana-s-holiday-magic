import { useState, useRef, useEffect } from "react";
import { Volume2, VolumeX, Play, Pause } from "lucide-react";

const ChristmasMusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  // Jingle Bells notes frequencies (simplified melody)
  const jingleBellsNotes = [
    { freq: 330, dur: 0.25 }, // E
    { freq: 330, dur: 0.25 }, // E
    { freq: 330, dur: 0.5 },  // E
    { freq: 330, dur: 0.25 }, // E
    { freq: 330, dur: 0.25 }, // E
    { freq: 330, dur: 0.5 },  // E
    { freq: 330, dur: 0.25 }, // E
    { freq: 392, dur: 0.25 }, // G
    { freq: 262, dur: 0.25 }, // C
    { freq: 294, dur: 0.25 }, // D
    { freq: 330, dur: 1 },    // E
    { freq: 349, dur: 0.25 }, // F
    { freq: 349, dur: 0.25 }, // F
    { freq: 349, dur: 0.25 }, // F
    { freq: 349, dur: 0.25 }, // F
    { freq: 349, dur: 0.25 }, // F
    { freq: 330, dur: 0.25 }, // E
    { freq: 330, dur: 0.25 }, // E
    { freq: 330, dur: 0.125 },// E
    { freq: 330, dur: 0.125 },// E
    { freq: 330, dur: 0.25 }, // E
    { freq: 294, dur: 0.25 }, // D
    { freq: 294, dur: 0.25 }, // D
    { freq: 330, dur: 0.25 }, // E
    { freq: 294, dur: 0.5 },  // D
    { freq: 392, dur: 0.5 },  // G
  ];

  const playJingleBells = async () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    
    const ctx = audioContextRef.current;
    let currentTime = ctx.currentTime;
    
    for (const note of jingleBellsNotes) {
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      oscillator.frequency.value = note.freq;
      oscillator.type = 'triangle';
      
      gainNode.gain.setValueAtTime(isMuted ? 0 : 0.15, currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, currentTime + note.dur * 0.9);
      
      oscillator.start(currentTime);
      oscillator.stop(currentTime + note.dur);
      
      currentTime += note.dur;
    }
    
    // Loop after melody finishes
    setTimeout(() => {
      if (isPlaying) {
        playJingleBells();
      }
    }, currentTime * 1000 - ctx.currentTime * 1000 + 500);
  };

  const togglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      if (audioContextRef.current) {
        audioContextRef.current.close();
        audioContextRef.current = null;
      }
    } else {
      setIsPlaying(true);
      setIsLoaded(true);
      playJingleBells();
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  useEffect(() => {
    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="glass-effect rounded-full p-3 flex items-center gap-2 animate-pulse-glow shadow-lg">
        <button
          onClick={togglePlay}
          className="w-12 h-12 rounded-full bg-primary flex items-center justify-center hover:bg-primary/80 transition-all hover:scale-110"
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
            {isPlaying ? "🎵 Jingle Bells" : "Clique ▶️"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ChristmasMusicPlayer;
