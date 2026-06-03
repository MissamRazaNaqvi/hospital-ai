import React from "react";

export default function HospitalCard() {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">

      {/* Image Section */}
      <div className="grid grid-cols-2 gap-1">
        <img
          src="https://via.placeholder.com/300"
          alt="clinic"
          className="w-full h-40 object-cover"
        />
        <img
          src="https://via.placeholder.com/300"
          alt="map"
          className="w-full h-40 object-cover"
        />
      </div>

      {/* Content */}
      <div className="p-4">

        {/* Title */}
        <h2 className="text-lg font-semibold mb-1">
          Dr RB Hadiya & Dr Varsha R Hadiya Skin Care
        </h2>

        {/* Rating */}
        <p className="text-sm text-gray-600 mb-2">
          ⭐ 5.0 · 485 Google reviews
        </p>

        {/* Location */}
        <p className="text-sm text-gray-500 mb-3">
          Skin care clinic in Mahuva, Bhavnagar, Gujarat
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-2 mb-4">
          <button className="border px-3 py-1 rounded-full text-sm">Website</button>
          <button className="border px-3 py-1 rounded-full text-sm">Directions</button>
          <button className="border px-3 py-1 rounded-full text-sm">Reviews</button>
          <button className="border px-3 py-1 rounded-full text-sm">Save</button>
        </div>

        {/* Details */}
        <p className="text-sm mb-1">
          <strong>Address:</strong> Kuber Baug, Mahuva, Gujarat
        </p>
        <p className="text-sm mb-1">
          <strong>Phone:</strong> 087807 29775
        </p>
        <p className="text-sm text-green-600">
          <strong>Hours:</strong> Open · Closes 8 pm
        </p>

      </div>
    </div>
  );
}