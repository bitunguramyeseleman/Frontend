import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Key, ArrowLeft, KeyRound } from "lucide-react";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ message: "", type: "" });

  // Auto-dismiss toast after 3 seconds
  useEffect(() => {
    if (toast.message) {
      const timer = setTimeout(() => setToast({ message: "", type: "" }), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const showToast = (message, type) => {
    setToast({ message, type });
  };

  const handleSendCode = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post("http://localhost:4000/forgot-password", { email });
      showToast(response.data.message, "success");
      setStep(2);
    } catch (err) {
      showToast(err.response?.data?.message || "Something went wrong", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      showToast("Passwords do not match", "error");
      return;
    }
    if (newPassword.length < 6) {
      showToast("Password must be at least 6 characters", "error");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post("http://localhost:4000/reset-password", {
        email,
        code,
        newPassword,
      });
      showToast(response.data.message, "success");
      setTimeout(() => navigate("/"), 2000);
    } catch (err) {
      showToast(err.response?.data?.message || "Failed to reset password", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-yellow-400 via-orange-500 to-amber-600 px-4">
      {/* TOAST NOTIFICATION */}
      {toast.message && (
        <div className={`fixed top-5 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-xl shadow-lg text-white transition-all duration-300 ${
          toast.type === "success" ? "bg-green-500" : "bg-red-500"
        }`}>
          {toast.message}
        </div>
      )}

      <div className="bg-white/20 backdrop-blur-xl border border-white/30 p-8 rounded-3xl w-full max-w-md shadow-2xl">
        {/* Centered Lucide Icon */}
        <div className="flex justify-center mb-4">
          <div className="bg-white/30 backdrop-blur-sm p-3 rounded-full shadow-md">
            <KeyRound className="w-10 h-10 text-white drop-shadow-sm" />
          </div>
        </div>

        <h2 className="text-3xl font-bold text-white text-center mb-6">
          {step === 1 ? "Reset Password" : "Enter Reset Code"}
        </h2>

        {step === 1 ? (
          <form onSubmit={handleSendCode}>
            <div className="relative mb-4">
              <Mail className="absolute left-3 top-3 text-gray-600" size={20} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full pl-10 p-3 rounded-xl bg-white/90 focus:ring-2 focus:ring-yellow-300 outline-none transition"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-yellow-400 hover:bg-yellow-500 p-3 rounded-xl font-bold text-white transition disabled:opacity-70"
            >
              {loading ? "Sending code..." : "Send Reset Code"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleResetPassword}>
            <div className="relative mb-4">
              <Key className="absolute left-3 top-3 text-gray-600" size={20} />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Enter 6-digit code"
                maxLength="6"
                className="w-full pl-10 p-3 rounded-xl bg-white/90 focus:ring-2 focus:ring-yellow-300 outline-none transition"
                required
              />
            </div>
            <div className="relative mb-4">
              <Lock className="absolute left-3 top-3 text-gray-600" size={20} />
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="New password (min 6 characters)"
                className="w-full pl-10 p-3 rounded-xl bg-white/90 focus:ring-2 focus:ring-yellow-300 outline-none transition"
                required
              />
            </div>
            <div className="relative mb-4">
              <Lock className="absolute left-3 top-3 text-gray-600" size={20} />
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                className="w-full pl-10 p-3 rounded-xl bg-white/90 focus:ring-2 focus:ring-yellow-300 outline-none transition"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-yellow-400 hover:bg-yellow-500 p-3 rounded-xl font-bold text-white transition disabled:opacity-70"
            >
              {loading ? "Resetting..." : "Reset Password"}
            </button>
          </form>
        )}

        <Link
          to="/"
          className="flex items-center justify-center gap-2 mt-4 text-white hover:text-yellow-200 transition"
        >
          <ArrowLeft size={18} /> Back to Login
        </Link>
      </div>
    </div>
  );
}