
import React from "react";
import { Routes, Route } from "react-router-dom";
import './App.css'
import Login from "./components/Login";
import Register from "./components/RegisterUser";
import Dashboard from "./components/Dashboard"
import ForgotPassword from "./components/ForgotPassword";
import ResetPassword from "./components/ResetPassword";

function App() {
  return (
    <div>
   <Routes>
    <Route path="/" element={<Login/>}/>
    <Route path="/register" element={<Register/>}/>
    <Route path="/dashboard" element={<Dashboard/>}/>
    <Route path="/forgot-password" element={<ForgotPassword/>}/>
    <Route path="/reset-password/:token" element={<ResetPassword/>}/>
   </Routes>

      </div>
  );
}

export default App;