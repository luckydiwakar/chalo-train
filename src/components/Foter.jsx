import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-10">

      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

        {/* Logo / About */}
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-red-500">
            BusBook
          </h2>

          <p className="text-gray-400 mt-3 text-sm leading-relaxed">
            Book bus tickets easily across India. Compare prices, choose the
            best bus, and travel comfortably.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-lg mb-3">Quick Links</h3>

          <ul className="space-y-2 text-gray-400 text-sm">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">Search Buses</li>
            <li className="hover:text-white cursor-pointer">Offers</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Popular Routes */}
        <div>
          <h3 className="font-semibold text-lg mb-3">Popular Routes</h3>

          <ul className="space-y-2 text-gray-400 text-sm">
            <li>Delhi → Jaipur</li>
            <li>Delhi → Lucknow</li>
            <li>Mumbai → Pune</li>
            <li>Bangalore → Chennai</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold text-lg mb-3">Contact</h3>

          <ul className="space-y-2 text-gray-400 text-sm">
            <li>Email: support@busbook.com</li>
            <li>Phone: +91 9876543210</li>
            <li>India</li>
          </ul>
        </div>

      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-700 text-center py-4 text-gray-400 text-sm px-4">
        © 2026 BusBook. All rights reserved.
      </div>

    </footer>
  );
};

export default Footer;