import React from "react";
import { motion } from "framer-motion";

export default function Loader() {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-[#0b0b0b] z-[9999]">
      {/* Spinner */}
      <motion.div
        className="w-16 h-16 border-4 border-[#2c2c2c] border-t-[#caa969] rounded-full"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1 }}
      />

      {/* Logo Text */}
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-2xl mt-6 font-playfair text-[#caa969] tracking-widest"
      >
        DISHLY
      </motion.h1>

      {/* Subtext */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="text-gray-400 text-sm mt-2 font-poppins"
      >
        Crafting taste & elegance...
      </motion.p>
    </div>
  );
}
