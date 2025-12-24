import React from 'react';
import { Clock, MapPin, Star, ChevronRight, Droplets, Leaf, Sun, Heart } from 'lucide-react';

const Spa = () => {
  const treatments = [
    {
      id: 1,
      name: 'Mountain Harmony Massage',
      duration: '90 minutes',
      price: '$280',
      description: 'A deeply restorative full-body massage using warm basalt stones and alpine herb-infused oils to release tension and promote profound relaxation.',
      category: 'Signature Treatments',
      features: ['Hot Stones', 'Alpine Herbs', 'Deep Relaxation']
    },
    {
      id: 2,
      name: 'Wildflower Radiance Facial',
      duration: '75 minutes',
      price: '$220',
      description: 'Revitalize your complexion with mountain wildflowers, glacial clay, and vitamin-rich botanicals for luminous, hydrated skin.',
      category: 'Facial Therapies',
      features: ['Anti-Aging', 'Hydration Boost', 'Natural Botanicals']
    },
    {
      id: 3,
      name: 'Pine & Cedar Body Polish',
      duration: '60 minutes',
      price: '$180',
      description: 'Gentle exfoliation with crushed pine needles and cedar wood, followed by a nourishing wrap that leaves skin refreshed and revitalized.',
      category: 'Body Treatments',
      features: ['Exfoliation', 'Deep Moisturizing', 'Forest Elements']
    },
    {
      id: 4,
      name: 'Couples Alpine Retreat',
      duration: '120 minutes',
      price: '$580',
      description: 'Share an intimate journey with side-by-side massage, private herbal bath, and sparkling wine in our mountain-view couple\'s suite.',
      category: 'Couples Experiences',
      features: ['Private Suite', 'Herbal Bath', 'Wine Service']
    }
  ];

  const facilities = [
    {
      icon: <Droplets className="w-6 h-6" />,
      title: 'Hydrotherapy Pool',
      description: 'Temperature-controlled vitality pool with underwater massage jets'
    },
    {
      icon: <Leaf className="w-6 h-6" />,
      title: 'Herbal Steam Room',
      description: 'Aromatherapy-infused steam with native alpine healing herbs'
    },
    {
      icon: <Sun className="w-6 h-6" />,
      title: 'Mountain View Terrace',
      description: 'Panoramic loungers with fresh fruit and herbal infusions'
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: 'Private Treatment Suites',
      description: '11 luxurious suites including 2 couples suites with mountain views'
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-linear-to-br from-emerald-900 via-teal-900 to-cyan-900 text-white">
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative container mx-auto px-4 py-24 md:py-32">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Sanctuary of Serenity</h1>
            <p className="text-xl md:text-2xl text-cyan-100 leading-relaxed">
              Escape to our award-winning spa where ancient mountain healing traditions meet modern wellness science, 
              creating transformative experiences for body, mind, and spirit.
            </p>
          </div>
        </div>
      </section>

      {/* Treatment Grid */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Spa Treatments</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Curated wellness journeys featuring indigenous alpine ingredients and expert therapeutic techniques
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {treatments.map((treatment) => (
              <div
                key={treatment.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="h-48 bg-linear-to-br from-teal-100 to-cyan-100 border-2 border-dashed border-cyan-200 flex items-center justify-center">
                  <span className="text-cyan-600 text-lg font-medium">{treatment.category}</span>
                </div>
                
                <div className="p-6 md:p-8">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">
                        {treatment.name}
                      </h3>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {treatment.duration}
                        </span>
                        <span className="font-semibold text-teal-600">{treatment.price}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {treatment.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {treatment.features.map((feature, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-sm font-medium"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  <button className="w-full bg-teal-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-teal-700 transition-colors duration-200 flex items-center justify-center gap-2 group">
                    View Details
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Spa Facilities</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              State-of-the-art wellness amenities designed to enhance your journey of renewal
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {facilities.map((facility, index) => (
              <div
                key={index}
                className="text-center group hover:transform hover:scale-105 transition-transform duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-100 rounded-full mb-6 group-hover:bg-teal-600 transition-colors duration-300">
                  <div className="text-teal-600 group-hover:text-white transition-colors duration-300">
                    {facility.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{facility.title}</h3>
                <p className="text-gray-600">{facility.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Spa;