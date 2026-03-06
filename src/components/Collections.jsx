import React from "react";

function App() {
  return (
    <div className="bg-gray-100 min-h-screen">

      {/* Top Offer Bar */}
      

      {/* Hero Section */}
      <div
        className="relative h-[420px] flex items-center justify-center text-white px-4"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1501594907352-04cda38ebc29')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >

        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative text-center w-full max-w-4xl">

          <h1 className="text-2xl md:text-4xl font-bold mb-8">
            India's No.1 Train Ticket Booking Platform
          </h1>

          {/* Search Card */}
          <div className="bg-white text-black rounded-2xl shadow-2xl p-6 w-full">

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

              <input
                type="text"
                placeholder="From Station"
                className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />

              <input
                type="text"
                placeholder="To Station"
                className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />

              <input
                type="date"
                className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />

              <button className="bg-green-600 text-white p-3 rounded-lg hover:bg-green-700 transition font-semibold">
                Search Trains
              </button>

            </div>

          </div>

        </div>

      </div>

      {/* Services Section */}
      <div className="max-w-6xl mx-auto py-16 px-6">
 

        <h2 className="text-2xl md:text-3xl font-bold mb-10 text-center">
          Our Services
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

          <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition">
            <img
              src="https://images.unsplash.com/photo-1474487548417-781cb71495f3"
              className="h-52 w-full object-cover"
            />
            <div className="p-5">
              <h3 className="font-bold text-lg">Train Booking</h3>
              <p className="text-gray-500 text-sm mt-2">
                Book train tickets easily with real-time availability.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition">
            <img
              src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800"
              className="h-52 w-full object-cover"
            />
            <div className="p-5">
              <h3 className="font-bold text-lg">Flight Booking</h3>
              <p className="text-gray-500 text-sm mt-2">
                Compare prices and book flights quickly.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition">
            <img
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945"
              className="h-52 w-full object-cover"
            />
            <div className="p-5">
              <h3 className="font-bold text-lg">Hotel Booking</h3>
              <p className="text-gray-500 text-sm mt-2">
                Find the best hotels at affordable prices.
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

export default App;