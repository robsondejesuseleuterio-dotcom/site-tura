
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background with Overlay */}
      <video
        className="absolute inset-0 z-0 w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        poster="https://picsum.photos/seed/archhero/1920/1080"
      >
        <source src="/video%20de%20capa.mp4" type="video/mp4" />
        Seu navegador não suporta vídeos HTML5.
      </video>
      <div className="absolute inset-0 z-10 bg-black/10 backdrop-brightness-90" />

      {/* Content Buttons - Bottom Right */}
      <div className="absolute bottom-10 right-6 md:right-12 z-30 flex flex-col sm:flex-row gap-4 animate-in slide-in-from-bottom duration-1400">
        <a href="#servicos" className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-full font-bold transition-all shadow-xl hover:scale-105 text-sm uppercase tracking-wider">
          Explorar Nossos Serviços
        </a>
        <a href="#projetos" className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-full font-bold transition-all shadow-xl hover:scale-105 text-sm uppercase tracking-wider">
          Ver Portfólio
        </a>
      </div>

      {/* Floating indicators - Commented out for cleaner video view
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-white rounded-full"></div>
        </div>
      </div>
      */}
    </section>
  );
};

export default Hero;
