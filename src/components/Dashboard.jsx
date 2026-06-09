import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <nav className="flex items-center justify-between px-6 py-3 bg-gradient-to-r from-yellow-400 to-amber-500 shadow-md">

      <h3 className="text-white text-xl font-bold tracking-wide">
        SwiftWheels
      </h3>

      <div className="flex items-center gap-6">

        <Link to="/dashboard" className="text-white hover:text-black transition font-medium">
          Dashboard
        </Link>

        <Link to="/customers" className="text-white hover:text-black transition font-medium">
          Customers
        </Link>

        <Link to="/vehicles" className="text-white hover:text-black transition font-medium">
          Vehicles
        </Link>

        <Link to="/sales" className="text-white hover:text-black transition font-medium">
          Sales
        </Link>

        <Link to="/reports" className="text-white hover:text-black transition font-medium">
          Reports
        </Link>

        <button
          onClick={() => setShowModal(true)}
          className="bg-red-500 hover:bg-red-300 text-white px-3 py-1 rounded-md font-semibold transition"
        >
          Logout
        </button>

      </div>

      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm">

          <div className="bg-white p-6 rounded-xl shadow-xl w-80 text-center">

            <h2 className="text-lg font-bold mb-4 text-gray-800">
              Are you sure you want to logout?
            </h2>

            <div className="flex justify-center gap-4">

              <button
                onClick={() => setShowModal(false)}
                className="bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded font-medium"
              >
                Cancel
              </button>

              <button
                onClick={logout}
                className="bg-yellow-400 hover:bg-yellow-500 text-white px-4 py-2 rounded font-bold"
              >
                Yes Logout
              </button>

            </div>

          </div>

        </div>
      )}

    </nav>
  );
}

export default Navbar;