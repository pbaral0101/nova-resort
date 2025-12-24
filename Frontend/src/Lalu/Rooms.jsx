'use client';

import React, { useState, useEffect } from 'react';
import { Bed, Wifi, Coffee, Waves, Users, Star } from 'lucide-react';

const roomTypes = [
  {
    id: 1,
    title: 'Deluxe Ocean View',
    description: 'Experience breathtaking ocean views from your private balcony. Spacious room with king bed and modern amenities.',
    price: '$350',
    capacity: '2 Adults',
    amenities: ['Ocean View', 'Private Balcony', 'King Bed', 'Mini Bar'],
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1611892441792-94b5f3e1b6e8?w=800&h=600&fit=crop' // Add your photo URL here
  },
  {
    id: 2,
    title: 'Garden Suite',
    description: 'Surrounded by lush tropical gardens, this suite offers tranquility and direct pool access.',
    price: '$280',
    capacity: '2 Adults + 1 Child',
    amenities: ['Garden View', 'Pool Access', 'Queen Bed', 'Kitchenette'],
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop' // Add your photo URL here
  },
  {
    id: 3,
    title: 'Family Bungalow',
    description: 'Perfect for families, featuring separate living area and children\'s bedroom with bunk beds.',
    price: '$450',
    capacity: '4 Adults + 2 Children',
    amenities: ['Separate Rooms', 'Living Area', 'Play Area', 'Full Kitchen'],
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop' // Add your photo URL here
  },
  {
    id: 4,
    title: 'Presidential Suite',
    description: 'The pinnacle of luxury with panoramic views, private jacuzzi, and personal butler service.',
    price: '$850',
    capacity: '2 Adults',
    amenities: ['Panoramic View', 'Private Jacuzzi', 'Butler Service', 'Dining Room'],
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1618777712562-5df8c3e5e9a6?w=800&h=600&fit=crop' // Add your photo URL here
  }
];

const heroImages = [
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&h=900&fit=crop', // Ocean
  'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1600&h=900&fit=crop', // Garden
  'https://images.unsplash.com/photo-1534612899740-55c821a90143?w=1600&h=900&fit=crop', // Pool
  'https://images.unsplash.com/photo-1618777712562-5df8c3e5e9a6?w=1600&h=900&fit=crop'  // Suite
];

const RoomCard = ({ room }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative overflow-hidden rounded-2xl shadow-xl bg-white cursor-pointer transition-transform duration-300 hover:-translate-y-2"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative h-64 overflow-hidden">
        {/* Room Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-500"
          style={{ 
            backgroundImage: `url(${room.image})`,
            transform: isHovered ? 'scale(1.05)' : 'scale(1)'
          }}
        />

        {/* Dark overlay with hover effect */}
        <div className={`absolute inset-0 bg-linear-to-t from-black/60 to-transparent z-10 transition-opacity duration-300 ${isHovered ? 'opacity-90' : 'opacity-70'}`} />

        {/* Rating badge */}
        <div className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
          <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
          <span className="text-sm font-semibold">{room.rating}</span>
        </div>

        {/* Title and price */}
        <div className={`absolute bottom-4 left-4 z-20 text-white transition-transform duration-300 ${isHovered ? 'translate-x-3' : ''}`}>
          <h3 className="text-2xl font-bold mb-1">{room.title}</h3>
          <p className="text-sm opacity-90">{room.price}/night</p>
        </div>
      </div>

      <div className="p-6">
        <p className="text-gray-600 mb-4">{room.description}</p>
        
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <Users className="w-4 h-4" />
          <span>{room.capacity}</span>
        </div>

        <div className={`grid grid-cols-2 gap-2 transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-70'}`}>
          {room.amenities.map((amenity, idx) => (
            <div key={idx} className="flex items-center gap-2 text-sm">
              <div className="w-1 h-1 bg-teal-500 rounded-full" />
              <span className="text-gray-700">{amenity}</span>
            </div>
          ))}
        </div>

        <button className="mt-6 w-full bg-linear-to-r from-teal-500 to-blue-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow duration-300">
          Book Now
        </button>
      </div>
    </div>
  );
};

export default function Rooms() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="relative h-screen overflow-hidden">
          <div className="absolute inset-0">
            {heroImages.map((img, index) => (
              <div
                key={index}
                className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
                style={{ 
                  backgroundImage: `url(${img})`,
                  opacity: currentSlide === index ? 1 : 0
                }}
              />
            ))}
            {/* Gradient overlay for all slides */}
            <div className="absolute inset-0 bg-linear-to-br from-blue-600/70 via-teal-600/50 to-purple-700/70" />
          </div>

          <div className="relative h-full flex items-center justify-center px-4">
            <div className="text-center text-white max-w-4xl">
              <h1 className="text-5xl md:text-7xl font-bold mb-6">
                Luxury Rooms & Suites
              </h1>
              <p className="text-xl md:text-2xl mb-8 opacity-90">
                Discover your perfect retreat in paradise
              </p>
              <button className="bg-white text-teal-600 px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300">
                Explore Rooms
              </button>
            </div>

            {/* Slide indicators */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2">
              {heroImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    currentSlide === index ? 'bg-white w-8' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-gray-50 to-transparent" />
        </section>

        {/* Features Section */}
        <section className="py-20 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Resort Amenities
              </h2>
              <p className="text-xl text-gray-600">
                Everything you need for an unforgettable stay
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: Wifi, title: 'High-Speed WiFi', desc: 'Complimentary throughout the resort' },
                { icon: Waves, title: 'Private Beach', desc: 'Exclusive access for guests' },
                { icon: Coffee, title: '24/7 Room Service', desc: 'Gourmet dining at your doorstep' },
                { icon: Bed, title: 'Premium Bedding', desc: 'Luxurious comfort guaranteed' }
              ].map((feature, index) => (
                <div
                  key={index}
                  className="text-center p-6 rounded-2xl bg-gray-50 hover:bg-teal-50 transition-colors duration-300"
                >
                  <div className="w-16 h-16 mx-auto mb-4 bg-teal-100 rounded-full flex items-center justify-center">
                    <feature.icon className="w-8 h-8 text-teal-600" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Rooms Gallery */}
        <section className="py-20 px-4 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Our Room Collection
              </h2>
              <p className="text-xl text-gray-600">
                Choose from our carefully curated selection of accommodations
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {roomTypes.map((room) => (
                <RoomCard key={room.id} room={room} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 bg-linear-to-r from-teal-600 to-blue-700">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 classnaam="text-4xl md:text-5xl font-bold mb-6">
              Ready for Your Paradise Escape?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Book your dream vacation today and create memories that last a lifetime
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-teal-600 px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:scale-105 active:scale-95 transition-transform">
                Check Availability
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition-colors">
                View Special Offers
              </button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

