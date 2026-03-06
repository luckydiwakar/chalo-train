import React from "react";

const buses = [
  {
    name: "KSRTC (KN)",
    rating: "3.8",
    services: "2100 services including Volvo Bus, AC & Non AC Bus and more",
    img: "https://cdn-icons-png.flaticon.com/512/61/61231.png"
  },
  {
    name: "APSRTC",
    rating: "3.85",
    services: "1539 services including Garuda, Garuda Plus and more",
    img: "https://cdn-icons-png.flaticon.com/512/744/744465.png"
  },
  {
    name: "TGSRTC",
    rating: "3.71",
    services: "1450 services including Garuda Plus, Rajdhani and more",
    img: "https://cdn-icons-png.flaticon.com/512/1995/1995574.png"
  },
  {
    name: "KERALA RTC",
    rating: "3.85",
    services: "940 services including Swift, AC Multiaxle and more",
    img: "https://cdn-icons-png.flaticon.com/512/61/61231.png"
  }
];

export default function GovernmentBuses() {
  return (
    <div className="max-w-6xl mx-auto py-14 px-4">

      <h2 className="text-xl md:text-2xl font-bold mb-8">
        Government Buses
      </h2>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {buses.map((bus, index) => (

          <div
            key={index}
            className="bg-white rounded-xl shadow hover:shadow-lg transition p-5"
          >

            {/* Top */}
            <div className="flex items-center gap-3 mb-3">

              <div className="bg-gray-100 p-2 rounded-full">
                <img
                  src={bus.img}
                  alt={bus.name}
                  className="h-8 w-8 object-contain"
                  onError={(e)=>{
                    e.target.src="https://cdn-icons-png.flaticon.com/512/61/61231.png"
                  }}
                />
              </div>

              <div>

                <h3 className="font-semibold text-sm">
                  {bus.name}
                </h3>

                <span className="bg-green-500 text-white text-xs px-2 py-1 rounded">
                  ⭐ {bus.rating}
                </span>

              </div>

            </div>

            {/* Description */}
            <p className="text-sm text-gray-600 mb-4">
              {bus.services}
            </p>

            {/* Partner */}
            <div className="bg-gray-100 text-xs px-3 py-2 rounded mb-3">
              Official booking partner of {bus.name}
            </div>

            {/* Footer */}
            <div className="bg-red-100 text-center text-xs py-2 rounded">
              Get instant refund with UPI payments
            </div>

          </div>

        ))}

      </div>

    </div>
  );
}