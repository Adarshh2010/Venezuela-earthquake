'use client';

import { motion } from 'framer-motion';
import { IMPACT_CATEGORIES } from '@/lib/constants';
import { Heart, Home, Droplet, Building2 } from 'lucide-react';

const ICON_MAP: Record<string, React.ReactNode> = {
  Heart: <Heart size={40} className="text-red-accent" />,
  Home: <Home size={40} className="text-red-accent" />,
  Droplet: <Droplet size={40} className="text-red-accent" />,
  Building2: <Building2 size={40} className="text-red-accent" />,
};

export default function ImpactSection() {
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
    <section className="py-20 md:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-2xl mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-black mb-4">How Your Donation Helps</h2>
          <p className="text-lg text-gray-600">
            Every contribution directly supports critical relief services and long-term recovery.
          </p>
        </motion.div>

        {/* Impact Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {IMPACT_CATEGORIES.map((category, index) => {
            const images = [
              'https://images.unsplash.com/photo-1576091160671-112d4666f486?w=500&h=400&fit=crop',
              'https://images.unsplash.com/photo-1593113616160-e34014e67546?w=500&h=400&fit=crop',
              'https://images.unsplash.com/photo-1579154204601-01d82e9ce100?w=500&h=400&fit=crop',
              'https://images.unsplash.com/photo-1581092917360-0b2d15b28f1e?w=500&h=400&fit=crop',
            ];
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="overflow-hidden bg-white rounded-lg border border-gray-200 hover:border-red-accent/30 hover:shadow-lg transition-all duration-300"
                whileHover={{ y: -4 }}
              >
                {/* Image */}
                <div className="h-48 overflow-hidden bg-gray-200">
                  <img
                    src={images[index]}
                    alt={category.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                {/* Content */}
                <div className="p-8">
                  <div className="flex gap-4 mb-4">
                    <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 bg-red-light rounded-lg">
                      {ICON_MAP[category.icon]}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-black">{category.title}</h3>
                    </div>
                  </div>
                  <p className="text-gray-600 leading-relaxed">{category.description}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Additional info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 p-8 bg-red-light border border-red-accent/20 rounded-lg"
        >
          <h3 className="text-2xl font-bold text-black mb-4">Our Commitment</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            We maintain complete transparency about how funds are used. All donations are tracked,
            reported quarterly, and directed to maximize impact in the field. Our operations team
            ensures that relief reaches those most in need without delay.
          </p>
          <p className="text-sm text-gray-600">
            Organization registered with international humanitarian bodies. Annual audits ensure
            accountability and efficiency.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
