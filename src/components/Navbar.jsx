import React, { useState } from "react";

export default function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="bg-yellow-300 text-center py-2 text-sm font-medium">
        🎉 Get 10% Discount on your first booking
      </div>

      <nav className="bg-white shadow-md px-6 md:px-16 py-4">

        <div className="flex justify-between items-center">

          {/* Logo */}
          <h1 className="text-2xl font-bold text-green-700 flex items-center gap-2">
            🚆 ChaloTrain
          </h1>

          {/* Mobile Button */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✖" : "☰"}
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 text-gray-700 font-medium">
            <span className="cursor-pointer hover:text-green-600">Home</span>
            <span className="cursor-pointer hover:text-green-600">Bookings</span>
            <span className="cursor-pointer hover:text-green-600">Help</span>
            <span className="cursor-pointer hover:text-green-600">Account</span>
          </div>

        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="flex flex-col gap-4 mt-4 md:hidden text-gray-700 font-medium">

            <span className="cursor-pointer hover:text-green-600">Home</span>
            <span className="cursor-pointer hover:text-green-600">Bookings</span>
            <span className="cursor-pointer hover:text-green-600">Help</span>
            <span className="cursor-pointer hover:text-green-600">Account</span>

          </div>
        )}

      </nav>
    </>
  );
}