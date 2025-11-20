import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MessageSquare, Send, ChevronDown } from "lucide-react";

export default function HelpCenter() {
  const gold = "#caa969";
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      question: "How can I track my food order?",
      answer:
        "After placing an order, go to your profile → 'My Orders' to view real-time order updates and delivery progress.",
    },
    {
      question: "What payment methods are supported?",
      answer:
        "Dishly supports Paystack, credit/debit cards, and direct bank transfers for secure payments.",
    },
    {
      question: "How do I cancel or modify my order?",
      answer:
        "You can cancel or edit an order within 5 minutes of placing it. Visit 'My Orders' and choose the desired option.",
    },
    {
      question: "How do I contact customer support?",
      answer:
        "You can use the contact form below or email us directly at support@dishly.com for quick help.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0c0c0c] text-white px-6 py-10 md:px-20 font-poppins">
      <h1
        className="text-3xl font-playfair text-center mb-10"
        style={{ color: gold }}
      >
        Help Center
      </h1>

      <div className="max-w-3xl mx-auto space-y-10">
        {/* 🧠 FAQ Section */}
        <section className="bg-[#1a1a1a] p-6 rounded-xl border border-[#caa969]/20">
          <h2
            className="text-xl font-semibold mb-4"
            style={{ color: gold }}
          >
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border-b border-[#2a2a2a] pb-3 cursor-pointer"
                onClick={() =>
                  setOpenFAQ(openFAQ === index ? null : index)
                }
              >
                <div className="flex justify-between items-center">
                  <span className="font-medium">{faq.question}</span>
                  <ChevronDown
                    size={20}
                    className={`transition-transform ${
                      openFAQ === index ? "rotate-180 text-[#caa969]" : ""
                    }`}
                  />
                </div>
                {openFAQ === index && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-gray-400 text-sm mt-2"
                  >
                    {faq.answer}
                  </motion.p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 📞 Contact Section */}
        <section className="bg-[#1a1a1a] p-6 rounded-xl border border-[#caa969]/20">
          <h2
            className="text-xl font-semibold mb-4"
            style={{ color: gold }}
          >
            Contact Support
          </h2>
          <div className="space-y-3 text-sm">
            <p className="flex items-center gap-3 text-gray-300">
              <Mail size={18} style={{ color: gold }} /> support@dishly.com
            </p>
            <p className="flex items-center gap-3 text-gray-300">
              <Phone size={18} style={{ color: gold }} /> +234 900 123 4567
            </p>
            <p className="flex items-center gap-3 text-gray-300">
              <MessageSquare size={18} style={{ color: gold }} /> Live chat available 9am – 6pm daily
            </p>
          </div>
        </section>

        {/* 📨 Contact Form */}
        <section className="bg-[#1a1a1a] p-6 rounded-xl border border-[#caa969]/20">
          <h2
            className="text-xl font-semibold mb-4"
            style={{ color: gold }}
          >
            Submit a Request
          </h2>
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full bg-[#111] border border-[#333] text-white rounded-md px-3 py-2 focus:border-[#caa969] outline-none"
            />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-[#111] border border-[#333] text-white rounded-md px-3 py-2 focus:border-[#caa969] outline-none"
            />
            <textarea
              placeholder="Describe your issue..."
              rows="4"
              className="w-full bg-[#111] border border-[#333] text-white rounded-md px-3 py-2 focus:border-[#caa969] outline-none"
            ></textarea>

            <motion.button
              whileHover={{ scale: 1.05 }}
              className="bg-[#caa969] text-black font-semibold px-5 py-2 rounded-md hover:bg-[#b8934c] transition flex items-center gap-2"
            >
              <Send size={16} /> Send Message
            </motion.button>
          </form>
        </section>
      </div>
    </div>

    
  );
}
