// src/components/Products.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { 
  FaSpinner, 
  FaSearch, 
  FaShoppingCart, 
  FaHeart, 
  FaStar, 
  FaStarHalfAlt,
  FaTimes,
  FaArrowLeft,
  FaArrowRight
} from "react-icons/fa";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [imageCache, setImageCache] = useState({});

  const categories = ["smartphones", "laptops", "audio", "gaming", "accessories", "other"];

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
      setError("Failed to load products. Please try again.");
    } finally {
      setLoading(false);
    }
  };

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

  const handleSearch = async (e) => {
    e.preventDefault();
    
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

      let url = "http://localhost:4000/api/sell/search?";
      const params = [];
      
      if (searchTerm.trim()) {
        params.push(`query=${encodeURIComponent(searchTerm.trim())}`);
      }
      if (selectedCategory) {
        params.push(`category=${encodeURIComponent(selectedCategory)}`);
      }
      
      url += params.join("&");

      const response = await axios.get(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setProducts(response.data);
      
      response.data.forEach(product => {
        if (product.has_photo) {
          fetchProductImage(product.id);
        }
      });
    } catch (err) {
      console.error("Search error:", err);
      setError("Failed to search products");
    } finally {
      setLoading(false);
    }
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("");
    fetchProducts();
  };

  const getProductIcon = (category) => {
    const icons = { 
      smartphones: "📱", 
      laptops: "💻", 
      audio: "🎧", 
      gaming: "🎮", 
      accessories: "🔌", 
      other: "📦" 
    };
    return icons[category?.toLowerCase()] || "📱";
  };

  const renderStars = (rating) => {
    const stars = [];
    const numRating = parseFloat(rating) || 0;
    for (let i = 0; i < 5; i++) {
      if (i < Math.floor(numRating)) {
        stars.push(<FaStar key={i} className="text-yellow-400" size={14} />);
      } else if (i < Math.ceil(numRating) && numRating % 1 >= 0.5) {
        stars.push(<FaStarHalfAlt key={i} className="text-yellow-400" size={14} />);
      } else {
        stars.push(<FaStar key={i} className="text-gray-300" size={14} />);
      }
    }
    return stars;
  };

  const getRandomRating = () => {
    return (3.5 + Math.random() * 1.5).toFixed(1);
  };

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[60vh]">
        <FaSpinner className="animate-spin text-4xl text-orange-500" />
        <p className="mt-4 text-gray-600">Loading products...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            All Products
          </h1>
          <p className="text-gray-600 mt-1">
            {products.length} products available
          </p>
        </div>
        <Link
          to="/sell"
          className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-xl font-medium transition-all duration-200 inline-flex items-center gap-2"
        >
          <FaShoppingCart size={16} />
          Sell Your Device
        </Link>
      </div>

      {/* Search and Filters */}
      <form onSubmit={handleSearch} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search products by name or description..."
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <select
            className="px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition bg-white"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
            ))}
          </select>

          <button
            type="submit"
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-xl font-medium transition-all duration-200"
          >
            Search
          </button>

          {(searchTerm || selectedCategory) && (
            <button
              type="button"
              onClick={clearFilters}
              className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2.5 rounded-xl font-medium transition-all duration-200 flex items-center gap-1"
            >
              <FaTimes size={14} />
              Clear
            </button>
          )}
        </div>
      </form>

      {/* Error State */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl text-center mb-6">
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
      {products.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl border border-gray-200">
          <div className="text-6xl mb-4">🛒</div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">No Products Found</h3>
          <p className="text-gray-500">
            {searchTerm || selectedCategory 
              ? "Try adjusting your search or filters" 
              : "No products have been listed yet"}
          </p>
          {(searchTerm || selectedCategory) && (
            <button
              onClick={clearFilters}
              className="mt-4 bg-orange-500 text-white px-6 py-2 rounded-xl hover:bg-orange-600 transition"
            >
              Clear Filters
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((product) => {
            const rating = getRandomRating();
            const productImage = imageCache[product.id];
            
            return (
              <div
                key={product.id}
                className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group"
              >
                {/* Image */}
                <div className="relative h-48 bg-gray-100">
                  {productImage ? (
                    <img
                      src={productImage}
                      alt={product.product_name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.parentElement.innerHTML = `
                          <div class="flex items-center justify-center h-full text-6xl">
                            ${getProductIcon(product.category)}
                          </div>
                        `;
                      }}
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full text-6xl bg-gradient-to-br from-gray-50 to-gray-100">
                      {getProductIcon(product.category)}
                    </div>
                  )}
                  
                  {/* Wishlist Button */}
                  <button className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-full text-gray-400 hover:text-red-500 transition-colors shadow-md">
                    <FaHeart size={16} />
                  </button>
                </div>

                {/* Details */}
                <div className="p-4">
                  <h3 className="text-sm font-semibold text-gray-800 line-clamp-2">
                    {product.product_name}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1 capitalize">{product.category}</p>
                  
                  <div className="flex items-center gap-1 mt-2">
                    <div className="flex">{renderStars(parseFloat(rating))}</div>
                    <span className="text-xs text-gray-500">({Math.floor(Math.random() * 200) + 20})</span>
                  </div>

                  <div className="mt-3">
                    <span className="text-lg font-bold text-orange-600">
                      ${parseFloat(product.price).toFixed(2)}
                    </span>
                  </div>

                  <Link
                    to={`/product/${product.id}`}
                    className="w-full mt-3 bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2 group-hover:shadow-md"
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
    </div>
  );
}