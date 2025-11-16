'use client';


import { motion } from 'framer-motion';

const galleryImages = [
  {
    src: "/img1.jpg",
    alt: "...",
  },
  {
    src: "/img6.jpg",
    alt: "...",
  },
  {
    src: "/img3.jpg",
    alt: "...",
  },
  {
    src: "/img4.jpg",
    alt: "...",
  },
  {
    src: "/img5.jpg",
    alt: "...",
  },
  {
    src: "/img9.jpg",
    alt: "...",
  },
  {
    src: "/img10.jpg",
    alt: "...",
  },
  {
    src: "/img12.jpg",
    alt: "...",
  },
  {
    src: "/img13.jpg",
    alt: "...",
  },
  {
    src: "/img14.jpg",
    alt: "...",
  },
  {
    src: "/img15.jpg",
    alt: "...",
  },
  {
    src: "/img16.jpg",
    alt: "...",
  },
  {
    src: "/img17.jpg",
    alt: "...",
  },
  {
    src: "/img18.jpg",
    alt: "...",
  },
  {
    src: "/img19.jpg",
    alt: "...",
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1 },
};


export default function Gallery() {
  return (
    <section className="py-20 px-4">
      <div className="mx-auto max-w-6xl">

        <h2 className="text-5xl font-extrabold text-center text-[#14810a] mb-16">
          Nossos Momentos
        </h2>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              className="relative aspect-[4/5] w-full overflow-hidden rounded-xl shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-105"
              variants={itemVariants}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="absolute inset-0 w-full h-full object-cover z-0"
                loading="lazy"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}