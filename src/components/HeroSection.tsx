import { Link } from "react-router-dom";
import christmasBackground from "@/assets/christmas-background.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{ 
          backgroundImage: `url(${christmasBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/20 to-background/50" />
      </div>

      {/* Content */}
      <div className="relative z-30 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        {/* Greeting Text */}
        <p 
          className="font-elegant text-2xl sm:text-3xl md:text-4xl text-christmas-gold mb-4 drop-shadow-lg animate-[fade-in-up_0.8s_ease-out_0.3s_forwards] opacity-0"
        >
          Boas Festas
        </p>

        {/* Main Title - Link to Dedication */}
        <Link
          to="/dedicatoria"
          className="block group"
        >
          <h1 
            className="font-christmas text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold animate-text-shimmer mb-6 hover:scale-105 transition-transform duration-300 drop-shadow-2xl"
          >
            MANA ANA
          </h1>
        </Link>

        {/* Subtitle */}
        <p 
          className="font-elegant text-xl sm:text-2xl md:text-3xl text-christmas-snow mb-8 drop-shadow-lg animate-[fade-in-up_0.8s_ease-out_0.9s_forwards] opacity-0"
        >
          Que este Natal seja repleto de amor, paz e alegria
        </p>

        {/* Decorative Stars */}
        <div 
          className="flex justify-center gap-4 animate-[fade-in-up_0.8s_ease-out_1.2s_forwards] opacity-0"
        >
          <span className="text-christmas-gold text-2xl animate-twinkle drop-shadow-lg">✦</span>
          <span className="text-christmas-red text-3xl animate-twinkle drop-shadow-lg" style={{ animationDelay: "0.3s" }}>★</span>
          <span className="text-christmas-violet text-2xl animate-twinkle drop-shadow-lg" style={{ animationDelay: "0.6s" }}>✦</span>
          <span className="text-christmas-gold text-3xl animate-twinkle drop-shadow-lg" style={{ animationDelay: "0.9s" }}>★</span>
          <span className="text-christmas-purple text-2xl animate-twinkle drop-shadow-lg" style={{ animationDelay: "1.2s" }}>✦</span>
        </div>

        {/* Call to action hint */}
        <p 
          className="mt-12 font-christmas text-base sm:text-lg text-christmas-snow drop-shadow-md animate-bounce-soft animate-[fade-in-up_0.8s_ease-out_1.5s_forwards] opacity-0"
        >
          ✨ Clica em "MANA ANA" para ver a dedicatória especial ✨
        </p>
      </div>

      {/* Decorative Corner Elements */}
      <div className="absolute top-4 left-4 text-4xl sm:text-5xl animate-float z-40 drop-shadow-lg">
        🎄
      </div>
      <div className="absolute top-4 right-4 text-4xl sm:text-5xl animate-float z-40 drop-shadow-lg" style={{ animationDelay: "0.5s" }}>
        🎁
      </div>
      <div className="absolute bottom-20 left-4 text-4xl sm:text-5xl animate-float z-40 drop-shadow-lg" style={{ animationDelay: "1s" }}>
        🌟
      </div>
      <div className="absolute bottom-20 right-4 text-4xl sm:text-5xl animate-float z-40 drop-shadow-lg" style={{ animationDelay: "1.5s" }}>
        🔔
      </div>
    </section>
  );
};

export default HeroSection;
