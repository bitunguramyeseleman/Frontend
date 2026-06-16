// src/components/Navbar.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaTachometerAlt,
  FaShoppingBag,
  FaBox,
  FaPlusCircle,
  FaSignOutAlt,
} from "react-icons/fa";

export default function Navbar() {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <>
      <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-3 bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-500 shadow-lg backdrop-blur-sm">
        <Link
          to="/dashboard"
          className="flex items-center gap-2 text-white text-xl font-bold tracking-wide transition-transform duration-300 hover:scale-105"
        >
          <FaTachometerAlt size={24} className="drop-shadow-md" />
          <span className="hidden sm:inline">Sele7Market</span>
        </Link>

        <div className="flex items-center gap-4 md:gap-6">
          <NavLink to="/products" icon={<FaShoppingBag size={20} />} label="Products" />
          <NavLink to="/orders" icon={<FaBox size={20} />} label="Orders" />
          <NavLink to="/sell" icon={<FaPlusCircle size={20} />} label="Sell" />

          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95"
          >
            <FaSignOutAlt size={18} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </nav>

      {/* Logout Modal - unchanged */}
      {showModal && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 transition-all duration-300"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white p-6 rounded-2xl w-80 text-center shadow-2xl transform transition-all duration-300 scale-100 opacity-100 animate-fadeInUp"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex justify-center">
              <div className="bg-red-100 p-3 rounded-full">
                <FaSignOutAlt className="text-red-500" size={28} />
              </div>
            </div>
            <h2 className="text-xl font-bold mb-2 text-gray-800">Confirm Logout</h2>
            <p className="text-gray-600 mb-6">Are you sure you want to sign out?</p>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => setShowModal(false)}
                className="bg-gray-200 hover:bg-gray-300 px-5 py-2 rounded-xl font-medium transition-all duration-200 transform hover:scale-105"
              >
                Cancel
              </button>
              <button
                onClick={logout}
                className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl font-medium transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-md"
              >
                Yes, Logout
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: scale(0.95) translateY(10px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.2s ease-out forwards;
        }
      `}</style>
    </>
  );
}

const NavLink = ({ to, icon, label }) => (
  <Link
    to={to}
    className="relative group flex items-center gap-2 text-white transition-all duration-300 transform hover:scale-105 hover:drop-shadow-lg"
    aria-label={label}
  >
    {icon}
    <span className="hidden md:inline text-sm font-medium">{label}</span>
    <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 md:hidden transition-opacity duration-200 pointer-events-none whitespace-nowrap">
      {label}
    </span>
  </Link>
);