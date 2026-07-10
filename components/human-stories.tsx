'use client';

import { motion } from 'framer-motion';
import { HUMAN_STORIES } from '@/lib/constants';

export default function HumanStories() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: 'easeOut' },
    },
  };

  return (
    <section className="py-12 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-3xl mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-black mb-4">Why We Do This</h2>
          <p className="text-lg text-gray-600">
            These are the voices behind the numbers. Real people whose lives have been touched by this crisis—and by your generosity.
          </p>
        </motion.div>

        {/* Stories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
        >
          {HUMAN_STORIES.map((story, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-gray-50 rounded-lg overflow-hidden border border-gray-200 hover:border-red-accent/50 hover:shadow-xl transition-all duration-300"
              whileHover={{ y: -8 }}
            >
              {/* Image */}
              <div className="h-64 overflow-hidden bg-gray-300">
                <img
                  src={story.image}
                  alt={story.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />
              </div>

              {/* Content */}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-black mb-1">{story.name}</h3>
                <p className="text-sm text-red-accent font-semibold mb-6">{story.location}</p>

                {/* Story Quote */}
                <p className="text-gray-700 leading-relaxed italic text-base">
                  {story.story}
                </p>

                {/* Badge */}
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <p className="text-xs uppercase tracking-wider text-gray-600 font-semibold">
                    ✓ Verified story from field team
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 p-12 bg-gradient-to-r from-red-light to-white border border-red-accent/30 rounded-lg text-center"
        >
          <h3 className="text-2xl font-bold text-black mb-3">These Stories Can Continue</h3>
          <p className="text-gray-700 max-w-2xl mx-auto mb-6">
            For every person we&apos;ve helped, there are hundreds more waiting. Your donation doesn&apos;t just change one life—it echoes through entire communities.
          </p>
          <a
            href="#donate"
            className="inline-block px-8 py-4 bg-red-accent text-white font-bold rounded-lg hover:bg-red-600 transition-all hover:scale-105 shadow-lg"
          >
            Help Write the Next Story
          </a>
        </motion.div>
      </div>
    </section>
  );
}
