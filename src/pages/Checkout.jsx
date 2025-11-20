// ✅ Import dependencies and assets
import React, { useState, useEffect } from "react"; // React core and hooks
import { motion, AnimatePresence } from "framer-motion"; // Animation library
import Navbar from "../components/Navbar"; // Navbar component
import { useCart } from "../context/CartContext"; // Access cart state
import { useAuth } from "../context/AuthContext"; // Access logged-in user
import { CheckCircle, X, Instagram, Twitter, Facebook } from "lucide-react"; // Icons
import { useNavigate } from "react-router-dom"; // For page navigation
import bgImg from "../assets/home-bg5.jpg"; // Background image for header

// =======================
// MAIN COMPONENT START
// =======================
export default function Checkout() {
  const navigate = useNavigate(); // Hook for redirecting users to other pages

  // 🔹 Get cart items, total price, and clearCart method from CartContext
  const { items: cartItems, totalPrice, clearCart } = useCart();

  // 🔹 Get the current user from AuthContext
  const { user } = useAuth();

  // 🔹 Form data state (pre-fills user info if available)
  const [formData, setFormData] = useState({
    name: user?.name || "", // User name (from context if logged in)
    email: user?.email || "", // User email (from context if logged in)
    address: "", // Address input
    phone: "", // Phone number input
  });

  // 🔹 State for controlling success modal visibility
  const [orderPlaced, setOrderPlaced] = useState(false);

  // 🔹 Flag to delay page rendering until data is ready
  const [isReady, setIsReady] = useState(false);

  // 🧠 Wait 300ms before setting isReady = true
  useEffect(() => {
    const timer = setTimeout(() => setIsReady(true), 300);
    return () => clearTimeout(timer); // Clean up timer
  }, []);

  // 🚦 Redirect user if they are not logged in or cart is empty
  useEffect(() => {
    if (isReady && (!user || cartItems.length === 0)) {
      navigate("/cart"); // Take user back to cart
    }
  }, [isReady, user, cartItems, navigate]);

  // ⏳ While contexts are still loading, show loading screen
  if (!isReady) {
    return (
      <div className="h-screen flex items-center justify-center bg-black text-white font-playfair text-2xl">
        Loading checkout...
      </div>
    );
  }

  // 📩 Handle form input changes
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // 💾 Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent default form reload
    localStorage.setItem("checkoutInfo", JSON.stringify(formData)); // Save info locally
    navigate("/checkout-review"); // Move to review page
  };

  // ================================
  // RETURN JSX (PAGE STRUCTURE)
  // ================================
  return (
    <>
      {/* ===== NAVBAR SECTION ===== */}
      <Navbar />

      {/* ===== PAGE HEADER ===== */}
      <motion.section
        // Entry animation
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        // Styling
        className="relative w-full h-[250px] md:h-[320px] bg-cover bg-center flex flex-col justify-center items-center text-white"
        style={{ backgroundImage: `url(${bgImg})` }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/70"></div>

        {/* Title & Subtitle */}
        <div className="relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold font-playfair mb-4">
            Checkout
          </h1>
          <p className="text-gold italic">
            Complete your order details below
          </p>
        </div>
      </motion.section>

      {/* ===== MAIN CHECKOUT CONTENT ===== */}
      <section className="min-h-screen bg-white py-20 px-6 md:px-20 font-poppins">
        {/* Responsive grid layout for order summary + form */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">

          {/* ===== LEFT: ORDER SUMMARY ===== */}
          <div className="bg-[#faf9f6] p-8 rounded-xl shadow-md">
            <h2 className="text-2xl font-playfair font-semibold text-gray-800 mb-6 text-center">
              Order Summary
            </h2>

            {/* 🧾 Loop through cart items and display them */}
            {cartItems.map((item) => (
              <div
                key={item.id} // Unique key for each item
                className="flex justify-between border-b border-gray-200 py-3"
              >
                <div>
                  <h3 className="font-semibold text-gray-800">{item.name}</h3>
                  <p className="text-gray-500 text-sm">
                    Qty: {item.quantity} × £{item.price.toFixed(2)}
                  </p>
                </div>
                <p className="font-semibold text-gray-700">
                  £{(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}

            {/* 🧮 Display totals */}
            <div className="flex justify-between text-gray-700 mt-6">
              <span>Subtotal:</span>
              <span>£{totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-700 mt-2">
              <span>Service Charge:</span>
              <span>£2.50</span>
            </div>
            <div className="flex justify-between text-lg font-semibold text-gray-800 border-t border-gray-300 pt-4 mt-4">
              <span>Total:</span>
              <span>£{(totalPrice + 2.5).toFixed(2)}</span>
            </div>
          </div>

          {/* ===== RIGHT: DELIVERY DETAILS FORM ===== */}
          <div className="w-full py-16 px-6 md:px-20 bg-white">
            <div className="max-w-2xl mx-auto">
              <form
                onSubmit={handleSubmit} // Handle submit action
                className="bg-[#faf9f6] p-8 rounded-xl shadow-md border border-gray-100"
              >
                <h2 className="text-2xl font-playfair font-semibold text-gray-800 mb-6 text-center">
                  Delivery Details
                </h2>

                {/* 🧍 FORM FIELDS */}
                <div className="flex flex-col gap-4">

                  {/* Full Name */}
                  <div className="flex flex-col">
                    <label className="text-sm font-medium text-gray-700 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      required
                      className="w-full p-3 border border-gray-300 rounded-md 
                      text-gray-800 placeholder-gray-400 
                      focus:outline-none focus:ring-2 focus:ring-[#caa969] transition"
                    />
                  </div>

                  {/* Email */}
                  <div className="flex flex-col">
                    <label className="text-sm font-medium text-gray-700 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email address"
                      required
                      className="w-full p-3 border border-gray-300 rounded-md 
                      text-gray-800 placeholder-gray-400 
                      focus:outline-none focus:ring-2 focus:ring-[#caa969] transition"
                    />
                  </div>

                  {/* Address */}
                  <div className="flex flex-col">
                    <label className="text-sm font-medium text-gray-700 mb-1">
                      Delivery Address
                    </label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="Enter your delivery address"
                      required
                      className="w-full p-3 border border-gray-300 rounded-md 
                      text-gray-800 placeholder-gray-400 
                      focus:outline-none focus:ring-2 focus:ring-[#caa969] transition"
                    />
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col">
                    <label className="text-sm font-medium text-gray-700 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                      required
                      className="w-full p-3 border border-gray-300 rounded-md 
                      text-gray-800 placeholder-gray-400 
                      focus:outline-none focus:ring-2 focus:ring-[#caa969] transition"
                    />
                  </div>
                </div>

                {/* ✅ Confirm Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  type="submit"
                  className="w-full mt-6 bg-[#caa969] text-white py-3 rounded-md 
                  hover:bg-[#b8934c] transition text-lg font-semibold"
                >
                  Confirm Order
                </motion.button>

                {/* 🔙 Back to Shop Link */}
                <div className="text-center mt-6">
                  <button
                    type="button"
                    onClick={() => navigate("/shop")} // Go back to shop
                    className="text-gray-600 hover:text-[#caa969] font-medium 
                    flex items-center justify-center gap-2 transition-all"
                  >
                    {/* Left arrow icon */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="w-5 h-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15.75 19.5L8.25 12l7.5-7.5"
                      />
                    </svg>
                    Back to Shop
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SUCCESS MODAL ===== */}
      <AnimatePresence>
        {orderPlaced && (
          <motion.div
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-2xl p-10 text-center shadow-xl relative max-w-md w-[90%]"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
            >
              {/* ❌ Close Modal */}
              <button
                onClick={() => {
                  setOrderPlaced(false); // Close modal
                  navigate("/"); // Redirect to homepage
                }}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
              >
                <X size={22} />
              </button>

              {/* ✅ Success Icon */}
              <CheckCircle
                size={60}
                className="text-gold mx-auto mb-4 animate-bounce"
              />

              {/* Success Message */}
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                Order Confirmed!
              </h2>
              <p className="text-gray-500 mb-6">
                Thank you for your order. You’ll receive an email confirmation
                shortly.
              </p>

              {/* Back Home Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => navigate("/")}
                className="bg-gold text-white py-2 px-6 rounded-md hover:bg-[#b08a3e] transition"
              >
                Back to Home
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===== FOOTER SECTION ===== */}
      <footer className="bg-[#0f0f0f] text-gray-300 font-poppins relative pt-12">
        {/* Social links and newsletter */}
        <div className="w-full flex flex-col md:flex-row justify-between items-center px-6 md:px-20 pb-8 border-b border-gray-800">
          {/* Social Icons */}
          <div className="flex items-center gap-4 mb-6 md:mb-0">
            <span className="uppercase tracking-wide text-sm text-gray-400">
              Follow Us:
            </span>
            <a href="#" className="text-white hover:text-gold transition-colors duration-300">
              <Twitter size={20} />
            </a>
            <a href="#" className="text-white hover:text-gold transition-colors duration-300">
              <Facebook size={20} />
            </a>
            <a href="#" className="text-white hover:text-gold transition-colors duration-300">
              <Instagram size={20} />
            </a>
          </div>

          {/* Brand Logo */}
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-widest font-playfair">
              DISHLY
            </h2>
            <div className="w-10 h-[2px] bg-gold mx-auto mt-2"></div>
          </div>

          {/* Newsletter Subscription */}
          <div className="flex items-center mt-6 md:mt-0">
            <input
              type="email"
              placeholder="Your Email Address"
              className="px-4 py-3 w-[250px] md:w-[300px] bg-[#1a1a1a] border border-gray-700 text-gray-300 focus:outline-none focus:ring-1 focus:ring-gold"
            />
            <button className="bg-gold text-white px-4 py-3 hover:bg-yellow-600 transition-colors duration-300">
              ➤
            </button>
          </div>
        </div>

        {/* Address and Business Info */}
        <div className="w-full py-16 px-6 md:px-20 grid grid-cols-1 md:grid-cols-3 gap-10 text-center border-b border-gray-800">
          {/* Address */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">Address</h3>
            <p className="text-gray-400">
              Eight Avenue 385, <br /> New York
            </p>
          </div>

          {/* Open Hours */}
          <div>
            <h3 className="italic text-gold text-2xl font-playfair mb-2">
              Open Timing
            </h3>
            <div className="w-10 h-[2px] bg-gray-600 mx-auto mb-3"></div>
            <p className="text-gold font-medium">Monday - Friday</p>
            <p className="text-white mt-2">7 am - 10 pm</p>
            <p className="text-gray-400 mt-1 text-sm">
              (Breakfast, Lunch, Dinner)
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">
              Contact Us
            </h3>
            <p className="text-gray-400">Dishly@gmail.com</p>
            <p className="text-gray-400 mt-2">+234 91-364-666-79</p>
          </div>
        </div>

        {/* Copyright */}
        <div className="py-6 text-center text-gray-500 text-sm tracking-wide bg-black">
          © 2025 DISHLY. ALL RIGHTS RESERVED.
        </div>
      </footer>
    </>
  );
}
