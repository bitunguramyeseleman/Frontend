import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, AtSign, Lock, UserRoundPlus, Eye, EyeOff, Check, X } from "lucide-react";

export default function Register() {
  const navigate = useNavigate();

  const [users, setUsers] = useState({
    FullName: "",
    Email: "",
    Username: "",
    Password: "",
  });

  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [googleLoading, setGoogleLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // Password strength states
  const [passwordStrength, setPasswordStrength] = useState({
    score: 0,
    requirements: {
      minLength: false,
      hasUppercase: false,
      hasLowercase: false,
      hasNumber: false,
      hasSpecialChar: false,
    }
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUsers({ ...users, [name]: value });
    
    if (name === "Password") {
      validatePassword(value);
    }
  };

  const validatePassword = (password) => {
    const requirements = {
      minLength: password.length >= 8,
      hasUppercase: /[A-Z]/.test(password),
      hasLowercase: /[a-z]/.test(password),
      hasNumber: /[0-9]/.test(password),
      hasSpecialChar: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    };

    const metCount = Object.values(requirements).filter(Boolean).length;
    
    // Calculate strength score (0-4)
    let score = 0;
    if (metCount >= 5) score = 4; // Strong
    else if (metCount >= 4) score = 3; // Good
    else if (metCount >= 3) score = 2; // Fair
    else if (metCount >= 2) score = 1; // Weak
    else score = 0; // Very Weak

    setPasswordStrength({
      score,
      requirements,
      metCount
    });
  };

  const isPasswordValid = () => {
    return passwordStrength.score >= 3; // Require at least "Good" strength
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate password strength
    if (!isPasswordValid()) {
      setError("Please create a stronger password (at least 8 characters with uppercase, lowercase, number, and special character)");
      setTimeout(() => setError(""), 4000);
      return;
    }

    if (users.Password !== confirmPassword) {
      setError("Passwords do not match!");
      setTimeout(() => setError(""), 3000);
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      await axios.post("http://localhost:4000/users", users);

      setSuccess("Account created successfully 🎉");

      setTimeout(() => {
        navigate("/");
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
      setTimeout(() => setError(""), 3000);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignUp = async () => {
    const email = users.Email;
    
    if (!email) {
      setError("Please enter your email address first");
      setTimeout(() => setError(""), 3000);
      return;
    }

    setGoogleLoading(true);
    setError("");

    try {
      const response = await axios.post("http://localhost:4000/auth/check-google-availability", {
        email: email
      });

      if (response.data.canUseGoogle) {
        window.location.href = "http://localhost:4000/auth/google";
      }
    } catch (err) {
      if (err.response?.status === 409) {
        setError("This email is already registered with a password. Please login normally instead.");
      } else {
        setError("Something went wrong. Please try again.");
      }
      setGoogleLoading(false);
    }
  };

  const getStrengthLabel = () => {
    const labels = ["Very Weak", "Weak", "Fair", "Good", "Strong"];
    return labels[passwordStrength.score];
  };

  const getStrengthColor = () => {
    const colors = ["bg-red-500", "bg-orange-500", "bg-yellow-500", "bg-blue-500", "bg-green-500"];
    return colors[passwordStrength.score];
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-yellow-400 via-orange-500 to-amber-600 px-4">
      {success && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-xl shadow-lg z-50">
          {success}
        </div>
      )}

      {error && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 bg-red-500 text-white px-6 py-3 rounded-xl shadow-lg z-50">
          {error}
        </div>
      )}

      {googleLoading && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 bg-amber-600 text-white px-6 py-3 rounded-xl shadow-lg z-50">
          Checking email...
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white/20 backdrop-blur-xl border border-white/30 shadow-2xl rounded-3xl p-8 w-full max-w-md max-h-[90vh] overflow-y-auto"
      >
        <div className="flex justify-center mb-4">
          <div className="bg-white/30 backdrop-blur-sm p-3 rounded-full shadow-md">
            <UserRoundPlus className="w-10 h-10 text-white drop-shadow-sm" />
          </div>
        </div>

        <h2 className="text-center text-white text-3xl font-bold mb-6">
          Register
        </h2>

        <div className="mb-4 relative">
          <User className="absolute left-3 top-3 text-gray-600" size={20} />
          <input
            type="text"
            name="FullName"
            value={users.FullName}
            onChange={handleChange}
            placeholder="Full Name"
            className="w-full pl-10 p-3 rounded-xl bg-white/90 focus:ring-2 focus:ring-yellow-300 outline-none transition"
            required
          />
        </div>

        <div className="mb-4 relative">
          <Mail className="absolute left-3 top-3 text-gray-600" size={20} />
          <input
            type="email"
            name="Email"
            value={users.Email}
            onChange={handleChange}
            placeholder="Email"
            className="w-full pl-10 p-3 rounded-xl bg-white/90 focus:ring-2 focus:ring-yellow-300 outline-none transition"
            required
          />
        </div>

        <div className="mb-4 relative">
          <AtSign className="absolute left-3 top-3 text-gray-600" size={20} />
          <input
            type="text"
            name="Username"
            value={users.Username}
            onChange={handleChange}
            placeholder="Username"
            className="w-full pl-10 p-3 rounded-xl bg-white/90 focus:ring-2 focus:ring-yellow-300 outline-none transition"
            required
          />
        </div>

        <div className="mb-2 relative">
          <Lock className="absolute left-3 top-3 text-gray-600" size={20} />
          <input
            type={showPassword ? "text" : "password"}
            name="Password"
            value={users.Password}
            onChange={handleChange}
            placeholder="Password"
            className="w-full pl-10 pr-10 p-3 rounded-xl bg-white/90 focus:ring-2 focus:ring-yellow-300 outline-none transition"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-3 text-gray-600 hover:text-gray-800"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>

        {/* Password Strength Indicator */}
        {users.Password && (
          <div className="mb-3 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-white font-medium">Password Strength:</span>
              <span className={`text-sm font-bold text-white`}>
                {getStrengthLabel()}
              </span>
            </div>
            
            {/* Strength Bar */}
            <div className="w-full h-2 bg-white/30 rounded-full overflow-hidden">
              <div 
                className={`h-full ${getStrengthColor()} transition-all duration-500`}
                style={{ width: `${(passwordStrength.score / 4) * 100}%` }}
              />
            </div>

            {/* Requirements List */}
            <div className="grid grid-cols-2 gap-1 text-xs">
              {Object.entries(passwordStrength.requirements).map(([key, met]) => {
                const labels = {
                  minLength: "8+ characters",
                  hasUppercase: "Uppercase letter",
                  hasLowercase: "Lowercase letter",
                  hasNumber: "Number",
                  hasSpecialChar: "Special character"
                };
                
                return (
                  <div key={key} className="flex items-center gap-1 text-white">
                    {met ? <Check size={12} className="text-green-300" /> : <X size={12} className="text-red-300" />}
                    <span className="text-white/80">{labels[key]}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="mb-5 relative">
          <Lock className="absolute left-3 top-3 text-gray-600" size={20} />
          <input
            type={showConfirmPassword ? "text" : "password"}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm Password"
            className="w-full pl-10 pr-10 p-3 rounded-xl bg-white/90 focus:ring-2 focus:ring-yellow-300 outline-none transition"
            required
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 top-3 text-gray-600 hover:text-gray-800"
          >
            {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
          
          {/* Password Match Indicator */}
          {confirmPassword && users.Password && (
            <div className="absolute right-12 top-3">
              {users.Password === confirmPassword ? (
                <Check size={20} className="text-green-500" />
              ) : (
                <X size={20} className="text-red-500" />
              )}
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={loading || !isPasswordValid()}
          className={`w-full p-3 rounded-xl font-bold text-white transition ${
            loading || !isPasswordValid()
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-yellow-400 hover:bg-yellow-500"
          }`}
        >
          {loading ? "Creating account..." : "Register"}
        </button>

        <p className="text-center text-white mt-4">
          Already have account?{" "}
          <Link to="/" className="font-bold text-yellow-200 hover:text-yellow-100 transition">
            Login
          </Link>
        </p>

        <div className="mt-5">
          <button
            type="button"
            onClick={handleGoogleSignUp}
            disabled={googleLoading}
            className="w-full bg-white text-black p-3 rounded-xl font-semibold
              hover:bg-gray-100 transition flex items-center justify-center gap-2 disabled:opacity-70"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 48 48"
              width="20px"
              height="20px"
            >
              <path
                fill="#FFC107"
                d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
              />
              <path
                fill="#FF3D00"
                d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
              />
              <path
                fill="#4CAF50"
                d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
              />
              <path
                fill="#1976D2"
                d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"
              />
            </svg>
            {googleLoading ? "Checking email..." : "Continue with Google"}
          </button>
        </div>
      </form>
    </div>
  );
}