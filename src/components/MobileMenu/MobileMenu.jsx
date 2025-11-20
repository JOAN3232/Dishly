// Import necessary React hooks and components
import React, { useEffect, useRef } from "react";
// Import motion from framer-motion for animations
import { motion } from "framer-motion";
// Import icon components from lucide-react
import { X, User, Phone, Mail } from "lucide-react";
// Import routing components from react-router-dom
import { Link, useLocation } from "react-router-dom";

// MobileMenu component definition
export default function MobileMenu({
  open,              // Boolean to control menu visibility
  onClose,           // Function to close the menu
  onOpenProfile,     // Function to open the profile sidebar
  user,              // User object containing user data
}) {
  // Reference for the backdrop element to handle click outside
  const backdropRef = useRef(null);
  // Get current route location using useLocation hook
  const location = useLocation();
  // Define gold color constant used throughout the component
  const gold = "#caa969";

  // Effect hook to handle escape key press
  useEffect(() => {
    // If menu is not open, don't add event listener
    if (!open) return;
    // Function to handle keydown event
    const onKey = (e) => e.key === "Escape" && onClose();
    // Add event listener for escape key
    window.addEventListener("keydown", onKey);
    // Cleanup function to remove event listener
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // Effect hook to close menu when route changes
  useEffect(() => {
    onClose();
    // Disable exhaustive-deps warning as we only want to run this when pathname changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  // Handler for clicks on the backdrop
  const handleBackdropClick = (e) => {
    // Only close if click target is the backdrop itself
    if (backdropRef.current && e.target === backdropRef.current) onClose();
  };

  // Early return if menu is not open
  if (!open) return null;

  return (
    // Animated container for the entire mobile menu
    <motion.div
      initial={{ opacity: 0 }}     // Initial state: fully transparent
      animate={{ opacity: 1 }}     // Animated state: fully visible
      exit={{ opacity: 0 }}        // Exit state: fade out
      className="fixed inset-0 z-50 flex"  // Position fixed, cover entire viewport
      onMouseDown={handleBackdropClick}    // Handle clicks on backdrop
      ref={backdropRef}                    // Reference for backdrop click detection
    >
      {/* Semi-transparent backdrop with blur effect */}
      <div className="absolute inset-0 bg-black/55 backdrop-blur-sm" />

      {/* Animated drawer/sidebar component */}
      <motion.aside
        initial={{ x: "100%" }}      // Start from right side (outside viewport)
        animate={{ x: 0 }}           // Animate to x=0 (fully visible)
        exit={{ x: "100%" }}         // Exit by sliding right
        transition={{ type: "tween", duration: 0.28 }}  // Smooth animation
        className="relative ml-auto w-72 max-w-full h-full bg-[#0b0b0b] text-white shadow-2xl border-l border-[#caa969]/20 flex flex-col"
        // Styling: 72rem width, full height, dark background, gold border
      >
        {/* Header section with logo and close button */}
        <div className="p-4 flex items-center justify-between border-b border-white/6">
          {/* Logo text */}
          <div className="text-lg font-playfair" style={{ color: gold }}>
            DISHLY
          </div>
          {/* Close button with icon */}
          <button
            aria-label="Close menu"
            onClick={onClose}
            className="text-gray-300 hover:text-[#caa969] p-1 rounded"
          >
            <X size={22} /> {/* Close icon */}
          </button>
        </div>

        {/* Main content area with scroll */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {/* User account section */}
          <div className="flex items-center gap-3">
            {/* User avatar circle with first letter or default 'U' */}
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center text-xl font-semibold"
              style={{ backgroundColor: "#111", border: `2px solid ${gold}`, color: gold }}
            >
              {/* Display first letter of user's name or 'U' as fallback */}
              {user?.name?.[0]?.toUpperCase() || "U"}
            </div>
            {/* User information container */}
            <div className="flex-1">
              {/* Conditional rendering based on user authentication status */}
              {user ? (
                <>
                  {/* Display user's name */}
                  <div className="text-sm font-medium">{user.name}</div>
                  {/* Display user's email */}
                  <div className="text-xs text-gray-400">{user.email}</div>
                  {/* Profile button */}
                  <button
                    onClick={() => {
                      onOpenProfile(); // Open profile sidebar
                      onClose();       // Close mobile menu
                    }}
                    className="mt-2 text-sm px-3 py-1 rounded-md bg-[#111] hover:bg-[#171717] transition"
                  >
                    <User size={14} className="inline mr-2" />
                    View Profile
                  </button>
                </>
              ) : (
                // Login/Signup link for non-authenticated users
                <Link
                  to="/login"
                  onClick={onClose}
                  className="text-sm font-medium text-gray-200 hover:text-[#caa969]"
                >
                  Login / Sign up
                </Link>
              )}
            </div>
          </div>

          {/* Navigation menu section */}
          <nav className="space-y-4">
            {/* Navigation links list */}
            <ul className="space-y-1">
              {/* Home link */}
              <li>
                <Link
                  to="/"
                  onClick={onClose}  // Close menu when link is clicked
                  className="block px-2 py-2 rounded text-base font-medium hover:text-[#caa969]"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  onClick={onClose}
                  className="block px-2 py-2 rounded text-base font-medium hover:text-[#caa969]"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/menu"
                  onClick={onClose}
                  className="block px-2 py-2 rounded text-base font-medium hover:text-[#caa969]"
                >
                  Menu
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  onClick={onClose}
                  className="block px-2 py-2 rounded text-base font-medium hover:text-[#caa969]"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/shop"
                  onClick={onClose}
                  className="block px-2 py-2 rounded text-base font-medium hover:text-[#caa969]"
                >
                  Shop
                </Link>
              </li>
            </ul>
          </nav>

          {/* Call to Action - Book a Table button */}
          <div>
            <Link
              to="/book-table"
              onClick={onClose}  // Close menu when CTA is clicked
              className="block text-center w-full px-4 py-2 rounded-md font-semibold"
              style={{ backgroundColor: gold, color: "#000" }}  // Gold background with black text
            >
              Book A Table
            </Link>
          </div>

          {/* Contact information section */}
          <div className="pt-2 border-t border-white/6 space-y-3">
            {/* Email contact */}
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <Mail size={16} className="text-[#caa969]" />  {/* Email icon */}
              <span>support@dishly.com</span>
            </div>
            {/* Phone contact */}
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <Phone size={16} className="text-[#caa969]" />  {/* Phone icon */}
              <span>+234 900 123 4567</span>
            </div>
          </div>
        </div>

        {/* Footer section */}
        <div className="p-4 border-t border-white/6">
          <div className="flex items-center justify-between">
            {/* Copyright notice with dynamic year */}
            <div className="text-sm text-gray-300">© {new Date().getFullYear()} Dishly</div>
            {/* Version number */}
            <div className="text-sm text-gray-300">v1.0</div>
          </div>
        </div>
      </motion.aside>
    </motion.div>
  );
}
