'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { X } from 'lucide-react';

const GALLERY_IMAGES = [
  {
    id: 1,
    src: '/images/rescue-4.jpg',
    alt: 'Emergency rescue operations',
    title: 'Rescue Operations',
  },
  {
    id: 2,
    src: '/images/medical-4.jpg',
    alt: 'Emergency medical care team',
    title: 'Medical Emergency Care',
  },
  {
    id: 3,
    src: '/images/shelter-2.jpg',
    alt: 'Emergency shelter for displaced families',
    title: 'Emergency Shelters',
  },
  {
    id: 4,
    src: '/images/supplies-2.jpg',
    alt: 'Water distribution and sanitation',
    title: 'Water & Sanitation',
  },
  {
    id: 5,
    src: '/images/reconstruction-2.jpg',
    alt: 'Reconstruction and rebuilding efforts',
    title: 'Reconstruction Efforts',
  },
  {
    id: 6,
    src: '/images/volunteers.jpg',
    alt: 'Community volunteers supporting relief',
    title: 'Community Support',
  },
];

export default function ImageGallery() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  return (
    <section ref={containerRef} className="py-12 md:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-2xl mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-black mb-4">On the Ground</h2>
          <p className="text-lg text-gray-600">
            Real stories of resilience and hope from the affected communities and relief workers.
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {GALLERY_IMAGES.map((image, index) => {
            const y = useTransform(
              scrollYProgress,
              [0, 1],
              [0, 100 - index * 15]
            );

            return (
              <motion.div
                key={image.id}
                style={{ y }}
                className="group relative cursor-pointer overflow-hidden rounded-lg"
                onClick={() => setSelectedId(image.id)}
                whileHover={{ scale: 1.02 }}
              >
                {/* Placeholder Image */}
                <div className="aspect-square bg-gradient-to-br from-gray-300 to-gray-400 overflow-hidden">
                  <motion.img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full bg-gradient-to-br from-gray-200 via-gray-300 to-gray-400 flex items-center justify-center object-cover"
                    whileHover={{ scale: 1.05 }}
                  />
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-end justify-start p-4">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-white opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <h3 className="font-bold text-lg">{image.title}</h3>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedId && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedId(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedId(null)}
              className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-lg transition-colors z-10"
              aria-label="Close"
            >
              <X size={24} className="text-white" />
            </button>

            {/* Image Container */}
            <div className="aspect-square bg-gradient-to-br from-gray-300 to-gray-400 rounded-lg overflow-hidden flex items-center justify-center">
              {selectedId && (
                <img
                  src={GALLERY_IMAGES.find((img) => img.id === selectedId)?.src}
                  alt={GALLERY_IMAGES.find((img) => img.id === selectedId)?.alt}
                  className="w-full h-full object-cover"
                />
              )}
            </div>

            {/* Image Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-white"
            >
              <h3 className="text-2xl font-bold mb-2">
                {GALLERY_IMAGES.find((img) => img.id === selectedId)?.title}
              </h3>
              <p className="text-gray-300">
                {GALLERY_IMAGES.find((img) => img.id === selectedId)?.alt}
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
