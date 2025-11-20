import React, { useRef, useState, useEffect } from 'react';
import { Coffee, Instagram, Twitter, Facebook, MapPin, Phone, User, Mail, Bookmark, FileText } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from '../components/Navbar';
import bgImg from "../assets/home-bg5.jpg";

const Contact = () => {
  const contacts = [
    {
      id: 1,
      title: "Our Location",
      text1: "123 Hanway Extension, Milton Villa City, New York",
      icon: <MapPin size={24} />,
    },
    {
      id: 2,
      title: "Call Us",
      text1: "Enquiry : (00) 123 456 788",
      text2: "Booking : (00) 123 456 789",
      icon: <Phone size={24} />,
    },
    {
      id: 3,
      title: "Mail Us",
      text1: "Email : Dishly@gmail.com",
      text2: "Support : support@example.com",
      icon: <Mail size={24} />,
    },
  ];

  const [status, setStatus] = useState("");
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowTopBtn(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ✅ Web3Forms submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    const formData = new FormData(e.target);
    formData.append("access_key", "baad02e4-d49e-439d-bfed-bfbf6997321c"); // ✅ your real access key

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      if (data.success) {
        setStatus("✅ Message sent successfully!");
        e.target.reset();
        setTimeout(() => setStatus(""), 4000);
      } else {
        setStatus("❌ Something went wrong. Try again.");
      }
    } catch (error) {
      console.error("Web3Forms Error:", error);
      setStatus("❌ Network error. Please try again later.");
    }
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
            Contact
          </h1>
          <div className="flex items-center justify-center gap-3 text-sm md:text-base font-poppins">
            <span className="text-white hover:text-gold cursor-pointer">Home</span>
            <Coffee className="text-gold w-5 h-5" />
            <span className="text-gold font-medium">Contact</span>
          </div>
        </div>
      </motion.section>

      {/* ===== SECTION 1 ===== */}
      <section className="bg-white text-center py-20 px-6 md:px-32 font-poppins">
        <div className="max-w-4xl mx-auto">
          <h3 className="italic text-gray-400 text-lg mb-2 font-serif">
            Enquiry and Feedback
          </h3>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Get In Touch
          </h2>

          <div className="flex items-center justify-center mb-8">
            <div className="h-[1px] w-24 bg-gray-300"></div>
            <span className="mx-3 text-gray-400 text-lg">❧</span>
            <div className="h-[1px] w-24 bg-gray-300"></div>
          </div>

          <p className="text-gray-600 leading-relaxed mb-12">
            We’d love to hear from you! Whether you’re planning a special dinner,
            hosting an event, or simply want to share your thoughts about your
            Dishly experience — our team is always ready to listen.
            <br />
            <br />
            Reach out with any enquiries, suggestions, or collaborations.
            Let’s make every dining moment unforgettable together.
          </p>

          <h4 className="font-semibold text-gray-900 tracking-wide mb-6">
            FOLLOW US
          </h4>

          <div className="flex justify-center space-x-6">
            <a href="https://twitter.com" className="text-gray-500 hover:text-sky-500">
              <Twitter size={22} />
            </a>
            <a href="https://facebook.com" className="text-gray-500 hover:text-blue-600">
              <Facebook size={22} />
            </a>
            <a href="mailto:Dishly@gmail.com" className="text-gray-500 hover:text-red-500">
              <Mail size={22} />
            </a>
          </div>
        </div>
      </section>

      {/* ===== CONTACT CARDS ===== */}
      <section className="bg-white py-20 px-6 md:px-20 font-poppins">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {contacts.map((item) => (
            <div
              key={item.id}
              className="relative text-center rounded-lg shadow-md p-10 bg-gray-50 text-gray-800 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-white border border-amber-500 p-3 rounded-md shadow-sm flex justify-center items-center">
                {item.icon}
              </div>

              <h3 className="mt-6 text-xl font-semibold mb-2 text-gray-900">
                {item.title}
              </h3>

              <div className="w-12 h-[2px] bg-amber-500 mx-auto mb-4"></div>

              <p className="text-sm leading-relaxed text-gray-600">{item.text1}</p>
              {item.text2 && (
                <p className="text-sm leading-relaxed text-gray-600 mt-2">
                  {item.text2}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ===== BACKGROUND IMAGE SECTION ===== */}
      <section
        className="relative bg-cover bg-center bg-fixed h-[300px] flex flex-col items-center justify-center text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1950&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>
        <div className="relative z-10 px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-3">
            Question And Support
          </h2>
          <p className="text-2xl italic text-amber-400 font-serif">
            Online Form
          </p>
        </div>
      </section>

      {/* ===== CONTACT FORM ===== */}
      <section className="bg-white py-20 px-6 md:px-32 font-poppins relative">
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-center border border-gray-200 rounded">
              <div className="p-3 border-r border-gray-200 text-gray-400">
                <User size={18} />
              </div>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                className="w-full p-3 focus:outline-none text-gray-700"
              />
            </div>

            <div className="flex items-center border border-gray-200 rounded">
              <div className="p-3 border-r border-gray-200 text-gray-400">
                <Mail size={18} />
              </div>
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                required
                className="w-full p-3 focus:outline-none text-gray-700"
              />
            </div>
          </div>

          <div className="flex items-center border border-gray-200 rounded">
            <div className="p-3 border-r border-gray-200 text-gray-400">
              <Bookmark size={18} />
            </div>
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              required
              className="w-full p-3 focus:outline-none text-gray-700"
            />
          </div>

          <div className="flex items-start border border-gray-200 rounded">
            <div className="p-3 border-r border-gray-200 text-gray-400">
              <FileText size={18} />
            </div>
            <textarea
              name="message"
              placeholder="Message"
              rows="5"
              required
              className="w-full p-3 focus:outline-none text-gray-700 resize-none"
            />
          </div>

          <div className="text-center">
            <button
              type="submit"
              className="border border-amber-500 text-amber-600 font-semibold py-3 px-8 rounded hover:bg-amber-500 hover:text-white transition-all duration-300"
            >
              Submit Now
            </button>
          </div>

          {status && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`text-center text-sm mt-4 ${
                status.includes("success")
                  ? "text-green-600 font-medium"
                  : status.includes("Sending")
                  ? "text-gray-400"
                  : "text-red-500"
              }`}
            >
              {status}
            </motion.p>
          )}
        </form>
      </section>

      {/* ===== SCROLL TO TOP BUTTON ===== */}
      {showTopBtn && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-black text-white w-14 h-14 rounded-full shadow-lg hover:bg-amber-500 hover:text-black transition-all duration-300 z-50 flex items-center justify-center"
        >
          ↑
        </motion.button>
      )}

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
           </footer>
    </>
  );
};

export default Contact;
