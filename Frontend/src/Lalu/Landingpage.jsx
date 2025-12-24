import React from 'react';
import { motion } from 'framer-motion';

// Easy image configuration: Simply update this URL
const HERO_IMAGE =" https://i.pinimg.com/736x/d5/55/4b/d5554bb8deb0dd3f2b85b9444e2a9d24.jpg";

const Landingpage = () => {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0"
        >
          <img
            src={HERO_IMAGE}
            alt="Luxurious resort experience"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent opacity-60" />
        </motion.div>

        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-4 tracking-tight">
            Escape to Paradise
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Experience unparalleled luxury and tranquility at our exclusive collection of world-class resorts.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 px-8 rounded-full shadow-lg transition-colors duration-300"
          >
            Explore Resorts
          </motion.button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, repeat: Infinity, repeatType: 'reverse', duration: 1.5 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white"
        >
          <svg className="w-6 h-6 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose Our Resorts
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Discover the perfect blend of luxury, comfort, and natural beauty in every destination.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Unmatched Luxury',
                description: 'Indulge in world-class amenities and personalized service that exceeds expectations.',
                icon: 'Luxury'
              },
              {
                title: 'Breathtaking Locations',
                description: 'From pristine beaches to mountain retreats, each resort offers stunning natural surroundings.',
                icon: 'Location'
              },
              {
                title: 'Culinary Excellence',
                description: 'Savor gourmet dining experiences crafted by award-winning chefs using local ingredients.',
                icon: 'Dining'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -8 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section — "View Offers" button removed */}
      <section className="py-20 px-6 bg-linear-to-r from-amber-500 to-amber-600">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center text-white"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Your Dream Vacation Awaits
          </h2>
          <p className="text-xl mb-10 max-w-2xl mx-auto">
            Book your stay today and create memories that will last a lifetime.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-amber-600 font-semibold py-3 px-10 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Book Now
          </motion.button>
        </motion.div>
      </section>
    </div>
  );
};

export default Landingpage;