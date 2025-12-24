

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Hotel,
  Search,
  Calendar,
  MapPin,
  Users,
  Star,
  Bell,
  User,
  LogOut,
  Package,
  Heart,
  ChevronRight,
  Loader2,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const Dashboard = () => {
  // Form state
  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);
  const [isSearching, setIsSearching] = useState(false);

  // User state (in production: fetch from auth context or API)
  const [user, setUser] = useState({
    name: "Alexander Thompson",
    email: "alexander.thompson@example.com",
    loyaltyPoints: 2450,
    avatar: null,
  });

  // Recent bookings mock data
  const [recentBookings, setRecentBookings] = useState([
    {
      id: 1,
      hotel: "Grand Plaza Hotel",
      location: "New York, NY",
      dates: "Dec 15 – Dec 18, 2025",
      status: "Upcoming",
      rating: 4.8,
      image: null,
    },
    {
      id: 2,
      hotel: "Seaside Resort & Spa",
      location: "Miami, FL",
      dates: "Nov 02 – Nov 05, 2025",
      status: "Completed",
      rating: 4.9,
      image: null,
    },
  ]);

  const navigate = useNavigate();

  // Simulate loading user data on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser((prev) => ({ ...prev, ...JSON.parse(storedUser) }));
    }
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    setIsSearching(true);

    // Simulate API call delay
    setTimeout(() => {
      console.log("Search:", { destination, checkIn, checkOut, guests });
      setIsSearching(false);
      navigate(`/search?q=${destination}&in=${checkIn}&out=${checkOut}&guests=${guests}`);
    }, 800);
  };

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    navigate("/signin");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-amber-100 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/dashboard" className="flex items-center space-x-2">
              <div className="w-9 h-9 bg-linear-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center">
                <Hotel className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-amber-900">Novara Resorts</span>
            </Link>

            {/* User Actions */}
            <div className="flex items-center space-x-4">
              <button className="relative p-2 text-amber-700 hover:text-amber-900 transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              <div className="flex items-center space-x-3">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-semibold text-amber-900">{user.name.split(" ")[0]}</p>
                  <p className="text-xs text-amber-600">{user.loyaltyPoints.toLocaleString()} pts</p>
                </div>
                {user.avatar ? (
                  <img src={user.avatar} alt="Profile" className="w-10 h-10 rounded-full ring-2 ring-amber-300" />
                ) : (
                  <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center ring-2 ring-amber-300">
                    <User className="w-6 h-6 text-white" />
                  </div>
                )}
              </div>

              <button
                onClick={handleLogout}
                className="p-2 text-amber-700 hover:text-amber-900 transition-colors"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section with Search */}
      <section className="bg-gradient-to-r from-amber-500 to-amber-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-3">
              Welcome back, {user.name.split(" ")[0]}!
            </h1>
            <p className="text-lg mb-10 opacity-90">
              Discover luxury stays tailored to your preferences.
            </p>

            {/* Search Form */}
            <form onSubmit={handleSearch} className="bg-white rounded-2xl shadow-xl p-6 text-gray-800">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {/* Destination */}
                <div className="md:col-span-1">
                  <label className="flex items-center text-sm font-medium text-amber-700 mb-2">
                    <MapPin className="w-4 h-4 mr-1" /> Destination
                  </label>
                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="City, hotel, or resort"
                    className="w-full px-4 py-3 rounded-lg border border-amber-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition"
                    required
                  />
                </div>

                {/* Check-in */}
                <div>
                  <label className="flex items-center text-sm font-medium text-amber-700 mb-2">
                    <Calendar className="w-4 h-4 mr-1" /> Check-in
                  </label>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-amber-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition"
                    required
                  />
                </div>

                {/* Check-out */}
                <div>
                  <label className="flex items-center text-sm font-medium text-amber-700 mb-2">
                    <Calendar className="w-4 h-4 mr-1" /> Check-out
                  </label>
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-amber-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition"
                    required
                  />
                </div>

                {/* Guests */}
                <div>
                  <label className="flex items-center text-sm font-medium text-amber-700 mb-2">
                    <Users className="w-4 h-4 mr-1" /> Guests
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full px-4 py-3 rounded-lg border border-amber-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition"
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Search Button */}
                <div className="flex items-end">
                  <button
                    type="submit"
                    disabled={isSearching}
                    className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:shadow-lg flex items-center justify-center transition-all disabled:opacity-70"
                  >
                    {isSearching ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <>
                        <Search className="w-5 h-5 mr-2" />
                        Search Hotels
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Package,
              title: "My Bookings",
              desc: "View and manage your reservations",
              link: "/bookings",
              color: "from-amber-400 to-amber-500",
            },
            {
              icon: Star,
              title: "Loyalty Rewards",
              desc: "Earn points and unlock perks",
              link: "/rewards",
              color: "from-emerald-400 to-emerald-500",
            },
            {
              icon: Heart,
              title: "Saved Places",
              desc: "Your wishlist and favorites",
              link: "/saved",
              color: "from-rose-400 to-rose-500",
            },
          ].map((action, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="bg-white rounded-xl shadow-md p-6 cursor-pointer group"
              onClick={() => navigate(action.link)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 bg-gradient-to-br ${action.color} rounded-full flex items-center justify-center`}>
                  <action.icon className="w-6 h-6 text-white" />
                </div>
                <ChevronRight className="w-5 h-5 text-amber-600 group-hover:translate-x-1 transition-transform" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{action.title}</h3>
              <p className="text-sm text-gray-600">{action.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Recent Bookings */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Your Recent Bookings</h2>
          <Link to="/bookings" className="text-amber-600 hover:text-amber-700 font-medium text-sm">
            View all →
          </Link>
        </div>

        {recentBookings.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recentBookings.map((booking, idx) => (
              <motion.div
                key={booking.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="md:flex">
                  {/* Placeholder Image */}
                  <div className="md:w-1/3 bg-gradient-to-br from-amber-100 to-amber-200 border-2 border-dashed border-amber-300 rounded-xl m-4 flex items-center justify-center">
                    <Hotel className="w-12 h-12 text-amber-600" />
                  </div>

                  {/* Booking Details */}
                  <div className="p-6 md:w-2/3">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{booking.hotel}</h3>
                      <span
                        className={`px-3 py-1 text-xs font-medium rounded-full ${
                          booking.status === "Upcoming"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-green-100 text-green-800"
                        }`}
                      >
                        {booking.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 flex items-center mb-1">
                      <MapPin className="w-4 h-4 mr-1" /> {booking.location}
                    </p>
                    <p className="text-sm text-gray-600 flex items-center mb-4">
                      <Calendar className="w-4 h-4 mr-1" /> {booking.dates}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Star className="w-5 h-5 text-amber-500 fill-current" />
                        <span className="ml-1 text-sm font-semibold">{booking.rating}</span>
                      </div>
                      <button
                        onClick={() => navigate(`/booking/${booking.id}`)}
                        className="text-amber-600 hover:text-amber-700 text-sm font-medium flex items-center"
                      >
                        View Details <ChevronRight className="w-4 h-4 ml-1" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-gray-50 rounded-xl">
            <Hotel className="w-16 h-16 text-amber-300 mx-auto mb-4" />
            <p className="text-gray-600">No bookings yet. Start exploring!</p>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-amber-900 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm">&copy; 2025 Novara Resorts. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;