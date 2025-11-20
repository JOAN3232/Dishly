import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import bgImg from "../assets/home-bg5.jpg";
import { ArrowLeft } from "lucide-react";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    login(email, password);
    navigate("/cart"); // Redirect to cart after login
  };

  return (
    <div className="min-h-screen bg-black relative overflow-hidden flex flex-col items-center justify-center">
      {/* 🌒 Background Layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#1a1a1a] to-black opacity-95"></div>
      <img
        src={bgImg}
        alt="background"
        className="absolute inset-0 w-full h-full object-cover opacity-10 blur-sm"
      />

      {/* 🟡 Mini Dishly Header */}
      <div className="absolute top-0 left-0 w-full flex justify-between items-center px-8 py-5 z-50 bg-black/60 backdrop-blur-md border-b border-[#caa969]/30">
        <h1
          onClick={() => navigate("/shop")}
          className="text-2xl font-playfair text-gold font-bold cursor-pointer"
        >
          DISHLY
        </h1>
        <button
          onClick={() => navigate("/shop")}
          className="flex items-center gap-2 text-gray-300 hover:text-gold transition"
        >
          <ArrowLeft size={18} />
          Back to Home
        </button>
      </div>

      {/* 🖤 Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative bg-[#111]/80 backdrop-blur-md rounded-2xl p-10 shadow-2xl max-w-md w-full border border-[#caa969]/30 text-center mt-20"
      >
        <h2 className="text-3xl font-playfair font-bold mb-6 text-gold">
          Welcome Back
        </h2>
        <p className="text-gray-400 text-sm mb-8">
          Login to continue your Dishly experience
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-left">
          <div>
            <label className="text-gray-300 text-sm mb-2 block">Email</label>
            <input
              type="email"
              className="w-full bg-[#222] text-white border border-gray-700 rounded-md px-4 py-3 focus:ring-2 focus:ring-gold focus:outline-none"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="text-gray-300 text-sm mb-2 block">Password</label>
            <input
              type="password"
              className="w-full bg-[#222] text-white border border-gray-700 rounded-md px-4 py-3 focus:ring-2 focus:ring-gold focus:outline-none"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.03 }}
            className="mt-6 w-full bg-gold text-black font-semibold py-3 rounded-md hover:bg-[#b8934c] transition"
          >
            Login
          </motion.button>
        </form>

        <p className="text-sm text-gray-400 mt-6">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-gold hover:underline">
            Sign Up
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
