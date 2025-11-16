'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

const timelineEvents = [
  {
    date: "26 de Outubro, 2024",
    title: "Nossa primeira foto juntos",
    description: "O dia em que eu percebi que você seria meu grande amor. Foi muito massa cantar contigo as músicas do CBJr naquele dia",
    imageSrc: "/img8.jpg",
  },
  {
    date: "15/16 de Novembro, 2024",
    title: "O dia mais inesquecível das nossas vidas",
    description: "Sem dúvidas o melhor dia da minha vida. Foi muito especial assistir o primeiro show do Linkin Park no Brasil e depois pedir você em namoro.",
    imageSrc: "/img1.jpg",
  },
  {
    date: "10 de Outubro, 2025",
    title: "Nossa primmeira viagem pro Maranhão juntos",
    description: "Nossa primeira grande aventura, cheia de risadas e companheirismo. Foi incrivel cada mommento ao seu lado nessa aventura de 20horas de viagem",
    imageSrc: "/img10.jpg",
  },
  {
    date: "16 de Novembro, 2025",
    title: "Feliz 1 Ano!",
    description: "Comemorando 365 dias do 'sim' que mudou nossas vidas. E que venham os próximos!",
    imageSrc: "/img12.jpg",
  },
];

export default function Timeline() {
  return (
    <section className="bg-gray-50 py-20 px-4 sm:px-8"> 
      <div className="mx-auto max-w-6xl"> 

        <h2 className="text-5xl font-extrabold text-center text-[#14810a] mb-20">
          Nossa História
        </h2>

        <div className="relative">
          
          <div className="absolute w-1 bg-[#3ca51d] h-full left-4 md:left-1/2 md:-translate-x-1/2"></div>

          {timelineEvents.map((event, index) => {
            const isRightSide = index % 2 !== 0;

            return (
              <div key={index} className="relative pb-16 last:pb-0"> 
                
                <div className="absolute w-5 h-5 bg-[#14810a] rounded-full z-20 border-4 border-white top-2 left-4 md:left-1/2 transform -translate-x-1/2 shadow-md"></div>

                <motion.div
                  initial={{ opacity: 0, x: isRightSide ? 80 : -80, scale: 0.95 }}
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  
                  className={`relative z-10 bg-white rounded-xl shadow-xl overflow-hidden ml-12 md:ml-0 md:w-[calc(50%-4rem)] ${isRightSide ? 'md:ml-[calc(50%+4rem)]' : 'md:mr-[calc(50%+4rem)]'}`}
                >
                  
                  {event.imageSrc && (
                    <motion.div 
                      initial={{ scale: 1.05 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="relative w-full aspect-video"
                    >
                      <Image
                        src={event.imageSrc}
                        alt={`Foto do evento: ${event.title}`}
                        fill
                        style={{ objectFit: 'cover' }}
                        className="z-0"
                      />
                    </motion.div>
                  )}
                  
                  <div className={`p-6 md:p-8 ${!isRightSide ? 'md:text-right' : ''}`}>
                    <span className="text-sm md:text-base font-semibold text-[#14810a] opacity-90 block mb-1">{event.date}</span>
                    <h3 className="text-2xl md:text-3xl font-extrabold text-gray-800 mt-1 mb-3">{event.title}</h3>
                    <p className="text-gray-600 leading-relaxed text-base md:text-lg border-t pt-3 mt-3 border-gray-200">{event.description}</p>
                  </div>

                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}