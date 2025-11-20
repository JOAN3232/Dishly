import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { motion, useScroll, useSpring } from "framer-motion";
import { Coffee, Twitter, Facebook, Instagram } from "lucide-react";
import bgImg from "../assets/home-bg5.jpg";
import nachos from "../assets/nachos.jpg";
import pancakes from "../assets/pancakes.jpg";
import omelette from "../assets/omelette.jpg";
import avocadoToast from "../assets/avocado-toast.jpg";
import chapel from "../assets/chapel.jpg";
import Filet from "../assets/Filet.jpg";
import Classi from "../assets/Classi.jpg";
import Blanc from "../assets/Blanc.jpg";

const Menu = () => {
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowTopBtn(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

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
            Menu
          </h1>
          <div className="flex items-center justify-center gap-3 text-sm md:text-base font-poppins">
            <span className="text-white hover:text-gold cursor-pointer">Home</span>
            <Coffee className="text-gold w-5 h-5" />
            <span className="text-gold font-medium">Menu</span>
          </div>
        </div>
      </motion.section>

      {/* ===== INTRO ===== */}
      <section className="text-center py-24 px-6 md:px-20 bg-white font-poppins">
        <p className="italic text-gray-400 text-lg mb-2 font-playfair">
          Make your Order
        </p>
        <h2 className="text-4xl font-bold text-gray-900 mb-6 font-playfair">
          Dishes On Our Menu
        </h2>
        <div className="flex justify-center items-center mb-8">
          <span className="w-16 h-[2px] bg-gray-300"></span>
          <span className="mx-2 text-gray-400 text-lg">❦</span>
          <span className="w-16 h-[2px] bg-gray-300"></span>
        </div>
        <p className="max-w-3xl mx-auto text-lg leading-relaxed text-gray-600">
          Explore a curated selection of our signature dishes — from sizzling grilled meats
          and creamy pasta to artisan pizzas and refreshing cocktails.
          Each meal is crafted with passion, using the freshest ingredients and authentic flavors
          that celebrate both tradition and creativity.
          Whether you're dining in, ordering out, or celebrating with friends,
          every plate tells a story of quality and care.
        </p>
      </section>

      {/* ===== BREAKFAST ===== */}
      <section className="py-20 px-6 md:px-20 bg-white font-poppins">
        <h2 className="text-center text-3xl md:text-4xl font-playfair italic text-yellow-700 mb-12">
          Breakfast
        </h2>

        <div className="space-y-12">
          {[{
            img: nachos, title: "Supreme Nachos", price: "£14.95",
            desc: "A morning favorite layered with melted cheddar, spiced beans, jalapeños, and a drizzle of creamy avocado dressing — served fresh and hot to jumpstart your day with flavor."
          }, {
            img: pancakes, title: "Golden Pancakes", price: "£12.50",
            desc: "Fluffy buttermilk pancakes stacked high and topped with golden maple syrup, whipped cream, and a handful of fresh seasonal berries."
          }, {
            img: omelette, title: "Sunrise Omelette", price: "£13.25",
            desc: "Three farm-fresh eggs whisked to perfection, folded with sautéed peppers, mushrooms, cheddar cheese, and a touch of fresh herbs."
          }, {
            img: avocadoToast, title: "Avocado Toast Deluxe", price: "£11.95",
            desc: "Creamy smashed avocado on toasted sourdough, topped with poached eggs, cherry tomatoes, and a sprinkle of chili flakes — light, healthy, and satisfying."
          }].map((item, i) => (
            <div key={i} className="flex flex-col md:flex-row items-center gap-8">
              <img src={item.img} alt={item.title} className="w-40 h-40 object-cover rounded-full shadow-md" />
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <h3 className="text-2xl text-yellow-700 font-semibold">{item.title}</h3>
                  <span className="text-yellow-700 font-bold text-lg">{item.price}</span>
                </div>
                <p className="text-gray-600 mt-3 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== IMAGE BANNER ===== */}
      <section
        className="relative w-full h-[300px] md:h-[450px] bg-center bg-cover flex items-center justify-center text-center font-poppins"
        style={{ backgroundImage: `url(${bgImg})` }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 text-white px-6">
          <h2 className="text-3xl md:text-5xl font-bold mb-3">
            Prepared On Site With
          </h2>
          <p className="text-2xl md:text-4xl italic text-yellow-500 font-playfair">
            Natural Ingredients
          </p>
        </div>
      </section>

      {/* ===== LUNCH ===== */}
      <section className="py-20 px-6 md:px-20 bg-white font-poppins">
        <h2 className="text-center text-3xl md:text-4xl font-playfair italic text-yellow-700 mb-12">
          Lunch
        </h2>

        <div className="space-y-12">
          {[{
            img: Filet, title: "Grilled Filet Steak", price: "£19.50",
            desc: "A juicy cut of beef grilled to perfection and served with garlic butter, sautéed greens, and creamy mashed potatoes."
          }, {
            img: Classi, title: "Classic Caesar Salad", price: "£11.25",
            desc: "Crisp romaine lettuce tossed in a creamy Caesar dressing with parmesan shavings, croutons, and a hint of lemon."
          }, {
            img: chapel, title: "Spicy Chicken Pasta", price: "£13.75",
            desc: "Tender pasta tossed with spicy tomato sauce, grilled chicken, and topped with fresh basil and shaved parmesan."
          }, {
            img: avocadoToast, title: "Mediterranean Wrap", price: "£12.95",
            desc: "Soft tortilla filled with grilled veggies, feta cheese, olives, and hummus — served warm with a side of house fries."
          }].map((item, i) => (
            <div key={i} className="flex flex-col md:flex-row items-center gap-8">
              <img src={item.img} alt={item.title} className="w-40 h-40 object-cover rounded-full shadow-md" />
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <h3 className="text-2xl text-yellow-700 font-semibold">{item.title}</h3>
                  <span className="text-yellow-700 font-bold text-lg">{item.price}</span>
                </div>
                <p className="text-gray-600 mt-3 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== CHAMPAGNE BANNER ===== */}
      <section
        className="relative w-full h-[300px] md:h-[450px] bg-center bg-cover flex items-center justify-center text-center font-poppins"
        style={{ backgroundImage: `url(${bgImg})` }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 text-white px-6">
          <h2 className="text-3xl md:text-5xl font-bold mb-3">Offering A Champagne</h2>
          <p className="text-2xl md:text-4xl italic text-yellow-500 font-playfair">
            As Complimentary
          </p>
        </div>
      </section>

      {/* ===== DESSERTS ===== */}
      <section className="py-20 px-6 md:px-20 bg-white font-poppins">
        <h2 className="text-center text-3xl md:text-4xl font-playfair italic text-yellow-700 mb-12">
          Desserts
        </h2>

        <div className="space-y-12">
          {[{
            img: chapel, title: "Chocolate Fudge Brownie", price: "£8.95",
            desc: "A rich, warm chocolate brownie topped with vanilla ice cream and hot fudge sauce — indulgence in every bite."
          }, {
            img: Filet, title: "Classic Cheesecake", price: "£9.50",
            desc: "Smooth, creamy New York–style cheesecake on a buttery biscuit base, topped with fresh berry compote."
          }, {
            img: Classi, title: "Strawberry Parfait", price: "£7.95",
            desc: "Layers of fresh strawberries, vanilla cream, and soft sponge cake, served chilled for a refreshing finish."
          }, {
            img: Blanc, title: "Tiramisu Delight", price: "£9.25",
            desc: "An Italian classic — espresso-soaked ladyfingers layered with mascarpone cream and dusted with cocoa powder."
          }].map((item, i) => (
            <div key={i} className="flex flex-col md:flex-row items-center gap-8">
              <img src={item.img} alt={item.title} className="w-40 h-40 object-cover rounded-full shadow-md" />
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <h3 className="text-2xl text-yellow-700 font-semibold">{item.title}</h3>
                  <span className="text-yellow-700 font-bold text-lg">{item.price}</span>
                </div>
                <p className="text-gray-600 mt-3 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== MAP ===== */}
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
    </>
  );
};

export default Menu;
