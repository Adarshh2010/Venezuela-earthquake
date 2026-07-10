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
      className="grid grid-cols-1 md:grid-cols-3 gap-8"
    >
      {TEAM_MEMBERS.map((member, index) => (
        <motion.div
          key={index}
          variants={itemVariants}
          whileHover={{ y: -8 }}
          className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
        >
          {/* Avatar Placeholder */}
          <div className="aspect-square bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center text-gray-600 font-bold text-4xl">
            {member.name.charAt(0)}
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Name */}
            <h3 className="text-2xl font-bold text-black mb-2">{member.name}</h3>

            {/* Role */}
            <p className="text-red-accent font-semibold text-sm mb-4">{member.role}</p>

            {/* Bio */}
            <p className="text-gray-600 text-sm leading-relaxed mb-6">{member.bio}</p>

            {/* Contact Links */}
            <div className="space-y-3">
              {/* Email */}
              <a
                href={`mailto:${member.email}`}
                className="flex items-center gap-3 text-sm text-gray-700 hover:text-red-accent transition-colors group"
              >
                <Mail
                  size={18}
                  className="text-gray-400 group-hover:text-red-accent transition-colors"
                />
                <span className="truncate">{member.email}</span>
              </a>

              {/* Social Links */}
              <div className="flex gap-3 pt-3 border-t border-gray-200">
                <motion.a
                  href={member.social.twitter}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600 hover:text-black"
                  aria-label="Twitter"
                >
                  <svg className="w-4.5 h-4.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.25 7-7 7-7z" />
                  </svg>
                </motion.a>
                <motion.a
                  href={member.social.linkedin}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600 hover:text-black"
                  aria-label="LinkedIn"
                >
                  <svg className="w-4.5 h-4.5" fill="currentColor" viewBox="0 0 24 24">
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
