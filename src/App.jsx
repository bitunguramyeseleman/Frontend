// src/App.js
import "./App.css";
import React from "react";
import { Routes, Route } from "react-router-dom";

// Public Components (from components folder)
import Login from "./components/Login";
import Register from "./components/RegisterUser";
import ForgotPassword from "./components/ForgotPassword";
import ResetPassword from "./components/ResetPassword";
import GoogleSuccess from "./components/GoogleSuccess";

// Protected Route Wrapper
import ProtectedRoute from "./components/ProtectedRoute";

// Pages (moved to pages folder)
import Layout from "./pages/Layout";
import Dashboard from "./pages/Dashboard";      // I assume Dashboard is also in pages? If not, adjust.
import Products from "./pages/Products";
import Orders from "./pages/Orders";
import Sell from "./pages/Sell";                // Is Sell in pages too? You didn't mention, but we'll assume.
import CategoryPage from "./pages/CategoryPage";
import ProductDetail from "./pages/ProductDetail";

function App() {
  return (
    <Routes>
      {/* PUBLIC ROUTES (No Navbar) */}
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password/:token" element={<ResetPassword />} />
      <Route path="/google-success" element={<GoogleSuccess />} />

      {/* PROTECTED ROUTES (With persistent Navbar via Layout) */}
      <Route element={<Layout />}>
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route path="/product/:id" element={
             <ProtectedRoute>
                 <ProductDetail/>
             </ProtectedRoute>
            }
            />
        <Route
          path="/products"
          element={
            <ProtectedRoute>
              <Products />
            </ProtectedRoute>
          }
        />
        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <Orders />
            </ProtectedRoute>
          }
        />
        <Route
          path="/sell"
          element={
            <ProtectedRoute>
              <Sell />
            </ProtectedRoute>
          }
        />
        <Route
          path="/category/:categoryName"
          element={
            <ProtectedRoute>
              <CategoryPage />
            </ProtectedRoute>
          }
        />
      </Route>
    </Routes>
  );
}

export default App;