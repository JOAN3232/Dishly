import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion"; // For animations
import Navbar from "../components/Navbar";
import {
  Trash2,
  Plus,
  Minus,
  ArrowLeft,
  X,
  Instagram,
  Twitter,
  Facebook,
} from "lucide-react"; // Icon imports
import { useNavigate } from "react-router-dom"; // For page navigation
import bgImg from "../assets/home-bg5.jpg"; // Background image
import { useCart } from "../context/CartContext"; // Custom cart context
import { useAuth } from "../context/AuthContext"; // Authentication context

const Cart = () => {
  const navigate = useNavigate();

  // ✅ Cart-related state and methods from context
  const {
    items: cartItems, // All items in the user's cart
    removeItem, // Function to remove an item
    clearCart, // Clears the entire cart
    increaseQty, // Increases quantity of a specific item
    decreaseQty, // Decreases quantity of a specific item
    totalPrice, // Calculates total price
  } = useCart();

  // ✅ User info (checks if someone is logged in)
  const { user } = useAuth();

  // ✅ Controls visibility of the "Login Required" modal
  const [showAuthModal, setShowAuthModal] = useState(false);

  // ✅ Handle checkout button click
  const handleCheckout = () => {
    if (!user) {
      // If user isn't logged in, show the login/signup modal
      setShowAuthModal(true);
      return;
    }
    // If logged in, go to the checkout page
    navigate("/checkout");
  };

  return (
    <>
      {/* ===== NAVBAR ===== */}
      <Navbar />

      {/* ===== HEADER SECTION ===== */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative w-full h-[250px] md:h-[320px] bg-cover bg-center flex flex-col justify-center items-center text-white"
        style={{ backgroundImage: `url(${bgImg})` }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/70"></div>

        {/* Header Content */}
        <div className="relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold font-playfair mb-4">
            Your Cart
          </h1>
          <p className="text-gold italic">Review your selected dishes</p>
        </div>
      </motion.section>

      {/* ===== MAIN CART SECTION ===== */}
      <section className="min-h-screen bg-white py-20 px-6 md:px-20 font-poppins">
        {/* ✅ If the cart is empty */}
        {cartItems.length === 0 ? (
          <div className="text-center py-32">
            <h2 className="text-3xl font-playfair mb-4 text-gray-700">
              Your cart is empty
            </h2>

            {/* Back to shop button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => navigate("/shop")}
              className="bg-gold text-white px-6 py-3 rounded-md hover:bg-[#b08a3e] transition"
            >
              Back to Shop
            </motion.button>
          </div>
        ) : (
          // ✅ If the cart has items
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* ===== LEFT: CART ITEMS LIST ===== */}
            <div className="lg:col-span-2 bg-[#faf9f6] p-6 rounded-xl shadow-md">
              {cartItems.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col md:flex-row items-center justify-between border-b border-gray-200 py-4"
                >
                  {/* ✅ Item Info */}
                  <div className="flex items-center gap-4 w-full md:w-auto">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 object-cover rounded-md border border-gray-300"
                    />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">
                        {item.name}
                      </h3>
                      <p className="text-sm text-gray-500 italic">
                        £{item.price.toFixed(2)}
                      </p>
                    </div>
                  </div>

                  {/* ✅ Quantity Controls */}
                  <div className="flex items-center gap-4 mt-4 md:mt-0">
                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="p-2 border border-gray-500 text-gray-700 rounded bg-gray-100 hover:bg-gray-300"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="text-lg font-semibold text-black">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => increaseQty(item.id)}
                      className="p-2 border border-gray-500 text-gray-700 rounded bg-gray-100 hover:bg-gray-300"
                    >
                      <Plus size={16} />
                    </button>
                  </div>

                  {/* ✅ Remove button & subtotal */}
                  <div className="flex items-center gap-6 mt-4 md:mt-0">
                    <p className="text-gray-700 font-medium">
                      £{(item.price * item.quantity).toFixed(2)}
                    </p>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-red-500 hover:text-red-700 transition"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* ===== RIGHT: ORDER SUMMARY ===== */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#faf9f6] p-8 rounded-xl shadow-md"
            >
              <h2 className="text-2xl font-playfair font-semibold text-gray-800 mb-6 text-center">
                Order Summary
              </h2>

              {/* Subtotal */}
              <div className="flex justify-between text-gray-700 mb-3">
                <span>Subtotal:</span>
                <span>£{totalPrice.toFixed(2)}</span>
              </div>

              {/* Service Charge */}
              <div className="flex justify-between text-gray-700 mb-3">
                <span>Service Charge:</span>
                <span>£2.50</span>
              </div>

              {/* Total */}
              <div className="flex justify-between text-gray-800 font-semibold text-lg border-t border-gray-300 pt-4 mb-6">
                <span>Total:</span>
                <span>£{(totalPrice + 2.5).toFixed(2)}</span>
              </div>

              {/* ✅ Checkout Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={handleCheckout}
                className="w-full bg-[#caa969] text-white py-3 rounded-md hover:bg-[#b8934c] transition text-lg font-semibold"
              >
                Proceed to Checkout
              </motion.button>

              {/* ✅ Clear Cart */}
              <button
                onClick={clearCart}
                className="w-full mt-4 bg-red-500 text-white py-2 rounded-md hover:bg-red-600 transition"
              >
                Clear Cart
              </button>

              {/* ✅ Continue Shopping */}
              <div className="text-center mt-6">
                <button
                  onClick={() => navigate("/shop")}
                  className="flex items-center justify-center gap-2 text-gray-600 hover:text-gold transition"
                >
                  <ArrowLeft size={18} />
                  Continue Shopping
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </section>

      {/* ===== LOGIN / SIGNUP MODAL ===== */}
      <AnimatePresence>
        {showAuthModal && (
          <motion.div
            className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-xl shadow-lg w-[90%] max-w-md p-8 text-center relative"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 150 }}
            >
              {/* Close Button */}
              <button
                onClick={() => setShowAuthModal(false)}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
              >
                <X size={22} />
              </button>

              {/* Modal Content */}
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                🔒 Login Required
              </h2>
              <p className="text-gray-500 mb-6">
                You need to be logged in to proceed with checkout.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col gap-4">
                <button
                  onClick={() => navigate("/login")}
                  className="bg-gold text-white py-2 rounded-md hover:bg-[#b08a3e] transition"
                >
                  Go to Login
                </button>
                <button
                  onClick={() => navigate("/signup")}
                  className="border border-gold text-gold py-2 rounded-md hover:bg-gold hover:text-white transition"
                >
                  Create an Account
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===== FOOTER SECTION ===== */}
      <footer className="bg-[#0f0f0f] text-gray-300 font-poppins relative pt-12">
        {/* Socials + Newsletter */}
        <div className="w-full flex flex-col md:flex-row justify-between items-center px-6 md:px-20 pb-8 border-b border-gray-800">
          {/* Social Links */}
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

          {/* Brand Name */}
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

        {/* Address & Info */}
        <div className="w-full py-16 px-6 md:px-20 grid grid-cols-1 md:grid-cols-3 gap-10 text-center border-b border-gray-800">
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">Address</h3>
            <p className="text-gray-400">
              Eight Avenue 385, <br /> New York
            </p>
          </div>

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
};

export default Cart;
