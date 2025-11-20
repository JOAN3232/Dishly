import React, { useState, useEffect } from "react";

import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import BookTable from "./pages/BookTable";
import Loader from "./components/Loader";
import About from "./pages/About";
import Menu from "./pages/Menu";
import Contact from "./pages/Contact";
import Shop from "./pages/Shop";
import Cart from "./pages/Cart";
import Signup from "./pages/SignUp";
import Login from "./pages/Login";
import Checkout from "./pages/Checkout";
import CheckoutReview from "./pages/CheckoutReview";
import Settings from "./pages/Settings"
import HelpCenter from "./pages/HelpCenter";
import Blog from "./pages/Blog";
import BlogDetail from "./pages/BlogDetails";
import EditProfile from "./pages/EditProfile";



// 🧩 Wrap inner app to access useLocation safely
function AppContent() {
  const location = useLocation();
  const hideNavbar =
    location.pathname === "/login" || location.pathname === "/signup";


  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Wait for all assets (images, fonts, etc.) to fully load
    const handleLoad = () => {
      setTimeout(() => setLoading(false), 600); // add small delay for smooth fade-out
    };

    if (document.readyState === "complete") {
      handleLoad();
    } else {
      window.addEventListener("load", handleLoad);
      return () => window.removeEventListener("load", handleLoad);
    }
  }, []);



  return (
    <div className="bg-black min-h-screen text-white">
      {!hideNavbar && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/book-table" element={<BookTable />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/checkout" element={<Checkout />} /> {/* ✅ checkout added */}
        <Route path="/checkout-review" element={<CheckoutReview />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/help-center" element={<HelpCenter />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogDetail />} />
        <Route path="/edit-profile" element={<EditProfile />} />

      </Routes>
    </div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  return (
    <Router>
      <AppContent />
    </Router>
  );
}
