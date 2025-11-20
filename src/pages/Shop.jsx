import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import {
  Coffee,
  ShoppingCart,
  Heart,
  Twitter,
  Facebook,
  Instagram,
} from "lucide-react";
import { motion } from "framer-motion";
import menuData from "../data/menudata";
import { useCart } from "../context/CartContext"; // ✅ import cart context

// 🖼️ Images
import bgImg from "../assets/home-bg5.jpg";
import Filet from "../assets/Filet.jpg";
import Classi from "../assets/Classi.jpg";
import Blanc from "../assets/Blanc.jpg";
import nachos from "../assets/nachos.jpg";
import pancakes from "../assets/pancakes.jpg";
import omelette from "../assets/omelette.jpg";
import avocadoToast from "../assets/avocado-toast.jpg";
import chapel from "../assets/chapel.jpg";

const Shop = () => {
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [selectedDish, setSelectedDish] = useState(null);
  const navigate = useNavigate();
  const { addToCart } = useCart(); // ✅ access cart

  // Scroll button behavior
  useEffect(() => {
    const handleScroll = () => setShowTopBtn(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  // ✅ Get price dynamically from menuData
  const getPrice = (name) => {
    const dish = menuData.find((item) => item.name === name);
    return dish ? `£${dish.price.toFixed(2)}` : "£--";
  };

  const dishes = {
    breakfast: [
      { id: 1, name: "Classic Pancakes", image: pancakes },
      { id: 2, name: "Cheese Omelette", image: omelette },
      { id: 3, name: "Avocado Toast", image: avocadoToast },
      { id: 4, name: "French Toast", image: Classi },
      { id: 5, name: "Supreme Nachos", image: nachos },
      { id: 6, name: "Assiette De Fromages", image: Blanc },
    ],
    lunch: [
      { id: 7, name: "Filet De Saumon", image: Filet },
      { id: 8, name: "Chicken Caesar Salad", image: chapel },
      { id: 9, name: "Beef Burger Deluxe", image: nachos },
      { id: 10, name: "Margherita Pizza", image: Classi },
      { id: 11, name: "Shrimp Pasta", image: Filet },
      { id: 12, name: "Grilled Sandwich", image: pancakes },
    ],
    dinner: [
      { id: 13, name: "Ribeye Steak", image: Filet },
      { id: 14, name: "Lobster Risotto", image: Blanc },
      { id: 15, name: "Seafood Paella", image: chapel },
      { id: 16, name: "Grilled Chicken & Wine", image: Classi },
      { id: 17, name: "Stuffed Bell Peppers", image: nachos },
      { id: 18, name: "Mushroom Alfredo", image: avocadoToast },
    ],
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
            Shop
          </h1>
          <div className="flex items-center justify-center gap-3 text-sm md:text-base font-poppins">
            <span className="text-white hover:text-gold cursor-pointer">
              Home
            </span>
            <Coffee className="text-gold w-5 h-5" />
            <span className="text-gold font-medium">Shop</span>
          </div>
        </div>
      </motion.section>

      {/* ===== SECTIONS ===== */}
      {[
        { title: "Breakfast", data: dishes.breakfast },
        { title: "Lunch", data: dishes.lunch },
        { title: "Dinner and Drinks", data: dishes.dinner },
      ].map((section, index) => (
        <section key={index} className="min-h-screen bg-white py-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light italic text-gold border-b border-gold inline-block pb-2">
              {section.title}
            </h2>
          </div>

          <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 px-6">
            {section.data.map((dish) => {
              const isSelected = selectedDish === dish.id;
              const price = getPrice(dish.name);

              return (
                <motion.div
                  key={dish.id}
                  className="relative border border-[#caa969] hover:shadow-xl transition-all duration-500 group overflow-hidden"
                >
                  {/* Image */}
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-white/80 flex flex-col items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    {/* ✅ ADD / VIEW CART BUTTONS */}
                    {!isSelected ? (
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        onClick={() => {
                          const numericPrice = parseFloat(price.replace("£", ""));
                          addToCart({
                            id: dish.id,
                            name: dish.name,
                            price: numericPrice,
                            image: dish.image,
                          });
                          setSelectedDish(dish.id);
                        }}
                        className="p-3 flex items-center gap-2 border border-[#caa969] rounded-md text-[#caa969] hover:bg-[#caa969] hover:text-white transition-all duration-300"
                      >
                        <ShoppingCart size={22} />
                        <span>Add to Cart</span>
                      </motion.button>
                    ) : (
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        onClick={() => navigate("/cart")} // ✅ navigate to cart
                        className="p-3 flex items-center gap-2 bg-[#333] text-white border border-[#333] rounded-md transition-all duration-300"
                      >
                        <ShoppingCart size={22} />
                        <span>View Cart</span>
                      </motion.button>
                    )}

                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      className="p-3 border border-[#caa969] rounded-md text-[#caa969] hover:bg-[#caa969] hover:text-white transition"
                    >
                      <Heart size={22} />
                    </motion.button>
                  </div>

                  {/* Info */}
                  <div className="bg-[#caa969] text-white p-4 text-center">
                    <h3 className="text-lg font-semibold mb-1">{dish.name}</h3>
                    <div className="w-16 h-[2px] bg-white mx-auto mb-2"></div>
                    <div className="flex justify-between items-center text-sm font-light">
                      <span>{price}</span>
                      <div className="flex">
                        <span>⭐️⭐️⭐️⭐️☆</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>
      ))}

      {/* ===== MAP SECTION ===== */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative w-full h-[500px] overflow-hidden font-poppins"
      >
        <iframe
          title="Restaurant Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d9931.428640355367!2d-0.12933831387854897!3d51.50788017623427!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604cc9cbb1a0b%3A0x42dd15e56f9ebc05!2sTrafalgar%20Square%2C%20London!5e0!3m2!1sen!2suk!4v1707688413052!5m2!1sen!2suk"
          width="100%"
          height="100%"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="border-0"
        ></iframe>
        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold font-playfair mb-2">
            Find Us Here
          </h2>
          <p className="text-lg md:text-xl italic text-gold">
            Trafalgar Square, London
          </p>
        </div>
      </motion.section>

      {/* ===== FOOTER ===== */}
        {/* ===== FOOTER ===== */}
            <footer className="bg-[#0f0f0f] text-gray-300 font-poppins relative pt-12">
              <div className="w-full flex flex-col md:flex-row justify-between items-center px-6 md:px-20 pb-8 border-b border-gray-800">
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
      
                <div className="text-center">
                  <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-widest font-playfair">
                    DISHLY
                  </h2>
                  <div className="w-10 h-[2px] bg-gold mx-auto mt-2"></div>
                </div>
      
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
      
              <div className="py-6 text-center text-gray-500 text-sm tracking-wide bg-black">
                © 2025 DISHLY. ALL RIGHTS RESERVED.
              </div>
      
              {showTopBtn && (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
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

      {/* ===== SCROLL TO TOP BUTTON ===== */}
      {showTopBtn && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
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
    </>
  );
};

export default Shop;
