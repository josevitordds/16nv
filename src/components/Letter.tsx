'use client'; 

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const HeartIcon = ({ className }: { className: string }) => (
  <svg 
    className={className} 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path 
      d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" 
    />
  </svg>
);

const CloseIcon = ({ className }: { className: string }) => (
  <svg 
    className={className} 
    fill="none" 
    viewBox="0 0 24 24" 
    strokeWidth={2} 
    stroke="currentColor"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);


export default function Letter() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <>
      <section className="py-20 px-4 flex items-center text-center h-150 bg-gray-50">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl font-extrabold text-center text-[#14810a] mb-8">
            Para Terminar...
          </h2>
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ 
              duration: 2, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 1.2 }}
              onClick={openModal}
              className="relative transition-all"
            >
              <HeartIcon 
                className="w-32 h-32 text-[#14810a] transition-all" 
              />
            </motion.button>
          </motion.div>
        </div>
      </section>
      <AnimatePresence>
        {isModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal} 
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            />

            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                         bg-white rounded-xl shadow-2xl z-50 
                         w-[90%] max-w-2xl p-6 md:p-8 max-h-[80vh] overflow-y-auto"
            >
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-900"
              >
                <CloseIcon className="w-6 h-6" />
              </button>
              <h3 className="text-2xl font-bold text-[#14810a] mb-4">
                Para M° Eduarda,
              </h3>
              
              <div className="space-y-4 text-gray-700 leading-relaxed text-lg">
                <p>
                  Feliz um ano de namoro e feliz aniversário, meu amor!
                </p>
                <p className='text-justify'>
                  Parece que foi ontem que nos conhecemos e começamos a conversar. Cada momento ao seu lado foi inesquecível, você me fez rir várias vezes e também te fiz rir muito. Obrigado por sempre escutar minhas bandas mesmo sem gostar, de me aguentar sendo um pouco chato kkkk.
                  Cada dia que passo ao seu lado, sinto que fiz a melhor escolha da minha vida. Tenho muito orgulho de você e de tudo que conquistamos juntos até agora. Você é muito especial para mim, você é meu grande amor.
                  Enquanto você olha esse site, saiba que cada linha de código foi
                  pensada em você, minha princesa.
                </p>
                <p className='text-justify'>
                  Obrigado por tudo, aprendi muitas coisas com você e espero aprender cada vez mais. Você é tudo pra mim.
                  Espero que este tenha sido o primeiro de incontáveis anos
                  juntos e FELIZ 20 ANOS!!!!!!!!!!!!!!!!!!!!!. Eu te amo muitooooo
                </p>
                <p className="font-bold mt-6">
                  Com todo o meu amor,<br />
                  José Vitor
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}