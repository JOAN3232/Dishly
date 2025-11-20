import React from "react";
import { Link } from "react-router-dom";
import { CalendarDays, User, MessageCircle } from "lucide-react";

const posts = [
  {
    id: 1,
    slug: "mini-sweet-quiches",
    title: "Mini Sweet Quiches",
    category: ["Dining", "Food"],
    date: "March 25, 2025",
    author: "Chef Amelia",
    comments: 0,
    excerpt:
      "Perfectly baked mini quiches filled with creamy eggs, cheese, and a hint of herbs — ideal for breakfast or elegant brunch gatherings.",
    image:
      "https://images.unsplash.com/photo-1565958011705-44e211bda8ee?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    slug: "dishes-you-must-try",
    title: "Dishes You Must Try",
    category: ["Dining", "Dishes"],
    date: "March 25, 2025",
    author: "Chef Julian",
    comments: 0,
    excerpt:
      "From tender lamb chops to our signature truffle pasta — discover the dishes that define the Dishly fine dining experience.",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    slug: "seasonal-ingredients-that-inspire",
    title: "Seasonal Ingredients That Inspire",
    category: ["Food", "Lifestyle"],
    date: "March 25, 2025",
    author: "Chef Laura",
    comments: 2,
    excerpt:
      "Our chefs craft menus guided by the seasons, ensuring that every bite celebrates the freshest flavors nature has to offer.",
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
  },
];

export default function Blog() {
  return (
    <>
    <section className="bg-white py-20 px-6 md:px-20 font-poppins">
      <div className="text-center mb-14">
        <h3 className="italic text-gray-400 text-lg mb-2 font-serif">
          Our Latest Posts
        </h3>
        <h2 className="text-4xl font-bold font-playfair text-gray-900">
          Culinary Stories & Inspiration
        </h2>
        <div className="mt-3 flex justify-center items-center gap-3 text-gray-300">
          <div className="w-20 h-[1px] bg-gray-300" />
          <span className="text-[#caa969]">❧</span>
          <div className="w-20 h-[1px] bg-gray-300" />
        </div>
      </div>

      {/* Blog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {posts.map((post) => (
          <article
            key={post.id}
            className="bg-white border border-gray-100 shadow-sm hover:shadow-xl rounded-lg overflow-hidden transition-all duration-300 group"
          >
            {/* Clickable Image */}
            <Link to={`/blog/${post.slug}`}>
              <div className="overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </Link>

            {/* Content */}
            <div className="p-6">
              {/* Categories */}
              <div className="flex gap-2 mb-3">
                {post.category.map((cat, i) => (
                  <span
                    key={i}
                    className="text-xs font-semibold uppercase bg-black text-white px-2 py-1 rounded"
                  >
                    {cat}
                  </span>
                ))}
              </div>

              {/* Clickable Title */}
              <Link to={`/blog/${post.slug}`}>
                <h3 className="text-xl font-bold text-gray-900 font-playfair mb-3 group-hover:text-[#caa969] transition-colors duration-300 hover:underline">
                  {post.title}
                </h3>
              </Link>

              {/* Meta */}
              <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 mb-4">
                <span className="flex items-center gap-1">
                  <User size={14} /> {post.author}
                </span>
                <span className="flex items-center gap-1">
                  <CalendarDays size={14} /> {post.date}
                </span>
                <span className="flex items-center gap-1">
                  <MessageCircle size={14} /> {post.comments}{" "}
                  {post.comments === 1 ? "Comment" : "Comments"}
                </span>
              </div>

              {/* Excerpt */}
              <p className="text-gray-600 leading-relaxed text-sm mb-6">
                {post.excerpt}
              </p>

              {/* Read More Button */}
              <Link
                to={`/blog/${post.slug}`}
                className="text-[#caa969] font-semibold text-sm tracking-wide hover:underline transition-all"
              >
                Read More →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>

    </>
  );
}
