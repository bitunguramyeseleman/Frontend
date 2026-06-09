import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [users, setUsers] = useState({
    FullName: "",
    Email: "",
    Username: "",
    Password: ""
  });

  const [confirmPassword, setConfirmPassword] = useState("");

  const handleChange = (e) => {
    setUsers({ ...users, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (users.Password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      await axios.post("http://localhost:4000/users", users);

      alert("User Registered Successfully");
      navigate("/");
    } catch (error) {
      console.log(error);
      alert("Registration Failed");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-yellow-400 to-amber-500">

      <form
        onSubmit={handleSubmit}
        className="bg-white/20 backdrop-blur-xl p-8 rounded-xl shadow-xl w-[400px]"
      >

        <h2 className="text-center text-white text-2xl mb-6 font-bold">
          Create Account
        </h2>

        {/* FullName */}
        <input
          type="text"
          name="FullName"
          placeholder="Full Name"
          value={users.FullName}
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded"
          required
        />

        {/* Email */}
        <input
          type="email"
          name="Email"
          placeholder="Email"
          value={users.Email}
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded"
          required
        />

        {/* Username */}
        <input
          type="text"
          name="Username"
          placeholder="Username"
          value={users.Username}
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded"
          required
        />

        {/* Password */}
        <input
          type="password"
          name="Password"
          placeholder="Password"
          value={users.Password}
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded"
          required
        />

        {/* Confirm Password */}
        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="w-full p-3 mb-4 rounded"
          required
        />

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-yellow-400 p-3 rounded font-bold hover:bg-yellow-500"
        >
          Register
        </button>

        <p className="text-center text-white mt-4">
          Already have account?{" "}
          <Link to="/" className="font-bold underline">
            Login
          </Link>
        </p>

      </form>
    </div>
  );
}