import React from "react";

const offers = [
  {
    title: "Save up to Rs 300 on bus tickets",
    code: "BUS300",
    bg: "bg-gradient-to-r from-red-100 to-red-200",
    img: "https://cdn-icons-png.flaticon.com/512/744/744465.png",
  },
  {
    title: "Save up to Rs 500 with Axis Bank Credit Cards",
    code: "AXIS500",
    bg: "bg-gradient-to-r from-pink-100 to-pink-200",
    img: "https://upload.wikimedia.org/wikipedia/commons/1/1a/Axis_Bank_logo.svg",
  },
  {
    title: "Save up to Rs 500 on IDFC FIRST Bank Credit cards",
    code: "IDFC500",
    bg: "bg-gradient-to-r from-gray-200 to-gray-300",
    img: "https://upload.wikimedia.org/wikipedia/commons/5/55/IDFC_First_Bank_logo.svg",
  },
  {
    title: "Save up to Rs 200 with AU Bank Credit Cards",
    code: "AUBUS200",
    bg: "bg-gradient-to-r from-purple-200 to-purple-300",
    img: "https://upload.wikimedia.org/wikipedia/commons/5/5e/AU_Small_Finance_Bank_Logo.svg",
  },
];

export default function OffersSection() {
  return (
    <div className="max-w-6xl mx-auto py-14 px-4">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6 gap-3">
        <h2 className="text-xl md:text-2xl font-bold">Offers for you</h2>
        <span className="text-blue-600 cursor-pointer text-sm">
          View more
        </span>
      </div>

      {/* Filters */}
      <div className="flex gap-3 mb-6 flex-wrap">
        <button className="bg-red-100 px-4 py-1 rounded-full text-sm">All</button>
        <button className="border px-4 py-1 rounded-full text-sm">Bus</button>
        <button className="border px-4 py-1 rounded-full text-sm">Train</button>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {offers.map((item, index) => (

          <div
            key={index}
            className={`p-6 rounded-2xl shadow-md hover:shadow-xl transition ${item.bg}`}
          >

            <span className="bg-white text-xs px-2 py-1 rounded">
              Bus
            </span>

            <h3 className="mt-3 font-semibold text-sm">
              {item.title}
            </h3>

            <p className="text-gray-500 text-sm mt-1">
              Valid till 31 Mar
            </p>

            <div className="flex justify-between items-center mt-6">

              <span className="border px-3 py-1 rounded-full text-sm bg-white">
                {item.code}
              </span>

              <img
                src={item.img}
                className="h-10 object-contain"
                alt=""
              />

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}