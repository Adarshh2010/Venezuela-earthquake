'use client';

import { motion } from 'framer-motion';
import { TIMELINE_EVENTS } from '@/lib/constants';

export default function TimelineSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section className="py-12 md:py-32 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-2xl mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-black mb-4">Disaster Timeline</h2>
          <p className="text-lg text-gray-600">
            Understanding the sequence of events and our response helps us prepare for future recovery.
          </p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-8"
        >
          {TIMELINE_EVENTS.map((event, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="flex gap-6 md:gap-8"
            >
              {/* Timeline marker */}
              <div className="flex flex-col items-center gap-4">
                <div className="w-6 h-6 rounded-full bg-red-accent flex-shrink-0 mt-2" />
                {index < TIMELINE_EVENTS.length - 1 && (
                  <div className="w-1 h-20 md:h-32 bg-gradient-to-b from-red-accent/50 to-transparent" />
                )}
              </div>

              {/* Content */}
              <div className="pb-8">
                <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-4 mb-3">
                  <time className="font-semibold text-red-accent text-sm md:text-base whitespace-nowrap">
                    {event.date}
                  </time>
                  <h3 className="text-xl md:text-2xl font-bold text-black">{event.title}</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">{event.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
