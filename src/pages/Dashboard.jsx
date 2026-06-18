// src/pages/Dashboard.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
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
  FaSpinner,
} from "react-icons/fa";

export default function Dashboard() {
  // ========== State ==========
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [imageCache, setImageCache] = useState({});

  // ========== Hero Carousel ==========
  const heroSlides = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=1200",
      title: "Latest Smartphones",
      subtitle: "Up to 30% off on top brands",
      cta: "Shop Now",
      link: "/products", // Changed from /category/smartphones to /products
      color: "from-blue-600 to-indigo-700",
      category: "smartphones", // Added category filter
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1200",
      title: "Premium Laptops",
      subtitle: "Powerful performance for work & play",
      cta: "Explore",
      link: "/products", // Changed from /category/laptops to /products
      color: "from-purple-600 to-pink-700",
      category: "laptops",
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1545127398-14699f92334b?w=1200",
      title: "Audio Excellence",
      subtitle: "Immerse yourself in crystal-clear sound",
      cta: "Discover",
      link: "/products", // Changed from /category/audio to /products
      color: "from-green-600 to-teal-700",
      category: "audio",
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

  // ========== Fetch Products ==========
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");
      const token = localStorage.getItem("token");
      
      if (!token) {
        setError("Please login to view products");
        setLoading(false);
        return;
      }

      const response = await axios.get("http://localhost:4000/api/sell", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setProducts(response.data);
      
      // Pre-fetch images for products that have photos
      response.data.forEach(product => {
        if (product.has_photo) {
          fetchProductImage(product.id);
        }
      });
    } catch (err) {
      console.error("Error fetching products:", err);
      setError("Failed to load products. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  // ========== Fetch Product Image ==========
  const fetchProductImage = async (productId) => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`http://localhost:4000/api/sell/${productId}/photo`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setImageCache(prev => ({
        ...prev,
        [productId]: response.data.photo
      }));
    } catch (err) {
      console.error(`Error fetching image for product ${productId}:`, err);
    }
  };

  // ========== Search Products ==========
  const handleSearch = async (e) => {
    if (e && e.preventDefault) {
      e.preventDefault();
    }
    
    // If no search term and no category, fetch all products
    if (!searchTerm.trim() && !selectedCategory) {
      fetchProducts();
      return;
    }

    try {
      setLoading(true);
      setError("");
      const token = localStorage.getItem("token");
      
      if (!token) {
        setError("Please login to search products");
        setLoading(false);
        return;
      }

      // Build URL with query parameters
      let url = "http://localhost:4000/api/sell/search?";
      const params = [];
      
      if (searchTerm.trim()) {
        params.push(`query=${encodeURIComponent(searchTerm.trim())}`);
      }
      if (selectedCategory) {
        params.push(`category=${encodeURIComponent(selectedCategory)}`);
      }
      
      url += params.join("&");
      
      console.log("Search URL:", url);

      const response = await axios.get(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("Search results:", response.data);

      setProducts(response.data);
      
      // Pre-fetch images for search results
      response.data.forEach(product => {
        if (product.has_photo) {
          fetchProductImage(product.id);
        }
      });
    } catch (err) {
      console.error("Search error details:", err);
      console.error("Error response:", err.response);
      
      if (err.response?.status === 404) {
        setError("Search endpoint not found. Please check the API URL.");
      } else if (err.response?.status === 401) {
        setError("Please login to search products.");
      } else if (err.response?.status === 500) {
        setError("Server error. Please try again later.");
      } else {
        setError(err.response?.data?.message || "Failed to search products. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  // ========== Handle Category Click ==========
  const handleCategoryClick = (categoryValue) => {
    setSelectedCategory(categoryValue);
    setSearchTerm("");
    // Search after state update
    setTimeout(() => {
      handleSearch(null);
    }, 100);
  };

  // ========== Categories ==========
  const categories = [
    { name: "Smartphones", icon: FaMobileAlt, color: "bg-blue-100 text-blue-600", value: "smartphones" },
    { name: "Laptops", icon: FaLaptop, color: "bg-purple-100 text-purple-600", value: "laptops" },
    { name: "Audio", icon: FaHeadphones, color: "bg-pink-100 text-pink-600", value: "audio" },
    { name: "Gaming", icon: FaGamepad, color: "bg-green-100 text-green-600", value: "gaming" },
    { name: "Accessories", icon: FaTag, color: "bg-red-100 text-red-600", value: "accessories" },
    { name: "Other", icon: FaTag, color: "bg-gray-100 text-gray-600", value: "other" },
  ];

  // ========== Benefits ==========
  const benefits = [
    { icon: FaShieldAlt, title: "Secure Payments", desc: "100% encrypted transactions" },
    { icon: FaTruck, title: "Fast Delivery", desc: "Free shipping on orders $50+" },
    { icon: FaUndo, title: "Easy Returns", desc: "30-day money-back guarantee" },
    { icon: FaBolt, title: "24/7 Support", desc: "Dedicated customer service" },
  ];

  // ========== Render Stars ==========
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={i} size={14} className="text-yellow-400" />);
    }
    if (hasHalfStar) {
      stars.push(<FaStarHalfAlt key="half" size={14} className="text-yellow-400" />);
    }
    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<FaStar key={`empty-${i}`} size={14} className="text-gray-300" />);
    }
    return stars;
  };

  // ========== Get Product Icon ==========
  const getProductIcon = (category) => {
    const icons = {
      smartphones: "📱",
      laptops: "💻",
      audio: "🎧",
      gaming: "🎮",
      accessories: "🔌",
      other: "📦",
    };
    return icons[category?.toLowerCase()] || "📱";
  };

  // ========== Get Product Badge ==========
  const getProductBadge = (price) => {
    if (price < 100) return { text: "Budget", color: "bg-green-500" };
    if (price < 500) return { text: "Mid-Range", color: "bg-blue-500" };
    if (price < 1000) return { text: "Premium", color: "bg-purple-500" };
    return { text: "Luxury", color: "bg-yellow-500" };
  };

  // ========== Get Random Rating ==========
  const getRandomRating = () => {
    return (3.5 + Math.random() * 1.5).toFixed(1);
  };

  // ========== Handle Hero Slide Click ==========
  const handleHeroClick = (category) => {
    if (category) {
      setSelectedCategory(category);
      setSearchTerm("");
      setTimeout(() => {
        handleSearch(null);
      }, 100);
    }
  };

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
                    <button
                      onClick={() => handleHeroClick(slide.category)}
                      className="inline-flex items-center gap-2 mt-6 bg-white text-gray-900 px-6 py-3 rounded-xl font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
                    >
                      {slide.cta}
                      <FaArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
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
        <form onSubmit={handleSearch} className="bg-white rounded-2xl shadow-lg p-4 flex items-center gap-3 flex-wrap">
          <FaSearch className="text-gray-400 ml-2" size={20} />
          <input
            type="text"
            placeholder="Search for smartphones, laptops, audio, gaming..."
            className="flex-1 outline-none text-gray-700 placeholder-gray-400 min-w-[200px]"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select
            className="border border-gray-200 rounded-xl px-3 py-2 outline-none focus:border-orange-500 text-gray-700"
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
              setTimeout(() => {
                handleSearch(null);
              }, 100);
            }}
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.name}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-xl font-medium transition-all duration-200 transform hover:scale-105 active:scale-95"
          >
            Search
          </button>
          {(searchTerm || selectedCategory) && (
            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("");
                fetchProducts();
              }}
              className="text-gray-400 hover:text-gray-600"
            >
              Clear
            </button>
          )}
        </form>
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
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.name}
                onClick={() => handleCategoryClick(cat.value)}
                className={`bg-white border-2 rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 hover:border-orange-300 group ${
                  selectedCategory === cat.value ? 'border-orange-500 shadow-md' : 'border-gray-200'
                }`}
              >
                <div className={`${cat.color} w-14 h-14 mx-auto rounded-2xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={28} />
                </div>
                <span className="text-sm font-medium text-gray-800 group-hover:text-orange-600 transition-colors">
                  {cat.name}
                </span>
                {selectedCategory === cat.value && (
                  <span className="block text-xs text-orange-500 mt-1">✓ Selected</span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* ========== PRODUCTS SECTION ========== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            {loading ? "Loading..." : `${products.length} Products Available`}
          </h2>
          <button
            onClick={fetchProducts}
            className="text-orange-500 hover:text-orange-600 font-medium flex items-center gap-1"
          >
            Refresh
            <FaArrowRight size={14} />
          </button>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-12">
            <FaSpinner className="animate-spin text-orange-500 text-4xl" />
            <span className="ml-3 text-gray-600">Loading products...</span>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl text-center">
            <p>{error}</p>
            <button
              onClick={fetchProducts}
              className="mt-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
            >
              Retry
            </button>
          </div>
        )}

        {/* Products Grid */}
        {!loading && !error && (
          <>
            {products.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
                <div className="text-6xl mb-4">🛒</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">No Products Found</h3>
                <p className="text-gray-500 mb-6">Be the first to list a product on Sele7Market!</p>
                <Link
                  to="/sell"
                  className="inline-flex items-center gap-2 bg-orange-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-orange-600 transition"
                >
                  <FaPlusCircle />
                  Start Selling
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {products.map((product) => {
                  const rating = getRandomRating();
                  const badge = getProductBadge(parseFloat(product.price));
                  const productImage = imageCache[product.id];
                  
                  return (
                    <div
                      key={product.id}
                      className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group"
                    >
                      <div className="relative p-4 pb-0">
                        {/* Product Image */}
                        <div className="w-full h-48 bg-gray-100 rounded-xl flex items-center justify-center overflow-hidden">
                          {productImage ? (
                            <img
                              src={productImage}
                              alt={product.product_name}
                              className="w-full h-full object-cover rounded-xl"
                              loading="lazy"
                              onError={(e) => {
                                e.target.style.display = 'none';
                                const parent = e.target.parentElement;
                                parent.innerHTML = `
                                  <div class="text-6xl">${getProductIcon(product.category)}</div>
                                `;
                              }}
                            />
                          ) : (
                            <div className="text-6xl">
                              {getProductIcon(product.category)}
                            </div>
                          )}
                        </div>
                        
                        {badge && (
                          <span className={`absolute top-3 left-3 text-xs font-bold px-2 py-1 rounded-full text-white ${badge.color}`}>
                            {badge.text}
                          </span>
                        )}
                        <button className="absolute top-3 right-3 bg-white/80 backdrop-blur-sm p-2 rounded-full text-gray-300 hover:text-red-500 transition-colors shadow-md">
                          <FaHeart size={16} />
                        </button>
                      </div>
                      <div className="p-4">
                        <h3 className="text-sm font-medium text-gray-800 line-clamp-1" title={product.product_name}>
                          {product.product_name}
                        </h3>
                        <p className="text-xs text-gray-500 mt-1 capitalize">{product.category}</p>
                        <div className="flex items-center gap-1 mt-1">
                          <div className="flex text-yellow-400">
                            {renderStars(parseFloat(rating))}
                          </div>
                          <span className="text-xs text-gray-500">({Math.floor(Math.random() * 200) + 20})</span>
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-lg font-bold text-orange-600">
                            ${parseFloat(product.price).toFixed(2)}
                          </span>
                        </div>
                        <Link
                          to={`/product/${product.id}`}
                          className="w-full mt-3 bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-xl font-medium transition-all duration-200 flex items-center justify-center gap-2 group-hover:shadow-md"
                        >
                          <FaShoppingCart size={14} />
                          View Details
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}
      </section>

      {/* ========== SELL CTA ========== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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

      {/* ========== BENEFITS / FEATURES ========== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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
                <li><button 
                      onClick={() => handleCategoryClick("smartphones")}
                      className="hover:text-orange-500 transition-colors"
                    >
                      Smartphones
                    </button></li>
                <li><button 
                      onClick={() => handleCategoryClick("laptops")}
                      className="hover:text-orange-500 transition-colors"
                    >
                      Laptops
                    </button></li>
                <li><button 
                      onClick={() => handleCategoryClick("audio")}
                      className="hover:text-orange-500 transition-colors"
                    >
                      Audio
                    </button></li>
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