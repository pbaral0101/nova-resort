import React from 'react';
import { Clock, MapPin, Phone, Star, ChevronRight } from 'lucide-react';

const Dining = () => {
  const restaurants = [
    {
      id: 1,
      name: 'The Ocean Terrace',
      type: 'Fine Dining • Seafood & International',
      description: 'Experience exquisite coastal cuisine with panoramic ocean views. Our signature restaurant features fresh seafood, premium cuts, and an extensive wine selection.',
      rating: 4.8,
      hours: '6:00 PM - 11:00 PM',
      highlight: 'Signature Restaurant',
      image: 'ocean-terrace',
      features: ['Ocean View', 'Live Music', 'Wine Cellar'],
      chefSpecial: 'Grilled Local Lobster with Citrus Butter'
    },
    {
      id: 2,
      name: 'Palm Garden Café',
      type: 'All-Day Dining • International Buffet',
      description: 'Casual dining amidst tropical gardens. Enjoy breakfast, lunch, and dinner with live cooking stations and international specialties.',
      rating: 4.6,
      hours: '6:30 AM - 10:30 PM',
      highlight: 'Family Friendly',
      image: 'palm-garden',
      features: ['Outdoor Seating', 'Kids Menu', 'Live Stations'],
      chefSpecial: 'Custom Pasta Station'
    },
    {
      id: 3,
      name: 'Sushi & Sake Bar',
      type: 'Japanese • Sushi & Robatayaki',
      description: 'Authentic Japanese cuisine featuring premium sushi, sashimi, and robatayaki grilled specialties. Pair with our curated sake collection.',
      rating: 4.9,
      hours: '12:00 PM - 3:00 PM • 6:00 PM - 11:00 PM',
      highlight: 'Chef\'s Table Available',
      image: 'sushi-bar',
      features: ['Omakase Menu', 'Sake Pairing', 'Private Dining'],
      chefSpecial: '12-Course Omakase Experience'
    },
    {
      id: 4,
      name: 'Beach Grill',
      type: 'Casual • Grill & Bar',
      description: 'Relaxed beachfront dining with grilled specialties, tropical cocktails, and sunset views. Perfect for lunch or casual dinner.',
      rating: 4.7,
      hours: '11:00 AM - 10:00 PM',
      highlight: 'Beachfront Location',
      image: 'beach-grill',
      features: ['Barefoot Dining', 'Craft Cocktails', 'Sunset Views'],
      chefSpecial: 'Wagyu Beef Burger with Truffle Fries'
    }
  ];

  const amenities = [
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Extended Hours',
      description: 'Multiple venues open from early morning until late night'
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: 'Award-Winning',
      description: 'Recognized for culinary excellence and exceptional service'
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Prime Locations',
      description: 'Oceanfront, garden, and beach settings throughout the resort'
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Room Service',
      description: '24-hour in-room dining with full restaurant menus'
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white">
        <div className="absolute inset-0 bg-linear-to-r from-black/70 to-black/30" />
        <div className="relative container mx-auto px-4 py-24 md:py-32">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Culinary Excellence</h1>
            <p className="text-xl md:text-2xl text-gray-200 leading-relaxed">
              Embark on a gastronomic journey through our collection of world-class restaurants, 
              each offering unique flavors, ambiance, and unforgettable dining experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Restaurant Grid */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {restaurants.map((restaurant) => (
              <div
                key={restaurant.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="relative h-64 bg-gray-200 border-2 border-dashed border-gray-300">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-gray-400 text-lg">{restaurant.image}</span>
                  </div>
                  {restaurant.highlight && (
                    <div className="absolute top-4 right-4 bg-amber-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {restaurant.highlight}
                    </div>
                  )}
                </div>
                
                <div className="p-6 md:p-8">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">
                        {restaurant.name}
                      </h3>
                      <p className="text-amber-600 font-medium">{restaurant.type}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                      <span className="font-semibold text-gray-900">{restaurant.rating}</span>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {restaurant.description}
                  </p>

                  <div className="space-y-4 mb-6">
                    <div>
                      <p className="text-sm font-semibold text-gray-700 mb-1">Chef's Special</p>
                      <p className="text-gray-900">{restaurant.chefSpecial}</p>
                    </div>
                    
                    <div>
                      <p className="text-sm font-semibold text-gray-700 mb-1">Operating Hours</p>
                      <p className="text-gray-900 flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        {restaurant.hours}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {restaurant.features.map((feature, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-sm font-medium"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  <button className="w-full bg-amber-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-amber-700 transition-colors duration-200 flex items-center justify-center gap-2 group">
                    View Menu
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Dining Amenities</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our comprehensive dining program ensures every culinary need is met with exceptional quality and service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {amenities.map((amenity, index) => (
              <div
                key={index}
                className="text-center group hover:transform hover:scale-105 transition-transform duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-6 group-hover:bg-amber-600 transition-colors duration-300">
                  <div className="text-amber-600 group-hover:text-white transition-colors duration-300">
                    {amenity.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{amenity.title}</h3>
                <p className="text-gray-600">{amenity.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Dining;