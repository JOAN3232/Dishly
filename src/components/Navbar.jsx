import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import ProfileSideBar from "../components/ProfileSideBar";
import MobileMenu from "./MobileMenu/MobileMenu";


export default function Navbar() {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const gold = "#caa969";

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Menu", path: "/menu" },
    { name: "Contact", path: "/contact" },
    { name: "Shop", path: "/shop" },
  ];

  return (
    <>
      {/* 🖤 Main Navbar */}
      <nav className="w-full bg-black text-white py-5 px-6 md:px-10 flex justify-between items-center font-poppins shadow-md fixed top-0 left-0 z-50">
        {/* Left: Brand */}
        <div
          onClick={() => navigate("/")}
          className="text-3xl font-playfair tracking-wider text-gold cursor-pointer"
          style={{ color: gold }}
        >
          DISHLY
        </div>

        {/* Middle: Menu Links (Desktop only) */}
        <ul className="hidden md:flex space-x-10 text-base font-medium tracking-wide">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <li key={item.name}>
                <Link
                  to={item.path}
                  className={`transition-all duration-300 ${isActive
                      ? "text-gold border-b-2 border-gold pb-1"
                      : "text-white hover:text-gold"
                    }`}
                  style={
                    isActive ? { color: gold, borderColor: gold } : undefined
                  }
                >
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right: Book + Profile */}
        <div className="hidden md:flex items-center gap-6">
          <Link
            to="/book-table"
            className="bg-gold text-black px-6 py-2 rounded-full font-semibold hover:bg-yellow-600 transition-all duration-300 text-sm"
            style={{ backgroundColor: gold }}
          >
            Book A Table
          </Link>

          {user ? (
            <button
              onClick={() => setSidebarOpen(true)}
              className="flex items-center gap-2 text-white hover:text-gold transition"
            >
              <User size={22} />
              <span className="hidden md:inline text-sm font-medium">
                {user.name}
              </span>
            </button>
          ) : (
            <Link
              to="/login"
              className="text-sm font-medium text-white hover:text-gold transition"
            >
              Login
            </Link>
          )}
        </div>

        {/* Hamburger Menu (Mobile only) */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(true)}
        >
          <Menu size={28} />
        </button>
      </nav>

      {/* 🟡 Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex"
            onClick={(e) => {
              if (e.target === e.currentTarget) setMobileMenuOpen(false); // ✅ Click outside closes menu
            }}
          >
            {/* 🔹 Backdrop */}
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

            {/* 🔸 Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="relative ml-auto w-72 h-full bg-[#0c0c0c] text-white shadow-2xl border-l border-[#caa969]/20 flex flex-col justify-between"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-5 border-b border-[#caa969]/10">
                <h2
                  className="text-xl font-playfair font-semibold tracking-wide"
                  style={{ color: "#caa969" }}
                >
                  DISHLY
                </h2>
                <button
                  className="text-gray-400 hover:text-[#caa969]"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <X size={24} />
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto p-6 flex flex-col justify-between">
                {/* User Info */}
                <div className="flex items-center gap-3 mb-8">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-semibold"
                    style={{
                      backgroundColor: "#1a1a1a",
                      border: "2px solid #caa969",
                      color: "#caa969",
                    }}
                  >
                    {user?.name?.charAt(0)?.toUpperCase() || "U"}
                  </div>

                  <div className="flex flex-col">
                    {user ? (
                      <>
                        <span className="font-semibold">{user.name}</span>
                        <span className="text-xs text-gray-400">{user.email}</span>
                        <button
                          onClick={() => {
                            setSidebarOpen(true);
                            setMobileMenuOpen(false);
                          }}
                          className="mt-2 text-sm bg-[#1a1a1a] px-3 py-1 rounded-md hover:bg-[#222] transition"
                        >
                          View Profile
                        </button>
                      </>
                    ) : (
                      <Link
                        to="/login"
                        onClick={() => setMobileMenuOpen(false)}
                        className="text-sm font-medium text-gray-300 hover:text-[#caa969]"
                      >
                        Login / Register
                      </Link>
                    )}
                  </div>
                </div>

                {/* Navigation Links */}
                <ul className="space-y-4 text-base font-medium">
                  {menuItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                      <li key={item.name}>
                        <Link
                          to={item.path}
                          onClick={() => setMobileMenuOpen(false)}
                          className={`block transition-all ${isActive
                              ? "text-[#caa969] font-semibold"
                              : "text-gray-300 hover:text-[#caa969]"
                            }`}
                        >
                          {item.name}
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                {/* Divider */}
                <hr className="border-[#caa969]/20 my-6" />

                {/* CTA: Book a Table */}
                <Link
                  to="/book-table"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full text-center font-semibold py-2 rounded-md transition"
                  style={{ backgroundColor: "#caa969", color: "#000" }}
                >
                  Book A Table
                </Link>

                {/* Footer Info */}
                <div className="mt-8 text-xs text-gray-400 space-y-1">
                  <p>📞 +234 900 123 4567</p>
                  <p>📧 support@dishly.com</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* 🧍 Profile Sidebar */}
      <AnimatePresence>
        {sidebarOpen && user && (
          <ProfileSideBar
            user={user}
            onClose={() => setSidebarOpen(false)}
            onLogout={() => {
              logout();
              setSidebarOpen(false);
              navigate("/login");
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
}
