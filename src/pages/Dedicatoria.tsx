import { Link } from "react-router-dom";
import { ArrowLeft, Heart } from "lucide-react";
import christmasBackground from "@/assets/christmas-background.png";
import FallingScorpions from "@/components/FallingScorpions";
import AnaPhotoBackground from "@/components/AnaPhotoBackground";
import Snowflakes from "@/components/Snowflakes";
import FloatingOrnaments from "@/components/FloatingOrnaments";
import ChristmasMusicPlayer from "@/components/ChristmasMusicPlayer";

const Dedicatoria = () => {
  return (
    <main className="relative min-h-screen bg-background overflow-hidden">
      <Snowflakes />
      <FloatingOrnaments />
      
      {/* Background */}
      <div 
        className="fixed inset-0 z-0"
        style={{ 
          backgroundImage: `url(${christmasBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" />
      </div>

      {/* Content */}
      <AnaPhotoBackground />
      <FallingScorpions />
      <section className="relative z-30 min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <Link
          to="/"
          className="absolute top-6 left-6 glass-effect rounded-full px-4 py-2 flex items-center gap-2 text-foreground hover:bg-primary/20 transition-colors z-50"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-christmas">Voltar</span>
        </Link>

        {/* Dedication Card */}
        <div 
          className="glass-effect rounded-3xl p-8 sm:p-12 max-w-2xl w-full text-center animate-[fade-in-up_0.8s_ease-out_forwards]"
        >
          {/* Header */}
          <div className="mb-8">
            <p className="font-elegant text-xl sm:text-2xl text-christmas-gold mb-2">
              Para a querida
            </p>
            <h1 className="font-christmas text-5xl sm:text-6xl md:text-7xl font-bold animate-text-shimmer">
              MANA ANA
            </h1>
          </div>

          {/* Decorative Divider */}
          <div className="flex items-center justify-center gap-4 my-8">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-christmas-gold" />
            <Heart className="w-6 h-6 text-christmas-red animate-pulse" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-christmas-gold" />
          </div>

          {/* Dedication Text */}
          <div className="space-y-6 text-foreground/90">
            <p 
              className="font-elegant text-2xl sm:text-3xl leading-relaxed animate-[fade-in-up_0.8s_ease-out_0.3s_forwards] opacity-0"
            >
              Neste Natal especial, quero desejar-te toda a felicidade do mundo.
            </p>
            
            <p 
              className="font-christmas text-lg sm:text-xl leading-relaxed animate-[fade-in-up_0.8s_ease-out_0.6s_forwards] opacity-0"
            >
              Que a magia desta época encha o teu coração de amor, paz e muita alegria. 
              Que todos os teus sonhos se realizem e que o novo ano traga muitas bênçãos.
            </p>
            
            <p 
              className="font-elegant text-2xl sm:text-3xl text-christmas-gold animate-[fade-in-up_0.8s_ease-out_0.9s_forwards] opacity-0"
            >
              És uma pessoa muito especial e mereces o melhor que a vida tem para oferecer!
            </p>
          </div>

          {/* Signature */}
          <div 
            className="mt-10 animate-[fade-in-up_0.8s_ease-out_1.2s_forwards] opacity-0"
          >
            <p className="font-elegant text-xl text-christmas-snow/80">
              Com muito carinho e amor,
            </p>
            <p className="font-christmas text-2xl text-christmas-gold mt-2">
              ❤️ Feliz Natal! ❤️
            </p>
          </div>

          {/* Decorative Elements */}
          <div 
            className="flex justify-center gap-6 mt-8 animate-[fade-in-up_0.8s_ease-out_1.5s_forwards] opacity-0"
          >
            <span className="text-3xl animate-bounce-soft">🎄</span>
            <span className="text-3xl animate-bounce-soft" style={{ animationDelay: "0.2s" }}>🎁</span>
            <span className="text-3xl animate-bounce-soft" style={{ animationDelay: "0.4s" }}>⭐</span>
            <span className="text-3xl animate-bounce-soft" style={{ animationDelay: "0.6s" }}>🔔</span>
            <span className="text-3xl animate-bounce-soft" style={{ animationDelay: "0.8s" }}>❄️</span>
          </div>
        </div>
      </section>

      <ChristmasMusicPlayer />
    </main>
  );
};

export default Dedicatoria;
