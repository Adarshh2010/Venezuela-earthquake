'use client';

import { motion } from 'framer-motion';
import { UPDATES } from '@/lib/constants';
import { Calendar, Link as LinkIcon } from 'lucide-react';

export default function UpdateCards() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
    >
      {UPDATES.map((update, index) => (
        <motion.article
          key={index}
          variants={itemVariants}
          className="group bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-xl hover:border-red-accent/30 transition-all duration-300"
          whileHover={{ y: -4 }}
        >
          {/* Image Placeholder */}
          <div className="aspect-video bg-gradient-to-br from-gray-300 to-gray-400 overflow-hidden relative">
            <motion.img
              src={update.image}
              alt={update.title}
              className="w-full h-full bg-gradient-to-br from-gray-200 via-gray-300 to-gray-400 flex items-center justify-center object-cover"
              whileHover={{ scale: 1.05 }}
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors pointer-events-none" />
          </div>

          {/* Content */}
          <div className="p-6 flex flex-col h-full">
            {/* Meta */}
            <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
              <div className="flex items-center gap-1">
                <Calendar size={16} className="text-red-accent" />
                <time dateTime={update.date}>{update.date}</time>
              </div>
              <span className="px-3 py-1 bg-red-light text-red-accent rounded-full text-xs font-semibold">
                {update.source}
              </span>
            </div>

            {/* Title */}
            <h3 className="text-xl font-bold text-black mb-3 flex-grow">{update.title}</h3>

            {/* Description */}
            <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-2">
              {update.description}
            </p>

            {/* Read More Link */}
            <motion.a
              href="#"
              className="inline-flex items-center gap-2 text-red-accent font-semibold text-sm group/link"
              whileHover={{ x: 4 }}
            >
              Read More
              <LinkIcon size={16} className="group-hover/link:translate-x-1 transition-transform" />
            </motion.a>
          </div>
        </motion.article>
      ))}
    </motion.div>
  );
}
