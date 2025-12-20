const FloatingOrnaments = () => {
  const ornaments = [
    { id: 1, className: "ornament ornament-red w-8 h-8 top-[15%] left-[5%] animate-swing", delay: "0s" },
    { id: 2, className: "ornament ornament-purple w-6 h-6 top-[25%] right-[8%] animate-swing", delay: "0.5s" },
    { id: 3, className: "ornament ornament-violet w-10 h-10 top-[60%] left-[3%] animate-float", delay: "1s" },
    { id: 4, className: "ornament ornament-gold w-5 h-5 top-[70%] right-[5%] animate-twinkle", delay: "1.5s" },
    { id: 5, className: "ornament ornament-red w-7 h-7 top-[40%] left-[8%] animate-swing", delay: "2s" },
    { id: 6, className: "ornament ornament-purple w-9 h-9 bottom-[20%] right-[10%] animate-float", delay: "0.8s" },
    { id: 7, className: "ornament ornament-violet w-6 h-6 bottom-[30%] left-[6%] animate-twinkle", delay: "2.5s" },
    { id: 8, className: "ornament ornament-gold w-8 h-8 top-[10%] right-[15%] animate-swing", delay: "3s" },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-20">
      {ornaments.map((ornament) => (
        <div
          key={ornament.id}
          className={ornament.className}
          style={{ animationDelay: ornament.delay }}
        />
      ))}
      
      {/* Hanging ornaments with strings */}
      <div className="absolute top-0 left-[20%] flex flex-col items-center animate-swing" style={{ animationDelay: "0.3s" }}>
        <div className="w-px h-16 bg-christmas-gold/50" />
        <div className="ornament ornament-red w-10 h-10" />
      </div>
      
      <div className="absolute top-0 right-[25%] flex flex-col items-center animate-swing" style={{ animationDelay: "1.2s" }}>
        <div className="w-px h-24 bg-christmas-gold/50" />
        <div className="ornament ornament-purple w-8 h-8" />
      </div>
      
      <div className="absolute top-0 left-[40%] flex flex-col items-center animate-swing" style={{ animationDelay: "0.7s" }}>
        <div className="w-px h-12 bg-christmas-gold/50" />
        <div className="ornament ornament-violet w-6 h-6" />
      </div>
      
      <div className="absolute top-0 right-[40%] flex flex-col items-center animate-swing" style={{ animationDelay: "1.8s" }}>
        <div className="w-px h-20 bg-christmas-gold/50" />
        <div className="ornament ornament-gold w-7 h-7" />
      </div>
    </div>
  );
};

export default FloatingOrnaments;
