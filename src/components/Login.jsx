import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    Username: "",
    Password: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    axios.post("http://localhost:4000/login", user)
      .then(res => {

        localStorage.setItem("user", JSON.stringify(res.data.user));
        localStorage.setItem("token", res.data.token);

        navigate("/dashboard");

      })
      .catch(err => {
        setError(err.response?.data?.message || "Login failed");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-yellow-400 to-amber-500">

      <form
        onSubmit={handleSubmit}
        className="backdrop-blur-xl bg-white/15 border border-white/30 p-10 rounded-2xl shadow-xl w-[400px]"
      >

        <h2 className="text-center text-white text-3xl mb-6 font-bold">
          Login
        </h2>

        {/* Error message */}
        {error && (
          <p className="bg-red-500 text-white text-sm p-2 mb-3 rounded">
            {error}
          </p>
        )}

        {/* Username */}
        <input
          type="text"
          name="Username"
          placeholder="Username"
          value={user.Username}
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded"
          required
        />

        {/* Password */}
        <input
          type="password"
          name="Password"
          placeholder="Password"
          value={user.Password}
          onChange={handleChange}
          className="w-full p-3 mb-2 rounded"
          required
        />

        {/* Forgot Password */}
        <Link
          to="/forgot-password"
          className="text-sm text-white underline block text-right mb-4"
        >
          Forgot Password?
        </Link>

        {/* Button */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full p-3 rounded font-bold transition ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-yellow-400 hover:bg-yellow-500"
          }`}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        {/* Register */}
        <p className="text-center text-white mt-4">
          Don't have account?{" "}
          <Link to="/register" className="font-bold underline">
            Register
          </Link>
        </p>

      </form>
    </div>
  );
}