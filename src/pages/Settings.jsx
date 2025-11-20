import React, { useState } from "react";
import { motion } from "framer-motion";
import { Moon, Sun, Bell, CreditCard, Trash2, Save } from "lucide-react";

export default function Settings() {
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);

  const gold = "#caa969";

  return (
    <div className="min-h-screen bg-[#0c0c0c] text-white font-poppins px-6 py-10 md:px-20">
      <h1 className="text-3xl font-playfair text-center mb-10" style={{ color: gold }}>
        Account Settings
      </h1>

      <div className="max-w-2xl mx-auto space-y-10">
        {/* 🧍 Account Info */}
        <section className="bg-[#1a1a1a] p-6 rounded-xl border border-[#caa969]/20">
          <h2 className="text-xl font-semibold mb-4" style={{ color: gold }}>
            Profile Information
          </h2>
          <div className="space-y-4">
            <div>
              <label className="text-gray-400 text-sm">Full Name</label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full mt-1 bg-[#111] border border-[#333] text-white rounded-md px-3 py-2 focus:border-[#caa969] outline-none"
              />
            </div>

            <div>
              <label className="text-gray-400 text-sm">Email Address</label>
              <input
                type="email"
                placeholder="john@email.com"
                className="w-full mt-1 bg-[#111] border border-[#333] text-white rounded-md px-3 py-2 focus:border-[#caa969] outline-none"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              className="bg-[#caa969] text-black font-semibold px-5 py-2 rounded-md hover:bg-[#b8934c] transition mt-3"
            >
              <Save size={16} className="inline mr-2" />
              Save Changes
            </motion.button>
          </div>
        </section>

        {/* 🎨 Preferences */}
        <section className="bg-[#1a1a1a] p-6 rounded-xl border border-[#caa969]/20">
          <h2 className="text-xl font-semibold mb-4" style={{ color: gold }}>
            Preferences
          </h2>

          <div className="flex items-center justify-between py-2">
            <span className="text-gray-300">Dark Mode</span>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setDarkMode(!darkMode)}
              className="flex items-center gap-2 text-sm px-3 py-2 border border-[#caa969]/30 rounded-md hover:bg-[#222]"
            >
              {darkMode ? <Moon size={18} /> : <Sun size={18} />}
              {darkMode ? "Enabled" : "Disabled"}
            </motion.button>
          </div>

          <div className="flex items-center justify-between py-2">
            <span className="text-gray-300">Notifications</span>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setNotifications(!notifications)}
              className="flex items-center gap-2 text-sm px-3 py-2 border border-[#caa969]/30 rounded-md hover:bg-[#222]"
            >
              <Bell size={18} />
              {notifications ? "On" : "Off"}
            </motion.button>
          </div>
        </section>

        {/* 💳 Payment */}
        <section className="bg-[#1a1a1a] p-6 rounded-xl border border-[#caa969]/20">
          <h2 className="text-xl font-semibold mb-4" style={{ color: gold }}>
            Payment & Address
          </h2>
          <p className="text-gray-400 text-sm mb-4">
            Manage your saved cards or delivery addresses.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="bg-[#caa969] text-black font-semibold px-5 py-2 rounded-md hover:bg-[#b8934c] transition"
          >
            <CreditCard size={16} className="inline mr-2" />
            Manage Payment
          </motion.button>
        </section>

        {/* ⚠️ Danger Zone */}
        <section className="bg-[#1a1a1a] p-6 rounded-xl border border-red-500/30">
          <h2 className="text-xl font-semibold mb-4 text-red-500">Danger Zone</h2>
          <p className="text-gray-400 text-sm mb-4">
            Once deleted, your account cannot be recovered.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="bg-red-600 text-white font-semibold px-5 py-2 rounded-md hover:bg-red-700 transition"
          >
            <Trash2 size={16} className="inline mr-2" />
            Delete Account
          </motion.button>
        </section>
      </div>
    </div>
  );
}
