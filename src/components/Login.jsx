import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Eye, EyeOff, User, Lock, KeyRound, Mail } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [user, setUser] = useState({
    Username: "",
    Password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [googleLoading, setGoogleLoading] = useState(false);
  const [emailForGoogle, setEmailForGoogle] = useState("");

  // Handle Google callback parameters when page loads
  useEffect(() => {
    const token = searchParams.get("token");
    const error = searchParams.get("error");

    if (token) {
      // Successfully logged in with Google
      localStorage.setItem("token", token);
      setSuccess("Google login successful! Redirecting...");
      
      // Fetch user data with the token
      axios
        .get("http://localhost:4000/auth/me", {
          headers: { Authorization: `Bearer ${token}` }
        })
        .then((res) => {
          localStorage.setItem("user", JSON.stringify(res.data));
          setTimeout(() => {
            navigate("/dashboard", { replace: true });
          }, 1000);
        })
        .catch(() => {
          setTimeout(() => {
            navigate("/dashboard", { replace: true });
          }, 1000);
        });
    }

    if (error === "google_not_allowed") {
      setError("This account was registered with a password. Please login normally.");
      // Remove error from URL without refreshing
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, [searchParams, navigate]);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  // ================= NORMAL LOGIN =================
  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    axios
      .post("http://localhost:4000/login", user)
      .then((res) => {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));

        setSuccess(`Welcome ${res.data.user.Username}`);

        setTimeout(() => {
          navigate("/dashboard");
        }, 1000);
      })
      .catch((err) => {
        setError(err.response?.data?.message || "Login failed");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  // ================= GOOGLE LOGIN WITH EMAIL CHECK =================
  const handleGoogle = async () => {
    if (!emailForGoogle) {
      setError("Please enter your email to continue with Google");
      setTimeout(() => setError(""), 3000);
      return;
    }

    setGoogleLoading(true);
    setError("");

    try {
      const response = await axios.post("http://localhost:4000/auth/check-google-availability", {
        email: emailForGoogle
      });

      if (response.data.canUseGoogle) {
        window.location.href = "http://localhost:4000/auth/google";
      }
    } catch (err) {
      if (err.response?.status === 409) {
        setError(err.response?.data?.message || "This email was registered with a password. Please login normally.");
      } else {
        setError("Something went wrong. Please try again.");
      }
      setGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-yellow-400 via-orange-500 to-amber-600 px-4">
      {/* SUCCESS */}
      {success && (
        <div className="fixed top-5 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-5 py-2 rounded-xl z-50 shadow-lg">
          {success}
        </div>
      )}

      {/* ERROR */}
      {error && (
        <div className="fixed top-5 left-1/2 transform -translate-x-1/2 bg-red-500 text-white px-5 py-2 rounded-xl z-50 shadow-lg">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white/20 backdrop-blur-xl border border-white/30 p-8 rounded-3xl w-full max-w-md shadow-2xl"
      >
        <div className="flex justify-center mb-4">
          <div className="bg-white/30 backdrop-blur-sm p-3 rounded-full shadow-md">
            <KeyRound className="w-10 h-10 text-white drop-shadow-sm" />
          </div>
        </div>

        <h2 className="text-3xl font-bold text-white text-center mb-6">
          Login
        </h2>

        {/* USERNAME */}
        <div className="relative mb-4">
          <User className="absolute left-3 top-3 text-gray-600" />
          <input
            name="Username"
            value={user.Username}
            onChange={handleChange}
            placeholder="Username"
            className="w-full pl-10 p-3 rounded-xl bg-white/90 focus:ring-2 focus:ring-yellow-300 outline-none transition"
            required
          />
        </div>

        {/* PASSWORD */}
        <div className="relative mb-4">
          <Lock className="absolute left-3 top-3 text-gray-600" />
          <input
            type={showPassword ? "text" : "password"}
            name="Password"
            value={user.Password}
            onChange={handleChange}
            placeholder="Password"
            className="w-full pl-10 pr-10 p-3 rounded-xl bg-white/90 focus:ring-2 focus:ring-yellow-300 outline-none transition"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-3 text-gray-600 hover:text-gray-900"
          >
            {showPassword ? <EyeOff /> : <Eye />}
          </button>
        </div>

        {/* LOGIN BUTTON */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-yellow-400 hover:bg-yellow-500 p-3 rounded-xl font-bold transition disabled:opacity-70"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <div className="text-right mb-4 mt-2">
          <Link to="/forgot-password" className="text-white text-sm hover:text-yellow-200 transition">
            Forgot Password?
          </Link>
        </div>

        {/* EMAIL INPUT FOR GOOGLE LOGIN */}
        <div className="relative mb-4">
          <Mail className="absolute left-3 top-3 text-gray-600" size={20} />
          <input
            type="email"
            value={emailForGoogle}
            onChange={(e) => setEmailForGoogle(e.target.value)}
            placeholder="Enter your email for Google login"
            className="w-full pl-10 p-3 rounded-xl bg-white/90 focus:ring-2 focus:ring-yellow-300 outline-none transition"
          />
        </div>

        {/* GOOGLE BUTTON */}
        <button
          type="button"
          onClick={handleGoogle}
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
          {googleLoading ? "Checking..." : "Continue with Google"}
        </button>

        <p className="text-center text-white mt-4">
          No account?{" "}
          <Link to="/register" className="font-bold text-yellow-200 hover:text-yellow-100 transition">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}