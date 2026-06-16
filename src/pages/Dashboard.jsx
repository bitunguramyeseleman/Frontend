// src/pages/Dashboard.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaMobileAlt,
  FaLaptop,
  FaHeadphones,
  FaGamepad,
  FaTag,
  FaPlusCircle,
  FaStar,
  FaStarHalfAlt,
  FaSearch,
  FaArrowRight,
  FaShoppingCart,
  FaHeart,
  FaChevronLeft,
  FaChevronRight,
  FaCircle,
  FaBolt,
  FaShieldAlt,
  FaTruck,
  FaUndo,
} from "react-icons/fa";

export default function Dashboard() {
  // ========== Hero Carousel ==========
  const heroSlides = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=1200",
      title: "Latest Smartphones",
      subtitle: "Up to 30% off on top brands",
      cta: "Shop Now",
      link: "/category/smartphones",
      color: "from-blue-600 to-indigo-700",
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1200",
      title: "Premium Laptops",
      subtitle: "Powerful performance for work & play",
      cta: "Explore",
      link: "/category/laptops",
      color: "from-purple-600 to-pink-700",
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1545127398-14699f92334b?w=1200",
      title: "Audio Excellence",
      subtitle: "Immerse yourself in crystal-clear sound",
      cta: "Discover",
      link: "/category/audio",
      color: "from-green-600 to-teal-700",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? heroSlides.length - 1 : prev - 1
    );
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  // ========== Featured Products ==========
  const featuredProducts = [
    { id: 1, name: "iPhone 15 Pro Max", price: "$1,199", oldPrice: "$1,399", rating: 4.8, reviews: 234, image: "📱", badge: "Hot" },
    { id: 2, name: "Samsung Galaxy S24 Ultra", price: "$1,099", oldPrice: "$1,299", rating: 4.7, reviews: 189, image: "📱", badge: "New" },
    { id: 3, name: "MacBook Pro M3", price: "$1,899", oldPrice: "$2,099", rating: 4.9, reviews: 312, image: "💻", badge: "Top" },
    { id: 4, name: "Sony WH-1000XM5", price: "$349", oldPrice: "$399", rating: 4.8, reviews: 456, image: "🎧", badge: "Sale" },
    { id: 5, name: "PlayStation 5", price: "$499", oldPrice: "$549", rating: 4.9, reviews: 567, image: "🎮", badge: "Hot" },
    { id: 6, name: "Dell XPS 16", price: "$1,699", oldPrice: "$1,899", rating: 4.6, reviews: 143, image: "💻", badge: "" },
    { id: 7, name: "AirPods Pro 2", price: "$249", oldPrice: "$279", rating: 4.7, reviews: 789, image: "🎧", badge: "Sale" },
    { id: 8, name: "RTX 4090 GPU", price: "$1,599", oldPrice: "$1,799", rating: 4.8, reviews: 98, image: "🖥️", badge: "" },
  ];

  // ========== Categories ==========
  const categories = [
    { name: "Smartphones", icon: FaMobileAlt, color: "bg-blue-100 text-blue-600", link: "/category/smartphones" },
    { name: "Laptops", icon: FaLaptop, color: "bg-purple-100 text-purple-600", link: "/category/laptops" },
    { name: "Audio", icon: FaHeadphones, color: "bg-pink-100 text-pink-600", link: "/category/audio" },
    { name: "Gaming", icon: FaGamepad, color: "bg-green-100 text-green-600", link: "/category/gaming" },
    { name: "Deals", icon: FaTag, color: "bg-red-100 text-red-600", link: "/category/deals" },
  ];

  // ========== Deals of the Day ==========
  const deals = [
    { id: 1, name: "Samsung Galaxy Buds2", price: "$89", oldPrice: "$149", discount: "40%", image: "🎧" },
    { id: 2, name: "Logitech G Pro Wireless", price: "$79", oldPrice: "$129", discount: "39%", image: "🖱️" },
    { id: 3, name: "WD 1TB SSD", price: "$109", oldPrice: "$179", discount: "39%", image: "💾" },
    { id: 4, name: "Anker Power Bank 20W", price: "$29", oldPrice: "$49", discount: "41%", image: "🔋" },
  ];

  // ========== Benefits ==========
  const benefits = [
    { icon: FaShieldAlt, title: "Secure Payments", desc: "100% encrypted transactions" },
    { icon: FaTruck, title: "Fast Delivery", desc: "Free shipping on orders $50+" },
    { icon: FaUndo, title: "Easy Returns", desc: "30-day money-back guarantee" },
    { icon: FaBolt, title: "24/7 Support", desc: "Dedicated customer service" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ========== HERO SECTION ========== */}
      <section className="relative overflow-hidden">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {heroSlides.map((slide) => (
            <div key={slide.id} className="min-w-full relative">
              <div className={`bg-gradient-to-r ${slide.color} h-[400px] md:h-[500px] flex items-center`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                  <div className="max-w-2xl text-white">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                      {slide.title}
                    </h1>
                    <p className="text-lg md:text-xl mt-3 text-white/90">
                      {slide.subtitle}
                    </p>
                    <Link
                      to={slide.link}
                      className="inline-flex items-center gap-2 mt-6 bg-white text-gray-900 px-6 py-3 rounded-xl font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
                    >
                      {slide.cta}
                      <FaArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
              {/* Optional background image overlay */}
              <div
                className="absolute inset-0 opacity-10 mix-blend-overlay"
                style={{
                  backgroundImage: `url(${slide.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full transition-all duration-200 backdrop-blur-sm"
        >
          <FaChevronLeft size={24} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full transition-all duration-200 backdrop-blur-sm"
        >
          <FaChevronRight size={24} />
        </button>

        {/* Dot Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className="transition-all duration-300"
            >
              <FaCircle
                size={10}
                className={
                  index === currentSlide
                    ? "text-white scale-110"
                    : "text-white/50 hover:text-white/80"
                }
              />
            </button>
          ))}
        </div>
      </section>

      {/* ========== SEARCH BAR ========== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
        <div className="bg-white rounded-2xl shadow-lg p-4 flex items-center gap-3">
          <FaSearch className="text-gray-400 ml-2" size={20} />
          <input
            type="text"
            placeholder="Search for smartphones, laptops, audio, gaming..."
            className="flex-1 outline-none text-gray-700 placeholder-gray-400"
          />
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-xl font-medium transition-all duration-200 transform hover:scale-105 active:scale-95">
            Search
          </button>
        </div>
      </section>

      {/* ========== CATEGORIES ========== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Browse Categories</h2>
          <Link to="/products" className="text-orange-500 hover:text-orange-600 font-medium flex items-center gap-1">
            View All
            <FaArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.name}
                to={cat.link}
                className="bg-white border border-gray-200 rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 hover:border-orange-300 group"
              >
                <div className={`${cat.color} w-14 h-14 mx-auto rounded-2xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={28} />
                </div>
                <span className="text-sm font-medium text-gray-800 group-hover:text-orange-600 transition-colors">
                  {cat.name}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ========== FEATURED PRODUCTS ========== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">🔥 Featured Products</h2>
          <Link to="/products" className="text-orange-500 hover:text-orange-600 font-medium flex items-center gap-1">
            View All
            <FaArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group"
            >
              <div className="relative p-4 pb-0">
                <div className="text-6xl text-center py-4">{product.image}</div>
                {product.badge && (
                  <span className={`absolute top-3 left-3 text-xs font-bold px-2 py-1 rounded-full ${
                    product.badge === "Hot" ? "bg-red-500 text-white" :
                    product.badge === "New" ? "bg-blue-500 text-white" :
                    product.badge === "Top" ? "bg-yellow-500 text-white" :
                    product.badge === "Sale" ? "bg-green-500 text-white" :
                    "bg-gray-500 text-white"
                  }`}>
                    {product.badge}
                  </span>
                )}
                <button className="absolute top-3 right-3 text-gray-300 hover:text-red-500 transition-colors">
                  <FaHeart size={20} />
                </button>
              </div>
              <div className="p-4">
                <h3 className="text-sm font-medium text-gray-800 line-clamp-1">{product.name}</h3>
                <div className="flex items-center gap-1 mt-1">
                  <div className="flex text-yellow-400">
                    <FaStar size={14} />
                    <FaStar size={14} />
                    <FaStar size={14} />
                    <FaStar size={14} />
                    <FaStarHalfAlt size={14} />
                  </div>
                  <span className="text-xs text-gray-500">({product.reviews})</span>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-lg font-bold text-orange-600">{product.price}</span>
                  {product.oldPrice && (
                    <span className="text-sm text-gray-400 line-through">{product.oldPrice}</span>
                  )}
                </div>
                <button className="w-full mt-3 bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-xl font-medium transition-all duration-200 flex items-center justify-center gap-2 group-hover:shadow-md">
                  <FaShoppingCart size={14} />
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========== DEALS OF THE DAY ========== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl p-6 md:p-8 text-white">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <FaBolt className="text-yellow-300" />
                Deals of the Day
              </h2>
              <p className="text-white/80 mt-1">Limited time offers – grab them before they're gone!</p>
            </div>
            <span className="bg-white/20 px-4 py-2 rounded-xl text-sm font-medium">
              ⏰ Ends in 12:34:56
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
            {deals.map((deal) => (
              <div key={deal.id} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center hover:bg-white/20 transition-all duration-300">
                <div className="text-4xl">{deal.image}</div>
                <p className="text-sm font-medium mt-2">{deal.name}</p>
                <div className="flex items-center justify-center gap-2 mt-1">
                  <span className="text-lg font-bold">{deal.price}</span>
                  <span className="text-sm line-through text-white/60">{deal.oldPrice}</span>
                </div>
                <span className="inline-block mt-2 bg-yellow-400 text-red-600 text-xs font-bold px-2 py-1 rounded-full">
                  {deal.discount} OFF
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== BENEFITS / FEATURES ========== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div key={index} className="bg-white rounded-2xl p-6 text-center border border-gray-100 hover:shadow-lg transition-all duration-300">
                <div className="bg-orange-100 w-12 h-12 mx-auto rounded-full flex items-center justify-center mb-3">
                  <Icon className="text-orange-500" size={24} />
                </div>
                <h3 className="text-sm font-semibold text-gray-800">{benefit.title}</h3>
                <p className="text-xs text-gray-500 mt-1">{benefit.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ========== SELL CTA ========== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-8 text-center text-white shadow-lg">
          <h2 className="text-2xl font-bold mb-2">Sell your electronics on Sele7Market</h2>
          <p className="text-white/80 mb-6 max-w-lg mx-auto">
            List your devices in minutes and reach thousands of buyers.
          </p>
          <Link
            to="/sell"
            className="inline-flex items-center gap-2 bg-white text-orange-600 px-8 py-3 rounded-xl font-bold hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
          >
            <FaPlusCircle size={20} />
            Start Selling Now
          </Link>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer className="bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h4 className="font-bold text-gray-800 mb-3">Sele7Market</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link to="#" className="hover:text-orange-500">About Us</Link></li>
                <li><Link to="#" className="hover:text-orange-500">Contact</Link></li>
                <li><Link to="#" className="hover:text-orange-500">Careers</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-800 mb-3">Shop</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link to="/products" className="hover:text-orange-500">All Products</Link></li>
                <li><Link to="/category/smartphones" className="hover:text-orange-500">Smartphones</Link></li>
                <li><Link to="/category/laptops" className="hover:text-orange-500">Laptops</Link></li>
                <li><Link to="/category/audio" className="hover:text-orange-500">Audio</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-800 mb-3">Support</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link to="#" className="hover:text-orange-500">Help Center</Link></li>
                <li><Link to="#" className="hover:text-orange-500">Returns</Link></li>
                <li><Link to="#" className="hover:text-orange-500">Shipping</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-800 mb-3">Account</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link to="/orders" className="hover:text-orange-500">My Orders</Link></li>
                <li><Link to="/sell" className="hover:text-orange-500">Sell</Link></li>
                <li><Link to="#" className="hover:text-orange-500">Settings</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 mt-8 pt-6 text-center text-sm text-gray-500">
            © {new Date().getFullYear()} Sele7Market. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}