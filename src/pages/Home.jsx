import React, { useState, useEffect } from "react";
import { FaChevronDown, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { motion } from "framer-motion";
import img1 from "../assets/home-bg.jpg";
import img2 from "../assets/home-bg2.jpg";
import img3 from "../assets/home-bg3.jpg";
import promoImg from "../assets/home-bg6.jpg";
import aboutImg from "../assets/home-bg4.jpg";
import serviceImg from "../assets/home-bg5.jpg";
import recipeLeft from "../assets/recipe-left.jpg";
import recipeCenter from "../assets/recipe-center.jpg";
import recipeRight from "../assets/recipe-right.jpg";
import chefImg from "../assets/chef.png";
import menu1 from "../assets/menu1.jpg";
import menu2 from "../assets/menu2.jpg";
import menu3 from "../assets/menu3.jpg";
import menu4 from "../assets/menu4.jpg";
import menu5 from "../assets/menu5.jpg";
import menu6 from "../assets/menu6.jpg";
import team1 from "../assets/team1.jpg";
import team2 from "../assets/team2.jpg";
import team3 from "../assets/team3.jpg";
import blog1 from "../assets/blog1.jpg";
import blog2 from "../assets/blog2.jpg";
import { Link } from "react-router-dom"; // ✅ import this
// import Lenis from 'lenis';
import Lenis from '@studio-freight/lenis';

import {
  Martini,
  Fish,
  ChefHat,
  Drumstick,
  Truck,
  Beer,
  Coffee,
  Wine,
  Milk,
  Croissant,
  Utensils,
  Facebook,
  Twitter,
  Instagram,
  ArrowUp,
  Mail,
  Youtube,
  Linkedin
} from "lucide-react";








export default function Home() {

  // DISCOUNT 
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Lazy-load the background image to prevent initial lag
    const timer = setTimeout(() => setLoaded(true), 400);
    return () => clearTimeout(timer);
  }, []);

  // THE CARDS 
  const features = [
    {
      title: "High Quality Foods",
      text: "We serve only the finest, chef-curated dishes made from fresh, locally sourced ingredients to ensure flavor in every bite.",
      icon: (
        <Utensils className="w-12 h-12 text-gray-800 group-hover:text-gold transition-colors duration-300" />
      ),
    },
    {
      title: "Inspiring Recipes",
      text: "Every meal at Dishly is crafted from passion and creativity — recipes that blend tradition with a modern dining experience.",
      icon: (
        <Martini className="w-12 h-12 text-gray-800 group-hover:text-gold transition-colors duration-300" />
      ),
    },
    {
      title: "Salutary Meals",
      text: "Healthy, balanced, and full of taste — our menu is designed to nourish your body while satisfying your cravings.",
      icon: (
        <Fish className="w-12 h-12 text-gray-800 group-hover:text-gold transition-colors duration-300" />
      ),
    },
    {
      title: "Veteran Staff",
      text: "Our expert chefs and experienced staff are dedicated to providing a world-class dining experience from start to finish.",
      icon: (
        <ChefHat className="w-12 h-12 text-gray-800 group-hover:text-gold transition-colors duration-300" />
      ),
    },
    {
      title: "Pristine Ingredients",
      text: "We take pride in using handpicked, farm-fresh ingredients that highlight the authentic taste and aroma of every dish.",
      icon: (
        <Drumstick className="w-12 h-12 text-gray-800 group-hover:text-gold transition-colors duration-300" />
      ),
    },
    {
      title: "Express Delivery",
      text: "Enjoy the taste of Dishly anywhere — our swift and reliable delivery ensures your food arrives hot and fresh, every time.",
      icon: (
        <Truck className="w-12 h-12 text-gray-800 group-hover:text-gold transition-colors duration-300" />
      ),
    },
  ];

  const images = [img1, img2, img3];
  const [current, setCurrent] = useState(0);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % images.length);
  const prevSlide = () =>
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 6000);
    return () => clearInterval(timer);
  }, []);


  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Cleanup to avoid scroll lock when navigating between pages
    return () => {
      lenis.destroy();
    };
  }, []);

  // Newsletter form state
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();

    // simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setMessage("❌ Please enter a valid email address");
      return;
    }

    setLoading(true);
    setMessage("");

    // simulate API call
    setTimeout(() => {
      setLoading(false);
      setMessage("✅ Thank you for subscribing!");
      setEmail("");
    }, 1500);
  };

  const [showTopBtn, setShowTopBtn] = useState(false);

  // Show scroll-to-top button on scroll
  useEffect(() => {
    const handleScroll = () => {
      setShowTopBtn(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };


  return (
    <>
      {/* ========== HERO SECTION ========== */}
      {/* ========== HERO SECTION ========== */}
      <section className="relative w-full h-screen overflow-hidden">
        {/* Background Images */}
        {images.map((img, index) => (
          <div
            key={index}
            className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ease-in-out ${index === current ? "opacity-100" : "opacity-0"
              }`}
            style={{
              backgroundImage: `url(${img})`,
              backgroundSize: "cover",
              backgroundPosition: "center center",
              backgroundRepeat: "no-repeat",
            }}
          >
            <div className="absolute inset-0 bg-black/60"></div>
          </div>
        ))}

        {/* Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-8 top-1/2 -translate-y-1/2 z-20 bg-black/40 hover:bg-black/70 text-white p-3 rounded-full transition"
        >
          <FaChevronLeft />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-8 top-1/2 -translate-y-1/2 z-20 bg-black/40 hover:bg-black/70 text-white p-3 rounded-full transition"
        >
          <FaChevronRight />
        </button>

        {/* Text Content */}
        <div className="absolute inset-0 z-10 flex flex-col justify-center items-center text-center text-white px-6">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-gold italic text-xl md:text-2xl mb-2 font-playfair"
          >
            Taste The Difference
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
            className="text-4xl md:text-6xl font-bold mb-6 tracking-wide font-playfair"
          >
            FINE & DELICIOUS FOOD
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="bg-gold px-8 py-3 inline-block font-semibold text-black text-sm md:text-base tracking-wider font-poppins clip-path-[polygon(10%_0,90%_0,100%_100%,0%_100%)]"
          >
            SINCE 2025
          </motion.div>
        </div>

        {/* Down Arrow */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20">
          <button
            onClick={() => {
              const nextSection = document.querySelector("#about-section");
              if (nextSection) {
                nextSection.scrollIntoView({ behavior: "smooth" });
              } else {
                window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
              }
            }}
            className="focus:outline-none group"
          >
            <FaChevronDown className="text-white text-3xl animate-bounce group-hover:text-gold transition-all duration-300" />
          </button>
        </div>
      </section>

      {/* ========== ABOUT SECTION ========== */}
      <section className="w-full bg-white mt-20 py-20 px-6 md:px-20 flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Left Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="md:w-1/2 text-center md:text-left"
        >
          <p className="text-gray-400 italic font-playfair text-xl mb-1">
            History of
          </p>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-black mb-4">
            Our Restaurant
          </h2>

          <div className="flex items-center justify-center md:justify-start mb-6">
            <div className="h-[1px] w-16 bg-gray-300"></div>
            <span className="mx-3 text-gray-400 text-sm font-playfair">✦</span>
            <div className="h-[1px] w-16 bg-gray-300"></div>
          </div>

          <p className="text-gray-600 leading-relaxed mb-8 font-poppins">
            “At Dishly, we believe every meal tells a story — one of flavor, comfort, and connection. From your favorite local kitchens to your doorstep, we bring dishes crafted with care and delivered with ease. Taste the joy of convenience, the warmth of community, and the satisfaction of food made just for you. Dishly — where every bite feels like home.”
          </p>

          <button className="relative bg-gold text-white font-semibold px-8 py-3 font-poppins tracking-wider transition duration-300 hover:bg-yellow-600">
            Our Story
            <span className="absolute -bottom-[4px] -left-[4px] w-4 h-4 border-b-2 border-l-2 border-gold"></span>
            <span className="absolute -top-[4px] -right-[4px] w-4 h-4 border-t-2 border-r-2 border-gold"></span>
          </button>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="md:w-1/2 relative"
        >
          <div className="relative overflow-hidden group">
            <img
              src={aboutImg}
              alt="Our Restaurant"
              className="rounded-none shadow-lg border-[8px] border-white transform transition duration-700 group-hover:-translate-y-3"
            />
            <div className="absolute -bottom-5 -right-5 w-full h-full border-4 border-gold"></div>
          </div>
        </motion.div>
      </section>

      {/* ========== OUR SERVICES SECTION ========== */}
      <section className="w-full bg-white py-20 px-6 md:px-20 flex flex-col md:flex-row-reverse items-center justify-between gap-12">
        {/* Right Text */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="md:w-1/2 text-center md:text-left"
        >
          <p className="text-gray-400 italic font-playfair text-xl mb-1">
            Dedicated
          </p>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-black mb-4">
            Our Services
          </h2>

          <div className="flex items-center justify-center md:justify-start mb-6">
            <div className="h-[1px] w-16 bg-gray-300"></div>
            <span className="mx-3 text-gray-400 text-sm font-playfair">✦</span>
            <div className="h-[1px] w-16 bg-gray-300"></div>
          </div>

          <p className="text-gray-600 leading-relaxed mb-8 font-poppins">
            We provide exceptional dining experiences with outstanding service
            and quality ingredients that make every meal memorable.
          </p>

          <button className="relative bg-gold text-white font-semibold px-8 py-3 font-poppins tracking-wider transition duration-300 hover:bg-yellow-600">
            Our Story
            <span className="absolute -bottom-[4px] -left-[4px] w-4 h-4 border-b-2 border-l-2 border-gold"></span>
            <span className="absolute -top-[4px] -right-[4px] w-4 h-4 border-t-2 border-r-2 border-gold"></span>
          </button>
        </motion.div>

        {/* Left Image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="md:w-1/2 relative"
        >
          <div className="relative overflow-hidden group">
            <img
              src={serviceImg}
              alt="Our Services"
              className="rounded-none shadow-lg border-[8px] border-white transform transition duration-700 group-hover:-translate-y-3"
            />
            <div className="absolute -bottom-5 -right-5 w-full h-full border-4 border-gold"></div>
          </div>
        </motion.div>
      </section>
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        className="w-full flex flex-col md:flex-row overflow-hidden font-poppins"
      >
        {/* Left */}
        <div
          className="w-full md:w-[30%] h-[500px] bg-cover bg-center transition-transform duration-700 hover:scale-105"
          style={{
            backgroundImage: loaded ? `url(${recipeLeft})` : "none",
            transform: "translateZ(0)",
            willChange: "transform",
          }}
        ></div>
        {/* recipie section  */}
        {/* Center */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative w-full md:w-[40%] h-[500px] bg-cover bg-center flex items-center justify-center text-center"
          style={{
            backgroundImage: loaded ? `url(${recipeCenter})` : "none",
          }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
          <div className="relative z-10 text-white text-center px-6 md:px-10">
            <h2 className="text-5xl md:text-6xl font-extrabold leading-tight font-playfair tracking-wide drop-shadow-lg">
              Over <span className="text-gold">250</span> Delicious & Tasty
            </h2>
            <p className="text-gold italic text-2xl md:text-3xl mt-4 font-playfair tracking-wide drop-shadow-md">
              Recipes
            </p>
          </div>
        </motion.div>

        {/* Right */}
        <div
          className="w-full md:w-[30%] h-[500px] bg-cover bg-center transition-transform duration-700 hover:scale-105"
          style={{
            backgroundImage: loaded ? `url(${recipeRight})` : "none",
            transform: "translateZ(0)",
            willChange: "transform",
          }}
        ></div>
      </motion.section>
      {/* STUNNING THINGS  */}
      <section className="w-full bg-white py-24 px-6 md:px-20 font-poppins">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-gray-400 italic font-playfair text-xl">For your comfort</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-2 font-playfair">
            Stunning Things
          </h2>

          {/* Decorative line */}
          <div className="flex justify-center items-center mt-4">
            <div className="h-[1px] w-16 bg-gray-300"></div>
            <span className="mx-3 text-gray-400 text-sm font-playfair">✿</span>
            <div className="h-[1px] w-16 bg-gray-300"></div>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative border border-gray-200 bg-white text-center p-10 transition-all duration-500 rounded-sm hover:shadow-lg group overflow-hidden"
            >
              {/* Gold corners */}
              <span className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-transparent group-hover:border-gold transition-all duration-500"></span>
              <span className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-transparent group-hover:border-gold transition-all duration-500"></span>

              {/* Icon */}
              <div className="flex justify-center mb-6">{card.icon}</div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-4">{card.title}</h3>

              {/* Text */}
              <p className="text-gray-600 leading-relaxed">{card.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ========== DISCOUNT / RESERVATION SECTION ========== */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        className="relative w-full h-[500px] bg-cover bg-center flex flex-col justify-center items-center text-center overflow-hidden font-poppins"
        style={{
          backgroundImage: loaded ? `url(${promoImg})` : "none",
          transform: "translateZ(0)",
          willChange: "transform",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/70"></div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative z-10 px-4"
        >
          <p className="text-gold italic text-3xl font-playfair mb-6">
            Enjoy with Family and Friends
          </p>

          <div className="border-4 border-dashed border-gold px-12 py-6 inline-block mb-6">
            <h2 className="text-white text-5xl md:text-6xl font-extrabold font-poppins">
              25% Discount
            </h2>
          </div>

          <p className="text-white font-semibold text-lg md:text-xl mb-10">
            for Family Parties! Use Coupon: <span className="text-gold">015</span>
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="bg-gold text-white px-10 py-3 text-lg md:text-xl font-playfair italic rounded-none tracking-wide "
          >
            Make a Reservation
          </motion.button>
        </motion.div>
      </motion.section>

      {/* ========== CHEF & MENU HIGHLIGHTS SECTION ========== */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="w-full bg-white py-24 px-6 md:px-20 font-poppins"
      >
        <div className="flex flex-col md:flex-row justify-center items-center gap-16">
          {/* LEFT SIDE ITEMS */}
          <div className="flex flex-col gap-16 text-right md:w-1/3">
            {[
              {
                title: "Salubrious Snacks",
                text: "Nutritious bites crafted with care — made from wholesome ingredients to fuel your day with flavor and health.",
                icon: <Croissant className="w-12 h-12 text-gold group-hover:text-yellow-600 transition-all duration-300" />,

              },
              {
                title: "Healthy Drinks",
                text: "Freshly blended juices, smoothies, and detox beverages to keep you energized and refreshed.",
                icon: <Beer className="w-12 h-12 text-gold group-hover:text-yellow-600 transition-all duration-300" />,
              },
              {
                title: "Chocolate Desserts",
                text: "Indulge in our decadent chocolate desserts — a perfect balance of richness and delight.",
                icon: <Coffee className="w-12 h-12 text-gold group-hover:text-yellow-600 transition-all duration-300" />,
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
                className="flex justify-end items-center gap-4 group"
              >
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.text}
                  </p>
                </div>
                <div>{item.icon}</div>
              </motion.div>
            ))}
          </div>

          {/* CENTER IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="md:w-1/3 flex justify-center relative"
            style={{
              transform: "translateZ(0)",
              willChange: "transform",
              alignSelf: "stretch", // ✅ helps it stretch with parent flex
            }}
          >
            {/* Soft Gold Glow Behind Chef */}
            <div className="absolute -z-10 w-72 h-72 md:w-96 md:h-96 bg-gold/20 rounded-full blur-3xl animate-pulse-slow bottom-0"></div>

            {/* Chef Image */}
            {loaded && (
              <img
                src={chefImg}
                alt="Chef"
                loading="lazy"
                className="h-full w-auto max-h-[800px] object-cover drop-shadow-xl transition-transform duration-700 hover:scale-105"
              />
            )}
          </motion.div>


          {/* RIGHT SIDE ITEMS */}
          <div className="flex flex-col gap-16 text-left md:w-1/3">
            {[
              {
                title: "Hot Spirits",
                text: "A curated selection of fine wines and craft cocktails — perfect for any mood or meal pairing.",
                icon: <Wine className="w-12 h-12 text-gold group-hover:text-yellow-600 transition-all duration-300" />,
              },
              {
                title: "Packaged Foods",
                text: "Convenient, chef-prepared meals made to-go — fresh, flavorful, and ready when you are.",
                icon: <Milk className="w-12 h-12 text-gold group-hover:text-yellow-600 transition-all duration-300" />,
              },
              {
                title: "Spicy Stuff",
                text: "A bold menu crafted for spice lovers — bringing authentic heat and exotic flavors to your plate.",
                icon: <Drumstick className="w-12 h-12 text-gold group-hover:text-yellow-600 transition-all duration-300" />,
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
                className="flex justify-start items-center gap-4 group"
              >
                <div>{item.icon}</div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
      {/* ========== SEASONAL MENUS SECTION ========== */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="w-full bg-[#fdfaf6] py-24 px-6 md:px-20 font-poppins"
      >
        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
          {/* LEFT TEXT CONTENT */}
          <div className="md:w-1/3 text-center md:text-left">
            <p className="text-gray-400 italic font-playfair text-2xl mb-2">Embracing</p>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 font-playfair mb-6">
              Seasonal Menus
            </h2>

            {/* Decorative line */}
            <div className="flex justify-center md:justify-start items-center mb-6">
              <div className="h-[1px] w-12 bg-gray-300"></div>
            </div>

            <p className="text-gray-600 leading-relaxed mb-10">
              At Dishly, we believe dining is an art — where every flavor tells a story, every plate inspires connection, and every moment lingers long after the meal.
            </p>

            {/* Fancy bordered button */}
            <div className="relative inline-block group">
              <button className="bg-black text-white font-semibold px-10 py-3 text-lg tracking-wide transition-all duration-300 group-hover:bg-gold">
                Shop Now
              </button>
              <span className="absolute -bottom-[4px] -left-[4px] w-4 h-4 border-b-2 border-l-2 border-gold"></span>
              <span className="absolute -top-[4px] -right-[4px] w-4 h-4 border-t-2 border-r-2 border-gold"></span>
            </div>
          </div>

          {/* RIGHT IMAGE GRID */}
          <div className="md:w-2/3 grid grid-cols-2 md:grid-cols-3 gap-0">
            {[menu1, menu2, menu3, menu4, menu5, menu6].map((img, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
                className="relative group overflow-hidden cursor-pointer"
              >
                {/* Image */}
                <img
                  src={img}
                  alt={`Menu ${index + 1}`}
                  className="w-full h-[220px] md:h-[280px] object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-[#c6a654]/70 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                  {/* Cross Icon */}
                  <div className="relative w-16 h-16 flex items-center justify-center">
                    <div className="absolute bg-white h-[2px] w-10 rounded"></div>
                    <div className="absolute bg-white w-[2px] h-10 rounded"></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
      {/* ========== TEAM MEMBERS SECTION ========== */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="w-full bg-white py-24 px-6 md:px-20 font-poppins"
      >
        {/* Section Heading */}
        <div className="text-center mb-16">
          <p className="text-gray-400 italic font-playfair text-2xl mb-2">
            Talent and Experience
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 font-playfair mb-3">
            Team Members
          </h2>

          <div className="flex justify-center items-center mt-2">
            <div className="h-[1px] w-16 bg-gray-300"></div>
            <span className="mx-3 text-gray-400 text-sm font-playfair">✦</span>
            <div className="h-[1px] w-16 bg-gray-300"></div>
          </div>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 md:gap-12">
          {[
            {
              name: "MARY SANDRA",
              role: "Executive Chef",
              img: team2,
            },
            {
              name: "KEN TAN",
              role: "Head Chef",
              img: team1,
            },
            {
              name: "SAMUEL BLAKE",
              role: "Pastry Specialist",
              img: team3,
            },
          ].map((member, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.3 }}
              className="relative overflow-hidden group shadow-lg bg-white"
            >
              {/* Image */}
              <img
                src={member.img}
                alt={member.name}
                className="w-full h-[420px] object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Overlay (Bottom Reveal) */}
              <div className="absolute bottom-0 left-0 w-full bg-white/95 text-center py-6 translate-y-full group-hover:translate-y-0 transition-all duration-500 ease-out shadow-lg">
                <h3 className="text-gray-900 text-xl font-bold mb-1 font-playfair">
                  {member.name}
                </h3>
                <p className="text-gray-500 text-sm mb-4 font-poppins">
                  {member.role}
                </p>

                {/* Social Icons */}
                <div className="flex justify-center space-x-4">
                  <a
                    href="#"
                    className="bg-[#c6a654] hover:bg-[#b39346] p-2.5 rounded text-white transition"
                  >
                    <Facebook size={18} />
                  </a>
                  <a
                    href="#"
                    className="bg-[#c6a654] hover:bg-[#b39346] p-2.5 rounded text-white transition"
                  >
                    <Mail size={18} />
                  </a>
                  <a
                    href="#"
                    className="bg-[#c6a654] hover:bg-[#b39346] p-2.5 rounded text-white transition"
                  >
                    <Youtube size={18} />
                  </a>
                  <a
                    href="#"
                    className="bg-[#c6a654] hover:bg-[#b39346] p-2.5 rounded text-white transition"
                  >
                    <Linkedin size={18} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>


      {/* ========== NEWSLETTER / CTA SECTION ========== */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative w-full h-[400px] bg-cover bg-center flex flex-col justify-center items-center text-center overflow-hidden"
        style={{
          backgroundImage: `url(${aboutImg})`,
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Content */}
        <div className="relative z-10 text-white px-6 md:px-10 w-full max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Need A Quality & Taste Improve?
          </h2>
          <p className="text-gold italic text-2xl md:text-3xl font-playfair mb-8">
            Signup with Newsletter
          </p>

          {/* Form */}
          <form
            onSubmit={handleSubscribe}
            className="flex flex-col md:flex-row items-center justify-center gap-4"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="px-6 py-3 w-[280px] md:w-[350px] rounded-none text-black font-poppins focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-gold text-white px-8 py-3 font-semibold tracking-wider hover:bg-yellow-600 transition-all duration-300 rounded-none disabled:opacity-70"
            >
              {loading ? "Subscribing..." : "Subscribe"}
            </button>
          </form>

          {/* Feedback Message */}
          {message && (
            <p className="mt-4 text-sm font-medium text-gold">{message}</p>
          )}
        </div>
      </motion.section>

      {/* ========== BLOG SECTION ========== */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="w-full bg-white py-24 px-6 md:px-20 font-poppins"
      >
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-gray-400 italic font-playfair text-xl">Latest News</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-2 font-playfair">
            Blog Posts
          </h2>

          <div className="flex justify-center items-center mt-4">
            <div className="h-[1px] w-16 bg-gray-300"></div>
            <span className="mx-3 text-gray-400 text-sm font-playfair">✦</span>
            <div className="h-[1px] w-16 bg-gray-300"></div>
          </div>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {[
            {
              image: blog1,
              title: "Mini Sweet Quiches",
              slug: "mini-sweet-quiches",
              tags: ["Dining", "Food"],
              author: "Designer",
              date: "March 25, 2025",
              comments: "No Comments",
              desc: "Nam tellus libero, egestas at elementum nec, tincidunt vel urna. Mauris commodo felis nec vestibulum scelerisque. Praesent faucibus metus augue, vel eleifend orci cursus...",
            },
            {
              image: blog2,
              title: "Dishes You Must Try",
              slug: "dishes-you-must-try",
              tags: ["Dining", "Dishes"],
              author: "Designer",
              date: "March 25, 2025",
              comments: "No Comments",
              desc: "Fusce gravida orci at mi rutrum sodales. Sed sit amet posuere dolor. Morbi scelerisque ante vitae erat scelerisque, vel venenatis nibh blandit. Proin in...",
            },
          ].map((post, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="bg-white shadow-lg hover:shadow-xl transition-all duration-500 rounded overflow-hidden"
            >
              {/* ✅ Clickable Image */}
              <Link to={`/blog/${post.slug}`}>
                <div className="overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-[300px] object-cover transform transition-transform duration-700 hover:scale-110"
                  />
                </div>
              </Link>

              {/* Content */}
              <div className="p-6">
                {/* Tags */}
                <div className="flex gap-2 mb-3">
                  {post.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="bg-black text-white text-xs font-semibold px-2 py-1 rounded-sm"
                    >
                      {tag.toUpperCase()}
                    </span>
                  ))}
                </div>

                {/* ✅ Clickable Title */}
                <Link to={`/blog/${post.slug}`}>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 hover:text-gold transition-colors duration-300 cursor-pointer">
                    {post.title}
                  </h3>
                </Link>

                {/* Meta */}
                <div className="flex items-center text-gray-500 text-sm mb-4 space-x-4">
                  <span>👤 {post.author}</span>
                  <span>📅 {post.date}</span>
                  <span>💬 {post.comments}</span>
                </div>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed">{post.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* MAP  */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative w-full h-[500px] overflow-hidden font-poppins"
      >
        {/* Map */}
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

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold font-playfair mb-2">Find Us Here</h2>
          <p className="text-lg md:text-xl italic text-gold">Trafalgar Square, London</p>
        </div>
      </motion.section>

      {/* ========== FOOTER ========== */}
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
            <h3 className="text-xl font-semibold text-white mb-4">Contact Us</h3>
            <p className="text-gray-400">Dishly@gmail.com</p>
            <p className="text-gray-400 mt-2">+234 91-364-666-79</p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="py-6 text-center text-gray-500 text-sm tracking-wide bg-black">
          © 2025 DISHLY. ALL RIGHTS RESERVED.
        </div>

        {/* Back to Top Button */}
        {showTopBtn && (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 bg-black text-white w-14 h-14 rounded-full shadow-lg hover:bg-gold transition-all duration-300 z-50 flex items-center justify-center"
          >
            {/* Custom Elegant Arrow SVG */}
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
}
