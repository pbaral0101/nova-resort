"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Waves } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Navbar - Light Yellow */}
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 bg-yellow-50/95 backdrop-blur-sm shadow-sm"
      >
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-16">
          {/* Logo */}
          <a href="/" className="flex items-center space-x-2">
            <div className="w-9 h-9 bg-linear-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center">
              <Waves className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-amber-800">Novara Resorts</span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <a
              href="/"
              className="text-amber-800 hover:text-amber-600 transition-colors"
            >
              Home
            </a>
            <a
              href="/rooms"
              className="text-amber-800 hover:text-amber-600 transition-colors"
            >
              Rooms
            </a>
            <a
              href="/dining"
              className="text-amber-800 hover:text-amber-600 transition-colors"
            >
              Dining
            </a>
            <a
              href="/spa"
              className="text-amber-800 hover:text-amber-600 transition-colors"
            >
              Spa
            </a>
            <a
              href="/contact"
              className="text-amber-800 hover:text-amber-600 transition-colors"
            >
              Contact
            </a>

            {/* Action Buttons */}
            <div className="flex items-center space-x-3">
              <a
                href="/signin"
                className="px-4 py-2 text-amber-700 border border-amber-300 rounded-full text-sm font-medium hover:bg-amber-50 transition"
              >
                Sign In
              </a>
              <a
                href="/signup"
                className="px-4 py-2 bg-linear-to-r from-amber-500 to-amber-600 text-white text-sm font-medium rounded-full shadow hover:shadow-md transition"
              >
                Sign Up
              </a>
              <a
                href="/book"
                className="px-5 py-2 bg-linear-to-r from-amber-600 to-amber-700 text-white text-sm font-medium rounded-full shadow hover:shadow-lg transition"
              >
                Book Now
              </a>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-amber-800 focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden bg-yellow-50 border-t border-yellow-200"
            >
              <div className="px-4 py-4 space-y-2">
                <a
                  href="/"
                  onClick={() => setIsOpen(false)}
                  className="block py-2 text-amber-900 font-medium"
                >
                  Home
                </a>
                <a
                  href="/rooms"
                  onClick={() => setIsOpen(false)}
                  className="block py-2 text-amber-900 font-medium"
                >
                  Rooms
                </a>
                <a
                  href="/dining"
                  onClick={() => setIsOpen(false)}
                  className="block py-2 text-amber-900 font-medium"
                >
                  Dining
                </a>
                <a
                  href="/spa"
                  onClick={() => setIsOpen(false)}
                  className="block py-2 text-amber-900 font-medium"
                >
                  Spa
                </a>
                <a
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="block py-2 text-amber-900 font-medium"
                >
                  Contact
                </a>

                <div className="pt-3 space-y-2 border-t border-yellow-200">
                  <a
                    href="/signin"
                    onClick={() => setIsOpen(false)}
                    className="block w-full text-center py-2 text-amber-700 border border-amber-300 rounded-lg font-medium"
                  >
                    Sign In
                  </a>
                  <a
                    href="/signup"
                    onClick={() => setIsOpen(false)}
                    className="block w-full text-center py-2 bg-linear-to-r from-amber-500 to-amber-600 text-white rounded-lg font-medium"
                  >
                    Sign Up
                  </a>
                  <a
                    href="/book"
                    onClick={() => setIsOpen(false)}
                    className="block w-full text-center py-2 bg-linear-to-r from-amber-600 to-amber-700 text-white rounded-lg font-medium shadow"
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Spacer to prevent content overlap */}
      <div className="h-16" />
    </>
  );
}
