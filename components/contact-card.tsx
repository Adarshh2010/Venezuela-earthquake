'use client';

import { motion } from 'framer-motion';
import { TEAM_MEMBERS } from '@/lib/constants';
import { Mail } from 'lucide-react';

export default function ContactCard() {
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
      className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
    >
      {TEAM_MEMBERS.map((member, index) => (
        <motion.div
          key={index}
          variants={itemVariants}
          whileHover={{ y: -8 }}
          className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-2xl hover:border-red-accent/30 transition-all duration-300 relative"
        >
          {/* Top Decorative Bar */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-red-500 to-red-accent" />
          
          {/* Content */}
          <div className="p-8 pt-10 flex flex-col h-full">
            <div className="flex-grow">
              {/* Name */}
              <h3 className="text-3xl font-extrabold text-black mb-2 tracking-tight">{member.name}</h3>

              {/* Role */}
              <div className="inline-block px-3 py-1 bg-red-accent/10 rounded-full mb-6">
                <p className="text-red-accent font-bold text-xs uppercase tracking-wider">{member.role}</p>
              </div>

              {/* Bio */}
              <p className="text-gray-600 text-sm leading-relaxed mb-8">{member.bio}</p>
            </div>

            {/* Contact Links */}
            <div className="space-y-4 mt-auto">
              {/* Email */}
              <a
                href={`mailto:${member.email}`}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl text-sm text-gray-700 hover:text-red-accent hover:bg-red-50 transition-colors group"
              >
                <div className="bg-white p-2 rounded-lg shadow-sm group-hover:text-red-accent transition-colors">
                  <Mail size={18} className="text-gray-400 group-hover:text-red-accent transition-colors" />
                </div>
                <span className="font-medium truncate">{member.email}</span>
              </a>

              {/* Social Links */}
              <div className="flex justify-end pt-2">
                <motion.a
                  href={member.social.linkedin}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 bg-gray-50 hover:bg-[#0077b5] hover:text-white rounded-lg transition-all text-gray-400"
                  aria-label="LinkedIn"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </motion.a>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
