'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Waves, MapPin, Phone, Mail, Facebook, Instagram } from 'lucide-react';

export default function Footer() {
  const links = ['Home', 'Rooms', 'Dining', 'Spa', 'Gallery', 'Contact'];

  return (
    <footer className="bg-linear-to-t from-amber-50 to-white">
      {/* Animated Wave */}
      <div className="h-12 overflow-hidden">
        <motion.svg
          className="w-full h-full text-amber-300"
          preserveAspectRatio="none"
          viewBox="0 0 100 100"
          animate={{
            d: [
              'M0,50 Q25,30 50,50 T100,50 L100,100 L0,100 Z',
              'M0,50 Q25,70 50,50 T100,50 L100,100 L0,100 Z',
            ],
          }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path fill="currentColor" opacity="0.4" />
        </motion.svg>
      </div>

      {/* Main Footer */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="bg-linear-to-r from-amber-300 via-amber-200 to-amber-300 border-t border-amber-400/70"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-amber-900">

            {/* Logo & Tagline */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center space-x-2 mb-3">
                <div className="relative">
                  <div className="w-9 h-9 bg-linear-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center">
                    <Waves className="w-5 h-5 text-white" />
                  </div>
                  <motion.div
                    className="absolute -inset-1 bg-linear-to-br from-amber-400 to-amber-600 rounded-full blur-sm"
                    animate={{ scale: [1, 1.3, 1], opacity: [0.6, 0.3, 0.6] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </div>
                <span className="text-xl font-bold text-amber-800">Novara Resorts.</span>
              </div>
              <p className="text-sm">Welcome to Novara Resort, where golden sunlight spills across lush gardens and every moment feels like a warm embrace. Nestled in serene landscapes, our sanctuary invites you to unwind in luxurious comfort, savor exquisite flavors, and create memories that linger long after your stay. Your tranquil escape begins the moment you arrive—warmly welcomed, truly relaxed.</p>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-2 text-sm"
            >
              <h3 className="font-semibold mb-3">Explore</h3>
              {links.map((link, i) => (
                <motion.a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * i }}
                  whileHover={{ x: 6 }}
                  className="block hover:text-amber-700"
                >
                  {link}
                </motion.a>
              ))}
            </motion.div>

            {/* Contact & Social */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-4"
            >
              <div className="space-y-2 text-sm">
                <p className="flex items-center gap-2"><Phone className="w-4 h-4" />9766610866</p>
                <p className="flex items-center gap-2"><Mail className="w-4 h-4" />baral.prasanna14@gmail.com</p>
                <p className="flex items-center gap-2"><MapPin className="w-4 h-4" />Lakeside-9,Pokhara</p>
              </div>

              <div className="flex gap-3">
                {/* Facebook with real link */}
                <motion.a
                  href="https://www.facebook.com/"  // Replace with your actual Facebook page URL
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: 15 }}
                  className="text-amber-700 hover:text-amber-900"
                >
                  <Facebook className="w-5 h-5" />
                </motion.a>

                {/* Instagram with real link */}
                <motion.a
                  href="https://www.instagram.com/"  // Replace with your actual Instagram profile URL
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: -15 }}
                  className="text-amber-700 hover:text-amber-900"
                >
                  <Instagram className="w-5 h-5" />
                </motion.a>
              </div>

              <motion.button
                whileHover={{ scale: 1.08, boxShadow: '0 8px 20px rgba(217,119,6,0.3)' }}
                whileTap={{ scale: 0.95 }}
                className="ml-4 px-5 py-2 bg-linear-to-r from-amber-500 to-amber-600 text-white font-medium text-sm rounded-full shadow-lg"
              >
                Book Now
              </motion.button>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Copyright */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="bg-amber-900/10 py-4 text-center text-xs text-amber-700"
      >
        © {new Date().getFullYear()} Novara Resort. All rights reserved.
      </motion.div>
    </footer>
  );
}