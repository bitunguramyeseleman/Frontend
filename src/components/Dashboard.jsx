import React from "react";
import Navbar from "./Navbar"; // adjust path if needed

export default function Dashboard() {
  return (
    <div>
      <Navbar />
        <div className="border-t border-gray-200 mt-10 pt-6 text-center text-sm text-gray-500">
            © {new Date().getFullYear()} SELE7HD. All rights reserved.
          </div>
    </div>
  );
}