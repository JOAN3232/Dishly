// Import React and necessary hooks
import React, { useEffect, useState } from "react";
// Import navigation component
import Navbar from "../components/Navbar";
// Import background image
import bgImg from "../assets/home-bg4.jpg";
// Import animation utilities from framer-motion
import { motion, useScroll, useSpring } from "framer-motion";
// Import icons from lucide-react
import { Coffee, Twitter, Facebook, Instagram } from "lucide-react";
// Import chef images
import chef1 from "../assets/chef1.jpg";
import chef1Alt from "../assets/chef1Alt.jpg";
import chef2 from "../assets/chef2.jpg";
import chef2Alt from "../assets/chef2Alt.jpg";
// Import promotional image
import promoImg from "../assets/home-bg6.jpg";

// About page component
const About = () => {
    // Get scroll progress for animation
    const { scrollYProgress } = useScroll();
    // Create smooth spring animation for scroll progress
    const scaleY = useSpring(scrollYProgress, {
        stiffness: 100,    // Spring stiffness
        damping: 30,       // Spring damping
        restDelta: 0.001,  // Minimum movement threshold
    });

    // State to control visibility of back-to-top button
    const [showTopBtn, setShowTopBtn] = useState(false);

    // Effect to handle scroll event for back-to-top button
    useEffect(() => {
        // Handler to show/hide button based on scroll position
        const handleScroll = () => {
            setShowTopBtn(window.scrollY > 400); // Show button when scrolled past 400px
        };
        // Add scroll event listener
        window.addEventListener("scroll", handleScroll);
        // Cleanup event listener on unmount
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Function to handle scrolling to top of page
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    // Animation variant for fade-in effect with direction
    const fadeIn = (direction = "left") => ({
        hidden: { 
            opacity: 0,
            x: direction === "left" ? -80 : 80  // Slide in from left or right
        },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.8, ease: "easeOut" },
        },
    });

    // Animation variant for fade-in-up effect
    const fadeInUp = {
        hidden: { opacity: 0, y: 40 },          // Start invisible and below
        visible: { 
            opacity: 1, 
            y: 0,                               // Fade in and move up
            transition: { duration: 0.8 } 
        },
    };

    return (
        <>
            {/* Navigation Bar */}
            <Navbar />

            {/* Hero Section with Animated Entry */}
            <motion.section
                initial={{ opacity: 0, y: 50 }}      // Start invisible and below
                whileInView={{ opacity: 1, y: 0 }}   // Fade in and move up when in view
                transition={{ duration: 1 }}          // Animation duration
                className="relative w-full h-[250px] md:h-[320px] bg-cover bg-center flex flex-col justify-center items-center text-white"
                style={{ backgroundImage: `url(${bgImg})` }}  // Background image
            >
                {/* Dark overlay for better text visibility */}
                <div className="absolute inset-0 bg-black/70"></div>
                {/* Hero content */}
                <div className="relative z-10 text-center">
                    {/* Page title */}
                    <h1 className="text-4xl md:text-5xl font-extrabold font-playfair mb-4">
                        About Us
                    </h1>
                    {/* Breadcrumb navigation */}
                    <div className="flex items-center justify-center gap-3 text-sm md:text-base font-poppins">
                        <span className="text-white hover:text-gold cursor-pointer">
                            Home
                        </span>
                        <Coffee className="text-gold w-5 h-5" /> {/* Separator icon */}
                        <span className="text-gold font-medium">About Us</span>
                    </div>
                </div>
            </motion.section>

            {/* INTRO SECTION */}
            <section className="text-center py-24 px-6 md:px-20 bg-white">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">Introduction</h2>
                <div className="flex justify-center items-center mb-8">
                    <span className="w-16 h-[2px] bg-gray-300"></span>
                    <span className="mx-2 text-gray-400 text-lg">❦</span>
                    <span className="w-16 h-[2px] bg-gray-300"></span>
                </div>
                <p className="max-w-3xl mx-auto text-lg leading-relaxed text-gray-600">
                    At <strong>Dishly</strong>, we believe that food is more than just a
                    meal — it’s a celebration of culture, flavor, and togetherness. Since
                    our humble beginnings in 2025, we’ve been committed to crafting dishes
                    that tell a story — using fresh, locally sourced ingredients and
                    timeless cooking techniques passed down through generations.
                </p>
                <p className="mt-8 text-xl font-semibold text-gray-900">
                    – Agu Joan
                    <br />
                    <span className="text-yellow-600 text-base font-medium">
                        Founder & CEO
                    </span>
                </p>
            </section>

            {/* Kitchen Team Section */}
            <section className="py-24 px-6 md:px-20 bg-white">
                {/* Section header */}
                <div className="text-center mb-14">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">
                        Behind the Kitchen
                    </h2>
                    {/* Section description */}
                    <p className="max-w-2xl mx-auto text-lg text-gray-600">
                        Meet the passionate chefs and culinary artists who bring our flavors
                        to life every single day.
                    </p>
                </div>

                {/* Chef photos grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Chef 1 - Image with hover effect */}
                    <div className="relative group overflow-hidden rounded-2xl shadow-lg">
                        {/* Default image */}
                        <img
                            src={chef1}
                            alt="Chef preparing food"
                            className="w-full h-[400px] object-cover transition-opacity duration-500 group-hover:opacity-0"
                        />
                        {/* Hover image */}
                        <img
                            src={chef1Alt}
                            alt="Chef smiling in the kitchen"
                            className="absolute top-0 left-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                        />
                    </div>

                    {/* Chef 2 - Image with hover effect */}
                    <div className="relative group overflow-hidden rounded-2xl shadow-lg">
                        {/* Default image */}
                        <img
                            src={chef2}
                            alt="Chef cooking"
                            className="w-full h-[400px] object-cover transition-opacity duration-500 group-hover:opacity-0"
                        />
                        {/* Hover image - appears when hovering */}
                        <img
                            src={chef2Alt}
                            alt="Chef plating dish"
                            className="absolute top-0 left-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                        />
                    </div>
                </div>
            </section>

            {/* Journey Timeline Section */}
            <div className="bg-black text-white font-poppins relative overflow-hidden">
                {/* Animated timeline line that scales based on scroll */}
                <motion.div
                    className="absolute left-1/2 transform -translate-x-1/2 w-[2px] bg-yellow-500 origin-top hidden md:block"
                    style={{ scaleY }} // Spring animation based on scroll progress
                ></motion.div>

                <section className="py-24 px-6 md:px-20">
                    {/* Section header */}
                    <div className="text-center mb-16">
                        {/* Begin button */}
                        <button className="bg-yellow-600 text-black px-6 py-2 text-sm font-semibold tracking-widest uppercase mb-8">
                            Begin Here
                        </button>
                        {/* Section title */}
                        <h2 className="text-4xl font-bold">Our Journey</h2>
                    </div>

                    {/* Journey timeline items container */}
                    <div className="space-y-24">
                        {/* Journey Item with animation */}
                        <motion.div
                            className="flex flex-col md:flex-row-reverse items-center gap-8"
                            variants={fadeIn("right")}  // Use fade-in animation from right
                            initial="hidden"            // Start hidden
                            whileInView="visible"       // Animate when in view
                            viewport={{ once: true, amount: 0.3 }} // Trigger animation when 30% visible
                        >
                            {/* Image section */}
                            <div className="md:w-1/2">
                                <img
                                    src={chef2}
                                    alt="Restaurant opening"
                                    className="rounded-xl w-full h-[300px] object-cover shadow-lg"
                                />
                            </div>
                            {/* Content section */}
                            <div className="md:w-1/2 text-center md:text-right md:pr-16">
                                {/* Timeline event title */}
                                <h3 className="text-2xl font-bold text-yellow-500 mb-2">
                                    Drive Through Restaurant
                                </h3>
                                {/* Timeline date */}
                                <p className="text-sm text-gray-400 mb-2">August 2025</p>
                                {/* Timeline description */}
                                <p className="text-gray-300 leading-relaxed">
                                    It all started with a small drive-through stall serving
                                    homemade burgers and fries to locals. The passion for fast,
                                    quality food soon became the heart of our brand.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </section>
            </div>

            {/* Map Section with Animation */}
            <motion.section
                initial={{ opacity: 0, y: 50 }}      // Start invisible and below
                whileInView={{ opacity: 1, y: 0 }}   // Fade in and move up when in view
                transition={{ duration: 1 }}          // Animation duration
                className="relative w-full h-[500px] overflow-hidden font-poppins"
            >
                {/* Google Maps iframe */}
                <iframe
                    title="Restaurant Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d9931.428640355367!2d-0.12933831387854897!3d51.50788017623427!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604cc9cbb1a0b%3A0x42dd15e56f9ebc05!2sTrafalgar%20Square%2C%20London!5e0!3m2!1sen!2suk!4v1707688413052!5m2!1sen!2suk"
                    width="100%"
                    height="100%"
                    allowFullScreen=""
                    loading="lazy"      // Lazy load the map for better performance
                    className="border-0"
                ></iframe>

                {/* Overlay with location information */}
                <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center text-white">
                    {/* Location heading */}
                    <h2 className="text-4xl md:text-5xl font-bold font-playfair mb-2">
                        Find Us Here
                    </h2>
                    {/* Address text */}
                    <p className="text-lg md:text-xl italic text-gold">
                        Trafalgar Square, London
                    </p>
                </div>
            </motion.section>

            {/* Footer Section */}
            <footer className="bg-[#0f0f0f] text-gray-300 font-poppins relative pt-12">
                {/* Footer Top Section - Social Media and Newsletter */}
                <div className="w-full flex flex-col md:flex-row justify-between items-center px-6 md:px-20 pb-8 border-b border-gray-800">
                    {/* Social Media Links */}
                    <div className="flex items-center gap-4 mb-6 md:mb-0">
                        <span className="uppercase tracking-wide text-sm text-gray-400">
                            Follow Us:
                        </span>
                        {/* Twitter Link */}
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

                {/* Back to Top Button - Only shows when scrolled down */}
                {showTopBtn && (
                    <motion.button
                        whileHover={{ scale: 1.1 }}  // Scale up on hover
                        whileTap={{ scale: 0.9 }}    // Scale down when clicked
                        onClick={scrollToTop}         // Scroll to top when clicked
                        className="fixed bottom-8 right-8 bg-black text-white w-14 h-14 rounded-full shadow-lg hover:bg-gold transition-all duration-300 z-50 flex items-center justify-center"
                    >
                        {/* Upward Arrow Icon */}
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

export default About;
