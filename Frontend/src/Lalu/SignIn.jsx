"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Waves,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  Chrome,
  Apple,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { apiRequest } from "../Service/api";

export default function SignIn() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Basic validation
    if (!email || !password) {
      setError("Please fill in all fields");
      setIsLoading(false);
      return;
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address");
      setIsLoading(false);
      return;
    }

    try {
      // Make API call to login endpoint
      const res = await apiRequest.post("/users/login", {
        email: email,
        password: password,
      });

      console.log("Login successful:", res.data);

      // Store token and user data if needed
      if (res.data.token) {
        localStorage.setItem("authToken", res.data.token);

        // Store user data if returned
        if (res.data.user) {
          localStorage.setItem("user", JSON.stringify(res.data.user));
        }

        // Handle remember me functionality
        if (rememberMe) {
          localStorage.setItem("rememberMe", "true");
        } else {
          localStorage.removeItem("rememberMe");
        }
      }

      // Redirect to dashboard or home page
      navigate("/dashboard"); // Change this to your desired redirect path
    } catch (error) {
      console.error("Login error:", error);
      setError(
        error.response?.data?.message ||
          error.message ||
          "Invalid email or password. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Optional: Add social login handlers
  const handleGoogleLogin = () => {
    // Implement Google OAuth logic here
    console.log("Google login clicked");
    // You might redirect to OAuth endpoint or use a popup
  };

  const handleAppleLogin = () => {
    // Implement Apple OAuth logic here
    console.log("Apple login clicked");
  };

  return (
    <>
      {/* Full-screen background */}
      <div className="min-h-screen bg-linear-to-br from-amber-50 via-yellow-50 to-amber-100 flex items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          {/* Card */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-8">
            {/* Logo & Title */}
            <div className="flex flex-col items-center mb-8">
              <div className="w-12 h-12 bg-linear-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center mb-3">
                <Waves className="w-7 h-7 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-amber-900">
                Welcome Back
              </h1>
              <p className="text-amber-700 text-sm mt-1">
                Sign in to your Novara Resorts account
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-5 h-5 text-amber-600" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  required
                  disabled={isLoading}
                  className="w-full pl-11 pr-4 py-3 rounded-lg border border-amber-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition disabled:opacity-60"
                />
              </div>

              {/* Password */}
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-5 h-5 text-amber-600" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  required
                  disabled={isLoading}
                  className="w-full pl-11 pr-12 py-3 rounded-lg border border-amber-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition disabled:opacity-60"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={isLoading}
                  className="absolute right-3 top-3 text-amber-600 hover:text-amber-800 disabled:opacity-60"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>

              {/* Remember & Forgot */}
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    disabled={isLoading}
                    className="w-4 h-4 text-amber-600 rounded focus:ring-amber-500 disabled:opacity-60"
                  />
                  <span className="text-amber-800">Remember me</span>
                </label>
                <Link
                  to="/forgot-password"
                  className="text-amber-600 hover:text-amber-800 font-medium"
                >
                  Forgot password?
                </Link>
              </div>

              {/* Error Message */}
              {error && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-red-600 text-sm text-center bg-red-50 p-2 rounded-lg"
                >
                  {error}
                </motion.p>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 bg-linear-to-r from-amber-500 to-amber-600 text-white font-semibold rounded-lg shadow-md hover:shadow-lg flex items-center justify-center transition disabled:opacity-70"
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  "Sign In"
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center my-6">
              <div className="flex-1 border-t border-amber-200"></div>
              <span className="px-3 text-xs text-amber-600">OR</span>
              <div className="flex-1 border-t border-amber-200"></div>
            </div>

            {/* Social Login */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={handleGoogleLogin}
                disabled={isLoading}
                className="flex items-center justify-center space-x-2 py-2 border border-amber-300 rounded-lg text-amber-800 hover:bg-amber-50 transition disabled:opacity-60"
              >
                <Chrome className="w-5 h-5" />
                <span className="text-sm font-medium">Google</span>
              </button>
              <button
                onClick={handleAppleLogin}
                disabled={isLoading}
                className="flex items-center justify-center space-x-2 py-2 border border-amber-300 rounded-lg text-amber-800 hover:bg-amber-50 transition disabled:opacity-60"
              >
                <Apple className="w-5 h-5" />
                <span className="text-sm font-medium">Apple</span>
              </button>
            </div>

            {/* Sign Up Link */}
            <p className="mt-6 text-center text-sm text-amber-700">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="font-semibold text-amber-600 hover:text-amber-800"
              >
                Sign Up
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </>
  );
}
