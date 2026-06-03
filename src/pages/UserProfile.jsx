import React from "react";

export default function UserProfile() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md overflow-hidden">

        {/* Cover Section */}
        <div className="h-40 bg-gradient-to-r from-[#C65A59] to-[#d98888]"></div>

        {/* Profile Section */}
        <div className="px-8 pb-8">

          <div className="-mt-16 flex flex-col md:flex-row md:items-end gap-4">

            <img
              src="https://i.pravatar.cc/150"
              alt="Profile"
              className="w-32 h-32 rounded-full border-4 border-white shadow-md"
            />

            <div className="mb-3">
              <h2 className="text-2xl font-bold">
                {user?.name || "Guest User"}
              </h2>

              <p className="text-gray-500 capitalize">
                {user?.role || "No Role"}
              </p>
            </div>

          </div>

          {/* User Information */}

          <div className="grid md:grid-cols-2 gap-6 mt-8">

            <div>
              <label className="block text-sm font-medium text-gray-600">
                Full Name
              </label>

              <input
                type="text"
                value={user?.name || ""}
                readOnly
                className="w-full mt-2 border rounded-lg px-4 py-2 bg-gray-100"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600">
                Email
              </label>

              <input
                type="email"
                value={user?.email || ""}
                readOnly
                className="w-full mt-2 border rounded-lg px-4 py-2 bg-gray-100"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600">
                Role
              </label>

              <input
                type="text"
                value={user?.role || ""}
                readOnly
                className="w-full mt-2 border rounded-lg px-4 py-2 bg-gray-100"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600">
                Phone
              </label>

              <input
                type="text"
                value="+91 9876543210"
                readOnly
                className="w-full mt-2 border rounded-lg px-4 py-2 bg-gray-100"
              />
            </div>

          </div>

          {/* Buttons */}

          <div className="flex gap-4 mt-8">

            <button
              className="px-6 py-2 bg-[#C65A59] text-white rounded-lg hover:bg-[#b94d4c]"
            >
              Edit Profile
            </button>

            <button
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-100"
            >
              Change Password
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}