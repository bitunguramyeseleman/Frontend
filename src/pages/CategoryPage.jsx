// src/components/CategoryPage.jsx
import React from "react";
import { useParams } from "react-router-dom";

export default function CategoryPage() {
  const { categoryName } = useParams();
  
  // Capitalize the category name for display
  const displayName = categoryName.charAt(0).toUpperCase() + categoryName.slice(1);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900">{displayName}</h1>
      <p className="text-gray-600 mt-2">Browse all {displayName} products.</p>
      {/* Product grid filtered by category goes here */}
    </div>
  );
}