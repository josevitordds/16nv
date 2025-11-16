import Image from 'next/image'; 

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center text-center">
      <Image
        src="/img2.jpg" 
        alt="Nossa foto de um ano de namoro"
        fill={true} 
        style={{ objectFit: 'cover' }} 
        priority={true} 
        className="absolute inset-0 z-0" 
      />
      <div className="absolute inset-0 bg-black opacity-80 z-10"></div>
      
      <div className="relative z-20 p-4 text-white">
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 drop-shadow-lg">
          Feliz 1 Ano, Meu Amor!
        </h1>
        <p className="text-xl md:text-3xl text-[#14810a] font-bold drop-shadow-md">
          Jeivi e Eduarda - Desde 16 de Novembro de 2024
        </p>

        <div className="mt-8 max-w-md mx-auto">
          <iframe
            style={{ borderRadius: '12px' }}
            src="https://open.spotify.com/embed/track/4gEFeIEORz8thfqMY7nKcb?utm_source=generator&theme=0"
            width="100%"
            height="100" 
            frameBorder="0"
            allowFullScreen
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          ></iframe>
        </div>

      </div>
    </section>
  );
}