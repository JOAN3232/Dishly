import React from "react";
import { useParams, Link } from "react-router-dom";
import { CalendarDays, User, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

// Mock post data — later you can fetch from API
const blogPosts = [
  {
    slug: "mini-sweet-quiches",
    title: "Mini Sweet Quiches",
    author: "Chef Amelia",
    date: "March 25, 2025",
    image:
      "https://images.unsplash.com/photo-1565958011705-44e211bda8ee?auto=format&fit=crop&w=1600&q=80",
    content: `
      Indulge in our Mini Sweet Quiches — the perfect blend of creamy eggs, fresh herbs, and a buttery crust. 
      Each quiche is crafted to deliver a melt-in-your-mouth experience, pairing beautifully with a morning coffee or evening tea.
      
      These bite-sized delights are baked with love in our Dishly kitchen using only farm-fresh eggs and locally sourced dairy.
      Whether you’re hosting brunch or looking for a comforting snack, these quiches redefine indulgence in simplicity.
      
      Enjoy them warm for the best texture, or savor chilled for a more mellow flavor. 
      Bon appétit!
    `,
  },
  {
    slug: "dishes-you-must-try",
    title: "Dishes You Must Try",
    author: "Chef Julian",
    date: "March 25, 2025",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80",
    content: `
      Discover the signature dishes that define Dishly’s fine dining excellence.
      From our slow-braised lamb with rosemary glaze to the creamy truffle pasta that melts with every bite — each plate tells a story of flavor and finesse.
      
      Our chefs balance art and taste in every recipe, using pristine ingredients to ensure a harmony of texture and aroma.
      These dishes are not just meals — they’re memories waiting to be created.
    `,
  },
  {
    slug: "seasonal-ingredients-that-inspire",
    title: "Seasonal Ingredients That Inspire",
    author: "Chef Laura",
    date: "March 25, 2025",
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1600&q=80",
    content: `
      Each season brings with it a unique palette of flavors, and at Dishly, we celebrate them all.
      From spring’s fresh asparagus to autumn’s hearty pumpkins, our chefs let nature inspire the menu.
      
      Eating seasonally means more nutrients, better flavor, and a sustainable future for all.
      Taste the rhythm of the seasons, one dish at a time.
    `,
  },
];

export default function BlogDetail() {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="text-center py-32 text-gray-600">
        <h2 className="text-2xl font-playfair">Blog post not found.</h2>
        <Link
          to="/blog"
          className="text-[#caa969] hover:underline mt-4 inline-block"
        >
          ← Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <section className="bg-white font-poppins text-gray-800">
      {/* ===== HERO IMAGE ===== */}
      <div className="relative w-full h-[350px] md:h-[450px] overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover brightness-75"
        />
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center px-4">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold mb-4">
            {post.title}
          </h1>
          <div className="flex items-center gap-4 text-sm text-gray-300">
            <span className="flex items-center gap-1">
              <User size={16} /> {post.author}
            </span>
            <span className="flex items-center gap-1">
              <CalendarDays size={16} /> {post.date}
            </span>
          </div>
        </div>
      </div>

      {/* ===== BLOG CONTENT ===== */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto py-16 px-6 md:px-10 leading-relaxed text-gray-700"
      >
        <Link
          to="/blog"
          className="text-[#caa969] flex items-center gap-2 mb-10 hover:underline"
        >
          <ArrowLeft size={18} /> Back to Blog
        </Link>

        {post.content.split("\n").map((para, i) => (
          <p key={i} className="mb-6 text-[15px] md:text-base">
            {para.trim()}
          </p>
        ))}

        <div className="border-t border-gray-200 mt-12 pt-6">
          <p className="italic text-gray-500 text-sm">
            Written by <span className="text-[#caa969]">{post.author}</span> on{" "}
            {post.date}
          </p>
        </div>
      </motion.div>

      {/* ===== RELATED POSTS ===== */}
      <div className="bg-[#faf9f7] py-20 px-6 md:px-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-playfair font-bold text-gray-900">
            Related Posts
          </h2>
          <div className="mt-2 flex justify-center items-center gap-2 text-gray-300">
            <div className="w-16 h-[1px] bg-gray-300" />
            <span className="text-[#caa969]">❧</span>
            <div className="w-16 h-[1px] bg-gray-300" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {blogPosts
            .filter((p) => p.slug !== slug)
            .slice(0, 3)
            .map((related) => (
              <Link
                to={`/blog/${related.slug}`}
                key={related.slug}
                className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <div className="overflow-hidden">
                  <img
                    src={related.image}
                    alt={related.title}
                    className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-playfair font-bold text-lg text-gray-900 group-hover:text-[#caa969] transition">
                    {related.title}
                  </h3>
                  <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                    {related.content.substring(0, 120)}...
                  </p>
                </div>
              </Link>
            ))}
        </div>
      </div>
    </section>
  );
}
