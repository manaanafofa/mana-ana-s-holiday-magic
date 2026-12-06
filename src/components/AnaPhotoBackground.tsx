import anaFoto from "@/assets/ana-foto.png.asset.json";

const AnaPhotoBackground = () => (
  <div aria-hidden className="pointer-events-none fixed inset-0 z-[5] flex items-center justify-center">
    <img
      src={anaFoto.url}
      alt=""
      className="w-[70vmin] max-w-[520px] aspect-square rounded-full object-cover opacity-35 animate-pulse-glow"
      style={{ maskImage: "radial-gradient(circle, black 55%, transparent 72%)", WebkitMaskImage: "radial-gradient(circle, black 55%, transparent 72%)" }}
    />
  </div>
);

export default AnaPhotoBackground;
