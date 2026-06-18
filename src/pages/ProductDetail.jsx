// src/pages/ProductDetail.jsx
import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { 
  FaSpinner, 
  FaArrowLeft, 
  FaShoppingCart, 
  FaHeart, 
  FaStar, 
  FaStarHalfAlt,
  FaTag,
  FaInfoCircle,
  FaExclamationTriangle
} from "react-icons/fa";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (id) {
      console.log("📌 Product ID from URL:", id);
      fetchProduct();
    } else {
      setError("No product ID provided");
      setLoading(false);
    }
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      setError("");
      
      const token = localStorage.getItem("token");
      
      if (!token) {
        setError("Please login to view product details");
        setLoading(false);
        return;
      }

      console.log(`🔍 Fetching product with ID: ${id}`);
      console.log(`🔑 Token: ${token.substring(0, 20)}...`);
      
      const url = `http://localhost:4000/api/sell/${id}`;
      console.log(`📡 API URL: ${url}`);
      
      const response = await axios.get(url, {
        headers: { 
          Authorization: `Bearer ${token}` 
        },
      });

      console.log("✅ Product data received:", response.data);
      
      if (!response.data) {
        setError("Product not found");
      } else {
        setProduct(response.data);
      }
    } catch (err) {
      console.error("❌ Error fetching product:", err);
      console.error("❌ Error response:", err.response);
      console.error("❌ Error message:", err.message);
      
      if (err.response?.status === 404) {
        setError("Product not found. It may have been removed.");
      } else if (err.response?.status === 401) {
        setError("Please login to view this product");
      } else if (err.response?.status === 400) {
        setError("Invalid product ID");
      } else if (err.response?.status === 500) {
        setError("Server error. Please try again later.");
      } else if (err.code === 'ECONNREFUSED') {
        setError("Cannot connect to server. Please make sure the backend is running.");
      } else {
        setError(err.response?.data?.message || "Failed to load product details. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    const numRating = parseFloat(rating) || 0;
    for (let i = 0; i < 5; i++) {
      if (i < Math.floor(numRating)) {
        stars.push(<FaStar key={i} className="text-yellow-400" size={18} />);
      } else if (i < Math.ceil(numRating) && numRating % 1 >= 0.5) {
        stars.push(<FaStarHalfAlt key={i} className="text-yellow-400" size={18} />);
      } else {
        stars.push(<FaStar key={i} className="text-gray-300" size={18} />);
      }
    }
    return stars;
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

  // Loading State
  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[60vh]">
        <FaSpinner className="animate-spin text-4xl text-orange-500" />
        <p className="mt-4 text-gray-600">Loading product details...</p>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Link 
          to="/products" 
          className="inline-flex items-center gap-2 text-gray-600 hover:text-orange-500 transition-colors mb-6"
        >
          <FaArrowLeft /> Back to Products
        </Link>
        <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center">
          <FaExclamationTriangle className="text-red-500 text-5xl mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-red-700 mb-2">Oops! Something went wrong</h2>
          <p className="text-red-600">{error}</p>
          <button
            onClick={fetchProduct}
            className="mt-4 bg-red-600 text-white px-6 py-2 rounded-xl hover:bg-red-700 transition"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Product Not Found
  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Link 
          to="/products" 
          className="inline-flex items-center gap-2 text-gray-600 hover:text-orange-500 transition-colors mb-6"
        >
          <FaArrowLeft /> Back to Products
        </Link>
        <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-8 text-center">
          <h2 className="text-xl font-semibold text-yellow-700 mb-2">Product Not Found</h2>
          <p className="text-yellow-600">The product you're looking for doesn't exist or has been removed.</p>
        </div>
      </div>
    );
  }

  // Generate random rating for display
  const rating = (3.5 + Math.random() * 1.5).toFixed(1);
  const reviews = Math.floor(Math.random() * 200) + 20;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Link 
        to="/dashboard" 
        className="inline-flex items-center gap-2 text-gray-600 hover:text-orange-500 transition-colors mb-6"
      >
        <FaArrowLeft /> Back to Products
      </Link>
      
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="grid md:grid-cols-2 gap-8 p-6 md:p-8">
          {/* Image Section */}
          <div className="bg-gray-50 rounded-xl h-80 md:h-96 flex items-center justify-center border border-gray-100">
            {product.photo ? (
              <img 
                src={product.photo} 
                alt={product.product_name} 
                className="w-full h-full object-contain p-4"
                onError={(e) => {
                  console.error("Image failed to load");
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML = `
                    <span class="text-8xl">${getProductIcon(product.category)}</span>
                  `;
                }}
              />
            ) : (
              <span className="text-8xl">{getProductIcon(product.category)}</span>
            )}
          </div>
          
          {/* Details Section */}
          <div className="flex flex-col">
            <div className="flex items-start justify-between">
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                {product.product_name}
              </h1>
            </div>
            
            <span className="inline-flex items-center gap-1 bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm mt-2 capitalize w-fit">
              <FaTag size={12} />
              {product.category}
            </span>
            
            <div className="flex items-center gap-2 mt-3">
              <div className="flex">{renderStars(parseFloat(rating))}</div>
              <span className="text-sm text-gray-500">({reviews} reviews)</span>
            </div>
            
            <div className="mt-4">
              <span className="text-3xl font-bold text-orange-600">
                ${parseFloat(product.price).toFixed(2)}
              </span>
            </div>
            
            {product.description && (
              <div className="mt-4">
                <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-1">
                  <FaInfoCircle size={14} /> Description
                </h3>
                <p className="text-gray-600 mt-1 leading-relaxed">
                  {product.description}
                </p>
              </div>
            )}
            
            <div className="flex gap-4 mt-6 pt-6 border-t border-gray-100">
              <button className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-200 transform hover:scale-[1.02] active:scale-95">
                <FaShoppingCart /> Add to Cart
              </button>
              <button className="bg-gray-100 hover:bg-gray-200 p-3 rounded-xl transition-all duration-200">
                <FaHeart className="text-gray-600 hover:text-red-500 transition-colors" size={20} />
              </button>
            </div>

            {/* Product Stats */}
            <div className="grid grid-cols-3 gap-2 mt-6 pt-6 border-t border-gray-100">
              <div className="text-center">
                <p className="text-xs text-gray-500">Condition</p>
                <p className="text-sm font-semibold text-gray-700">New</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-gray-500">Stock</p>
                <p className="text-sm font-semibold text-green-600">In Stock</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-gray-500">Warranty</p>
                <p className="text-sm font-semibold text-gray-700">12 Months</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}