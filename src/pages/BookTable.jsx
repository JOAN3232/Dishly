import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { motion } from "framer-motion";
import bgImg from "../assets/home-bg5.jpg";
import { Coffee, Calendar, Clock, Users, Utensils, UtensilsCrossed, Twitter, Facebook, Instagram, Download, X } from "lucide-react";
import { supabase } from "../lib/supabase/client";
import toast, { Toaster } from "react-hot-toast";
import partyLounge from "../assets/party-lounge.jpg";
import weddingImg from "../assets/wedding-celebration.jpg";
import wedding2 from "../assets/wedding2.jpg";
import html2canvas from "html2canvas"; //

const BookTable = () => {
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [status, setStatus] = useState("");
  const [showTicket, setShowTicket] = useState(false);
  const [reservationData, setReservationData] = useState({});

  useEffect(() => {
    const handleScroll = () => setShowTopBtn(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  // ✅ Web3Forms submit with modal preview
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    const form = e.target;
    const formData = new FormData(form);
    formData.append("access_key", "baad02e4-d49e-439d-bfed-bfbf6997321c");
    formData.append("subject", "New Table Booking - Dishly");

    const userData = Object.fromEntries(formData.entries());
    setReservationData(userData);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setShowTicket(true);
        form.reset();
        setStatus("");
      } else {
        setStatus("❌ Something went wrong. Try again later.");
      }
    } catch (error) {
      console.error("Web3Forms Error:", error);
      setStatus("❌ Network error. Please try again later.");
    }
  };

  // ✅ Download ticket as image
  const handleDownload = () => {
    const ticketElement = document.getElementById("ticket-content");
    html2canvas(ticketElement).then((canvas) => {
      const link = document.createElement("a");
      link.download = `Dishly_Reservation_${reservationData.name || "Guest"}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    });
  };
  return (
    <>
      <Navbar />

      {/* ===== HEADER ===== */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative w-full h-[250px] md:h-[320px] bg-cover bg-center flex flex-col justify-center items-center text-white"
        style={{ backgroundImage: `url(${bgImg})` }}
      >
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold font-playfair mb-4">
            Reservation
          </h1>
          <div className="flex items-center justify-center gap-3 text-sm md:text-base font-poppins">
            <span className="text-white hover:text-gold cursor-pointer">
              Home
            </span>
            <Coffee className="text-gold w-5 h-5" />
            <span className="text-gold font-medium">Reservation</span>
          </div>
        </div>
      </motion.section>

      {/* ===== INFO SECTION ===== */}
      <section className="w-full bg-white py-24 px-6 md:px-20 font-poppins flex flex-col md:flex-row items-start justify-between gap-12">
        <div className="md:w-2/3 text-center md:text-left">
          <p className="text-gray-400 italic font-playfair text-xl mb-1">
            Make a Reservation
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 font-playfair mb-6">
            Private Dining & Events
          </h2>
          <div className="flex justify-center md:justify-start items-center mb-8">
            <div className="h-[1px] w-16 bg-gray-300"></div>
            <span className="mx-3 text-gray-400 text-sm font-playfair">✿</span>
            <div className="h-[1px] w-16 bg-gray-300"></div>
          </div>
          <p className="text-gray-600 leading-relaxed mb-8">
            Eros ludus laboramus ne eam. Mea inani utamur rationibus eu, his ei
            assum volutpat. Integre dolorem mel an, mei nihil omittam et.
          </p>
          <div className="mt-8">
            <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2">
              Reserved By Phone
            </h3>
            <p className="text-gold text-3xl md:text-4xl font-bold font-playfair">
              (+234) 91 364 666 79
            </p>
          </div>
        </div>

        <div className="md:w-1/3 bg-black text-white p-10 relative border border-gray-700">
          <div className="absolute inset-3 border border-dashed border-gray-600"></div>
          <div className="relative z-10 text-center">
            <h3 className="text-gold text-3xl font-playfair italic mb-6">
              Open Timing
            </h3>
            <div className="mb-8">
              <h4 className="text-gold text-lg mb-2 font-medium">
                Monday - Friday
              </h4>
              <p className="text-white text-base font-semibold">7 am - 10 pm</p>
              <p className="text-gray-400 text-sm">(Breakfast, Lunch, Dinner)</p>
            </div>
            <div>
              <h4 className="text-gold text-lg mb-2 font-medium">
                Saturday - Sunday
              </h4>
              <p className="text-white text-base font-semibold">8 am - 11 pm</p>
              <p className="text-gray-400 text-sm">(Brunch, Dinner)</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== RESERVATION FORM ===== */}
      <section className="bg-white py-20 px-6 md:px-32 font-poppins text-gray-800 text-center relative">
        <h3 className="italic text-gray-400 text-lg mb-2 font-serif">
          Make a Reservation
        </h3>
        <h2 className="text-4xl font-bold text-gray-900 mb-10 font-playfair">
          Private Dining & Events
        </h2>

        {/* ===== FORM ===== */}
        <form
          onSubmit={handleSubmit}
          className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-left"
        >
          <div>
            <label className="block text-sm font-semibold mb-2">Date</label>
            <div className="flex items-center border-b border-gray-300">
              <input
                type="date"
                name="date"
                required
                className="w-full p-2 bg-transparent outline-none"
              />
              <Calendar className="text-gray-400 w-5 h-5" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Select Time</label>
            <div className="flex items-center border-b border-gray-300">
              <input
                type="time"
                name="time"
                required
                className="w-full p-2 bg-transparent outline-none"
              />
              <Clock className="text-gray-400 w-5 h-5" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Persons</label>
            <div className="flex items-center border-b border-gray-300">
              <input
                type="number"
                name="persons"
                min="1"
                placeholder="Persons"
                required
                className="w-full p-2 bg-transparent outline-none"
              />
              <Users className="text-gray-400 w-5 h-5" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Your Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              required
              className="w-full p-2 border-b border-gray-300 outline-none bg-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Your Phone</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone"
              required
              className="w-full p-2 border-b border-gray-300 outline-none bg-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Your Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              required
              className="w-full p-2 border-b border-gray-300 outline-none bg-transparent"
            />
          </div>

          <div className="md:col-span-3 text-center mt-4">
            <button
              type="submit"
              className="bg-[#caa969] text-white px-10 py-3 rounded font-semibold hover:bg-yellow-600 transition-all duration-300"
            >
              Book A Table
            </button>
            {status && (
              <p className="text-sm mt-3 text-gray-500 transition-all">{status}</p>
            )}
          </div>
        </form>

        {/* ===== TICKET MODAL ===== */}
        {/* ===== TICKET MODAL ===== */}
        {showTicket && (
          <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50 p-4">
            <div
              id="ticket-content"
              className="bg-white rounded-xl shadow-2xl p-0 md:p-8 w-[95%] md:w-[700px] flex flex-col md:flex-row items-center relative overflow-hidden"
            >
              {/* Close Button */}
              <button
                className="absolute top-3 right-3 text-gray-400 hover:text-red-500 transition-all"
                onClick={() => setShowTicket(false)}
              >
                <X size={22} />
              </button>

              {/* Left: Icon / Illustration */}
              <div className="bg-[#caa969]/10 flex justify-center items-center w-full md:w-[40%] h-[200px] md:h-full border-r border-[#caa969]/20">
                <div className="bg-[#caa969]/20 p-6 rounded-full">
                  <Calendar className="text-[#caa969]" size={80} />
                </div>
              </div>

              {/* Right: Reservation Info */}
              <div className="flex-1 px-6 py-6 md:py-0 text-left">
                <h2 className="text-2xl md:text-3xl font-bold font-playfair text-[#caa969] mb-2">
                  Dishly Reservation Pass
                </h2>
                <p className="text-gray-500 text-sm mb-6 italic">
                  Please show this ticket at the restaurant.
                </p>

                <div className="space-y-2 text-gray-700 text-sm md:text-base">
                  <p>
                    <strong className="text-[#caa969]">Name:</strong> {reservationData.name}
                  </p>
                  <p>
                    <strong className="text-[#caa969]">Date:</strong> {reservationData.date}
                  </p>
                  <p>
                    <strong className="text-[#caa969]">Time:</strong> {reservationData.time}
                  </p>
                  <p>
                    <strong className="text-[#caa969]">Persons:</strong> {reservationData.persons}
                  </p>
                  <p>
                    <strong className="text-[#caa969]">Phone:</strong> {reservationData.phone}
                  </p>
                  <p>
                    <strong className="text-[#caa969]">Email:</strong> {reservationData.email}
                  </p>
                </div>

                <div className="mt-6 flex justify-start">
                  <button
                    onClick={handleDownload}
                    className="flex items-center justify-center gap-2 bg-[#caa969] text-white px-6 py-2 rounded-md hover:bg-yellow-600 transition-all"
                  >
                    <Download size={18} />
                    Download Ticket
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}



        {showTopBtn && (
          <button
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 bg-black text-white w-14 h-14 rounded-full shadow-lg hover:bg-amber-500 hover:text-black transition-all duration-300 z-50 flex items-center justify-center"
          >
            ↑
          </button>
        )}
      </section>
      {/* ===== PARTY AREA ===== */}
      <section className="w-full bg-black text-white py-24 px-6 md:px-16 font-poppins relative">
        <div className="text-center mb-16">
          <p className="text-gold italic font-playfair text-xl mb-1">
            Experience the Perfect Venue
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white font-playfair mb-6">
            Party Areas & Lounge Experience
          </h2>
          <div className="flex justify-center items-center">
            <div className="h-[1px] w-16 bg-gray-600"></div>
            <span className="mx-3 text-gray-400 text-sm font-playfair">✦</span>
            <div className="h-[1px] w-16 bg-gray-600"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <img
            src={partyLounge}
            alt="Party Lounge"
            loading="lazy"
            className="w-full h-[450px] object-cover transform hover:scale-110 transition duration-700"
          />
          <div className="space-y-6 text-center md:text-left">
            <h3 className="text-3xl md:text-4xl font-playfair font-semibold text-gold">
              Celebrate With Elegance
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Whether you’re hosting a birthday, engagement, or corporate dinner,
              our event spaces offer style, ambiance, and comfort.
            </p>
            <ul className="space-y-3 text-gray-400">
              <li>• Indoor & Outdoor Seating</li>
              <li>• Custom Decor & Lighting</li>
              <li>• Exclusive Dining Menus</li>
              <li>• Music, Drinks & More</li>
            </ul>
            <button className="mt-6 bg-gold hover:bg-[#c6a654cc] text-black font-semibold px-8 py-3 rounded-full transition-all duration-300">
              Book Your Event
            </button>
          </div>
        </div>
      </section>

      {/* ===== WEDDING CELEBRATION (1) ===== */}
      <section className="bg-white py-24 px-6 md:px-16 font-poppins">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative group overflow-hidden">
            <img
              src={weddingImg}
              alt="Wedding Celebration"
              loading="lazy"
              className="w-full h-[500px] object-cover rounded-[4px] transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute inset-0 border border-[#c6a654] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[4px]"></span>
          </div>

          <div className="text-center md:text-left">
            <p className="text-gray-400 italic font-playfair text-2xl mb-2">
              Private Dining
            </p>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 font-playfair mb-6">
              Wedding Celebration
            </h2>
            <div className="flex justify-center md:justify-start mb-6">
              <UtensilsCrossed className="w-8 h-8 text-[#c6a654]" />
            </div>
            <p className="text-gray-600 leading-relaxed mb-10">
              Enjoy a serene environment with delicious meals and elegant decor —
              perfect for your special day.
            </p>
          </div>
        </div>
      </section>

      {/* ===== WEDDING CELEBRATION (2) ===== */}
      <section className="bg-white py-24 px-6 md:px-16 font-poppins">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="text-center md:text-left">
            <p className="text-gray-400 italic font-playfair text-2xl mb-2">
              Private Dining
            </p>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 font-playfair mb-6">
              Elegant Receptions
            </h2>
            <div className="flex justify-center md:justify-start mb-6">
              <Utensils className="text-gold w-8 h-8" />
            </div>
            <p className="text-gray-600 leading-relaxed mb-10">
              Dignissimos ducimus qui blanditiis praesentium voluptatum deleniti
              atque corrupti quos dolores et quas molestias excepturi sint
              occaecati.
            </p>
          </div>

          <div className="relative group overflow-hidden">
            <img
              src={wedding2}
              alt="Elegant Wedding"
              loading="lazy"
              className="w-full h-[500px] object-cover rounded-[4px] transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute inset-0 border border-[#c6a654] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[4px]"></span>
          </div>
        </div>
      </section>



      {/* ===== FOOTER ===== */}
      <footer className="bg-[#0f0f0f] text-gray-300 font-poppins relative pt-12">
        {/* Top Section */}
        <div className="w-full flex flex-col md:flex-row justify-between items-center px-6 md:px-20 pb-8 border-b border-gray-800">
          {/* Social Media */}
          <div className="flex items-center gap-4 mb-6 md:mb-0">
            <span className="uppercase tracking-wide text-sm text-gray-400">
              Follow Us:
            </span>
            <a
              href="#"
              className="text-white hover:text-gold transition-colors duration-300"
            >
              <Twitter size={20} />
            </a>
            <a
              href="#"
              className="text-white hover:text-gold transition-colors duration-300"
            >
              <Facebook size={20} />
            </a>
            <a
              href="#"
              className="text-white hover:text-gold transition-colors duration-300"
            >
              <Instagram size={20} />
            </a>
          </div>

          {/* Logo */}
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-widest font-playfair">
              DISHLY
            </h2>
            <div className="w-10 h-[2px] bg-gold mx-auto mt-2"></div>
          </div>

          {/* Newsletter */}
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

        {/* Middle Section */}
        <div className="w-full py-16 px-6 md:px-20 grid grid-cols-1 md:grid-cols-3 gap-10 text-center border-b border-gray-800">
          {/* Address */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">Address</h3>
            <p className="text-gray-400">
              Eight Avenue 385, <br />
              New York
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

          {/* Contact */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">
              Contact Us
            </h3>
            <p className="text-gray-400">Dishly@gmail.com</p>
            <p className="text-gray-400 mt-2">+234 91-364-666-79</p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="py-6 text-center text-gray-500 text-sm tracking-wide bg-black">
          © 2025 DISHLY. ALL RIGHTS RESERVED.
        </div>

        {/* Scroll-to-Top Button */}
        {showTopBtn && (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 bg-black text-white w-14 h-14 rounded-full shadow-lg hover:bg-gold hover:text-black transition-all duration-300 z-50 flex items-center justify-center"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 19V5m0 0l-5 5m5-5l5 5"
              />
            </svg>
          </motion.button>
        )}
      </footer>
    </>
  );
};

export default BookTable;

