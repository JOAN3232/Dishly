// ✅ Import dependencies and hooks
import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Navigation between routes
import { useCart } from "../context/CartContext"; // Access to cart items and functions
import Navbar from "../components/Navbar"; // Reusable top navbar
import bgImg from "../assets/home-bg5.jpg"; // Background image for page header
import { motion, AnimatePresence } from "framer-motion"; // Animation library
import { CheckCircle, Instagram, Twitter, Facebook } from "lucide-react"; // Icon library

// =======================
// MAIN COMPONENT START
// =======================
export default function CheckoutReview() {
  const navigate = useNavigate(); // Hook to navigate between routes
  const { items: cartItems, totalPrice, clearCart } = useCart(); // Pull data and actions from CartContext

  // 🧾 Retrieve checkout info stored earlier from localStorage (Checkout page)
  const checkoutInfo = JSON.parse(localStorage.getItem("checkoutInfo")) || {};

  // 💳 Payment success state (to show confirmation modal)
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // 🟢 Handle successful payment process
  const handlePaymentSuccess = () => {
    // Build a new order object
    const newOrder = {
      id: Date.now(), // Unique ID (timestamp)
      name: checkoutInfo.name,
      email: checkoutInfo.email,
      address: checkoutInfo.address,
      phone: checkoutInfo.phone,
      items: cartItems, // The list of cart items
      total: totalPrice + 2.5, // Add service charge
      status: "Successful", // Payment status
      createdAt: new Date().toISOString(), // Timestamp for order
    };

    // Fetch any previous orders from localStorage
    const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];

    // Save new order at the top of the array
    localStorage.setItem("orders", JSON.stringify([newOrder, ...existingOrders]));

    // Show success modal and clear cart
    setPaymentSuccess(true);
    clearCart();

    // Remove saved checkout info
    localStorage.removeItem("checkoutInfo");

    // Redirect user to home after 3 seconds
    setTimeout(() => {
      setPaymentSuccess(false);
      navigate("/");
    }, 3000);
  };

  // 💳 Handle Paystack payment process
  const handlePlaceOrder = () => {
    // Check if Paystack script is loaded
    if (!window.PaystackPop) {
      alert("Paystack failed to load. Please refresh and try again.");
      return;
    }

    // Initialize Paystack payment popup
    const handler = window.PaystackPop.setup({
      key: "pk_test_40de448268cb51cc69250eac84cc5d74c5b6e078", // 🔑 Public test key
      email: checkoutInfo.email, // User’s email
      amount: (totalPrice + 2.5) * 100, // Convert to kobo
      currency: "NGN", // Nigerian Naira
      onClose: () => alert("Payment cancelled"), // If user closes popup
      callback: (response) => {
        console.log("✅ Payment complete!", response);
        handlePaymentSuccess(); // Proceed with success flow
      },
    });

    handler.openIframe(); // Open payment popup
  };

  // ======================
  // RETURN JSX STRUCTURE
  // ======================
  return (
    <>
      {/* ===== NAVBAR ===== */}
      <Navbar />

      {/* ===== PAGE HEADER ===== */}
      <section
        className="relative w-full h-[250px] md:h-[320px] bg-cover bg-center flex flex-col justify-center items-center text-white"
        style={{ backgroundImage: `url(${bgImg})` }} // Use imported background image
      >
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/70"></div>

        {/* Text Content */}
        <div className="relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold font-playfair mb-4">
            Review & Payment
          </h1>
          <p className="text-gold italic">Confirm your order details below</p>
        </div>
      </section>

      {/* ===== MAIN REVIEW SECTION ===== */}
      <section className="min-h-screen bg-white py-20 px-6 md:px-20 font-poppins">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* LEFT: CONTACT & PAYMENT DETAILS */}
          <div className="bg-[#faf9f6] p-8 rounded-xl shadow-md border border-gray-100">
            <h2 className="text-3xl font-playfair font-semibold text-gray-800 mb-8 text-center">
              Review & Confirm
            </h2>

            {/* 🧍 Contact Info */}
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                Contact Information
              </h3>
              <div className="border p-4 rounded-md text-gray-700 bg-white/60">
                <p className="mb-2">
                  <span className="font-semibold text-gray-800">Full Name:</span>{" "}
                  {checkoutInfo.name}
                </p>
                <p className="mb-2">
                  <span className="font-semibold text-gray-800">Email:</span>{" "}
                  {checkoutInfo.email}
                </p>
                <p>
                  <span className="font-semibold text-gray-800">Phone:</span>{" "}
                  {checkoutInfo.phone}
                </p>
              </div>
            </div>

            {/* 🏠 Billing Info */}
            <div className="mt-8">
              <h3 className="text-xl font-semibold mb-3 text-gray-800">
                Billing Address
              </h3>
              <div className="border p-4 rounded-md text-gray-700 bg-white/60 leading-relaxed">
                <p>{checkoutInfo.address}</p>
              </div>
            </div>

            {/* 💳 Payment Option */}
            <div className="mt-8">
              <h3 className="text-xl font-semibold mb-3 text-gray-800">
                Payment Method
              </h3>
              <div className="border p-4 rounded-md text-gray-700 bg-white/60">
                <p className="flex items-center gap-2">
                  💳{" "}
                  <span className="font-medium text-gray-800">
                    Paystack Payment
                  </span>
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  Secure and fast online payment via Paystack.
                </p>
              </div>
            </div>

            {/* 🧭 Action Buttons */}
            <div className="mt-10 flex flex-col gap-4">
              {/* Back to Cart */}
              <button
                onClick={() => navigate("/cart")}
                className="text-gray-600 hover:text-[#caa969] transition flex items-center gap-2 justify-center font-medium"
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
                Return to Cart
              </button>

              {/* Paystack Payment Button */}
              <button
                onClick={handlePlaceOrder}
                className="bg-[#caa969] text-white py-3 rounded-md hover:bg-[#b8934c] transition text-lg font-semibold shadow-sm"
              >
                Place Order
              </button>

              {/* Continue Shopping */}
              <button
                onClick={() => navigate("/shop")}
                className="text-[#caa969] underline text-sm hover:text-[#b8934c] transition"
              >
                ← Continue Shopping
              </button>
            </div>
          </div>

          {/* RIGHT: ORDER SUMMARY */}
          <div className="bg-[#faf9f6] p-8 rounded-xl shadow-md border border-gray-100">
            <h2 className="text-2xl font-playfair font-semibold text-gray-800 mb-6">
              Order Summary
            </h2>

            {/* Loop through cart items */}
            {cartItems.map((item) => (
              <div
                key={item.id}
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

            {/* Totals */}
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
        </div>
      </section>

      {/* ===== SUCCESS MODAL ===== */}
      <AnimatePresence>
        {paymentSuccess && (
          <motion.div
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Center modal content */}
            <motion.div
              className="bg-white rounded-2xl p-10 text-center shadow-xl relative max-w-md w-[90%]"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
            >
              {/* Success Icon */}
              <CheckCircle
                size={60}
                className="text-gold mx-auto mb-4 animate-bounce"
              />

              {/* Success Message */}
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                Payment Successful!
              </h2>
              <p className="text-gray-500 mb-6">
                Thank you for your order. You’ll receive an update soon.
              </p>

              {/* Return Home Button */}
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

      {/* ===== FOOTER ===== */}
      <footer className="bg-[#0f0f0f] text-gray-300 font-poppins relative pt-12">
        {/* Top section: socials + brand + newsletter */}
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

          {/* Newsletter Input */}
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

        {/* Middle section: info grid */}
        <div className="w-full py-16 px-6 md:px-20 grid grid-cols-1 md:grid-cols-3 gap-10 text-center border-b border-gray-800">
          {/* Address Info */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">Address</h3>
            <p className="text-gray-400">
              Eight Avenue 385, <br /> New York
            </p>
          </div>

          {/* Opening Hours */}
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

        {/* Bottom copyright */}
        <div className="py-6 text-center text-gray-500 text-sm tracking-wide bg-black">
          © 2025 DISHLY. ALL RIGHTS RESERVED.
        </div>
      </footer>
    </>
  );
}
