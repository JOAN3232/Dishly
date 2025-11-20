// Import React core
import React from "react";
// Import motion for animations
import { motion } from "framer-motion";
// Import icons from lucide-react library
import {
  X,            // Close icon
  Settings,     // Settings icon
  HelpCircle,   // Help icon
  CalendarDays, // Calendar icon
  Edit3,        // Edit icon
  LogOut,       // Logout icon
} from "lucide-react";
// Import navigation hook from react-router
import { useNavigate } from "react-router-dom";

// ProfileSideBar component definition
export default function ProfileSideBar({ 
  user,     // User object containing user details
  onClose,  // Function to close the sidebar
  onLogout  // Function to handle logout
}) {
  // Hook for programmatic navigation
  const navigate = useNavigate();
  // Define gold color used throughout the component
  const gold = "#caa969";

  // Helper function to handle navigation and sidebar closing
  const handleNavigate = (path) => {
    navigate(path);          // Navigate to the specified path
    onClose();              // Close the sidebar after navigation
  };

  return (
    // Animated sidebar container
    <motion.div
      initial={{ x: "100%" }}      // Start position (off-screen right)
      animate={{ x: 0 }}           // Animated position (fully visible)
      exit={{ x: "100%" }}         // Exit position (slide out right)
      transition={{ duration: 0.3 }} // Animation duration
      className="fixed top-0 right-0 w-80 h-full bg-[#0c0c0c] text-white shadow-2xl border-l border-[#caa969]/30 z-50 flex flex-col justify-between overflow-y-auto"
      // Styling: Fixed position, 80rem width, full height, dark background with gold border
    >
      {/* Header Section */}
      <div className="p-6">
        {/* Close button with hover effect */}
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-[#caa969] transition mb-6"
        >
          <X size={26} /> {/* Close icon */}
        </button>

        {/* User Information Section */}
        <div className="flex flex-col items-center text-center space-y-3 mb-10">
          {/* User Avatar Circle */}
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center text-3xl font-semibold"
            style={{
              backgroundColor: "#1a1a1a",
              border: `2px solid ${gold}`,
              color: gold,
            }}
          >
            {/* Display first letter of user's name or fallback to 'U' */}
            {user?.name?.charAt(0)?.toUpperCase() || "U"}
          </div>
          {/* User's display name */}
          <h2
            className="text-xl font-semibold font-playfair"
            style={{ color: gold }}
          >
            {user?.name || "User Name"} {/* Display user's name or fallback */}
          </h2>
          {/* User's email */}
          <p className="text-sm text-gray-400">
            {user?.email || "user@email.com"} {/* Display email or fallback */}
          </p>
          {/* Membership information */}
          <p className="text-xs text-gray-500">
            Member since: {user?.joinDate || "2024"} {/* Show join date or fallback */}
          </p>

          {/* Edit Profile Button with animation */}
    
        </div>

        {/* Navigation Menu Section */}
        <div className="space-y-6 text-sm">
          {/* Settings Navigation Item */}
          <div
            onClick={() => handleNavigate("/settings")}
            className="flex items-center gap-3 cursor-pointer hover:text-[#caa969] transition"
          >
            <Settings size={20} /> {/* Settings icon */}
            <span className="font-medium">Settings</span>
          </div>

          {/* Help Center Navigation Item */}
          <div
            onClick={() => handleNavigate("/help-center")}
            className="flex items-center gap-3 cursor-pointer hover:text-[#caa969] transition"
          >
            <HelpCircle size={20} /> {/* Help icon */}
            <span className="font-medium">Help Center</span>
          </div>

          {/* Book Table Navigation Item */}
          <div
            onClick={() => handleNavigate("/book-table")}
            className="flex items-center gap-3 cursor-pointer hover:text-[#caa969] transition"
          >
            <CalendarDays size={20} /> {/* Calendar icon */}
            <span className="font-medium">Book a Table</span>
          </div>
        </div>
      </div>


      {/* Logout Section */}
      <div className="p-6 border-t border-[#caa969]/20">
        {/* Animated Logout Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}  // Scale up slightly on hover
          onClick={() => {
            onLogout();      // Execute logout function
            onClose();       // Close the sidebar
            navigate("/");   // Navigate to home page
          }}
          className="w-full py-3 rounded-md font-semibold flex items-center justify-center gap-2 transition"
          style={{ backgroundColor: gold, color: "#000" }}
        >
          <LogOut size={20} /> {/* Logout icon */}
          Logout
        </motion.button>
      </div>
    </motion.div>
  );
}
