import React, { useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

export default function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        `http://localhost:4000/reset-password/${token}`,
        {
          Password: password,
        }
      );

      setMessage(res.data.message);

      setTimeout(() => {
        navigate("/");
      }, 2000);

    } catch (error) {
      setMessage(error.response?.data?.message || "Reset failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-yellow-400 to-amber-500">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-lg w-[400px]"
      >

        <h2 className="text-xl font-bold mb-4 text-center text-amber-600">
          Reset Password
        </h2>

        {/* Password Input */}
        <input
          type="password"
          placeholder="New password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border border-amber-300 p-3 mb-3 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
          required
        />

        {/* Button */}
        <button className="bg-yellow-400 hover:bg-yellow-500 text-white w-full p-3 rounded font-bold">
          Reset Password
        </button>

        {/* Message */}
        {message && (
          <p className="mt-3 text-center text-sm text-gray-700">
            {message}
          </p>
        )}

      </form>
    </div>
  );
}