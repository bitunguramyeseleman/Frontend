import React, { useState } from "react";
import axios from "axios";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [resetLink, setResetLink] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:4000/forgot-password", {
        Email: email,
      });

      setMessage(res.data.message);
      setResetLink(res.data.resetLink);

    } catch (error) {
      setMessage(error.response?.data?.message || "Error occurred");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-yellow-400 to-amber-500">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-lg w-[400px]"
      >

        <h2 className="text-xl font-bold mb-4 text-center text-amber-600">
          Forgot Password
        </h2>

        {/* Email Input */}
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border border-amber-300 p-3 mb-3 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
          required
        />

        {/* Button */}
        <button className="bg-yellow-400 hover:bg-yellow-500 text-white w-full p-3 rounded font-bold">
          Send Reset Link
        </button>

        {/* Message */}
        {message && (
          <p className="mt-3 text-center text-sm text-gray-700">
            {message}
          </p>
        )}

        {/* Reset Link */}
        {resetLink && (
          <a
            href={resetLink}
            className="block mt-3 text-amber-600 underline text-center font-medium"
          >
            Open Reset Link
          </a>
        )}

      </form>
    </div>
  );
}