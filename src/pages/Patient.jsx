import React from "react";

export default function Patient() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md p-6">

        <h1 className="text-2xl font-bold mb-6">
          Patient Details
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div>
            <label className="text-gray-500 text-sm">
              Patient ID
            </label>
            <p className="font-medium">PAT001</p>
          </div>

          <div>
            <label className="text-gray-500 text-sm">
              Full Name
            </label>
            <p className="font-medium">John Doe</p>
          </div>

          <div>
            <label className="text-gray-500 text-sm">
              Age
            </label>
            <p className="font-medium">28 Years</p>
          </div>

          <div>
            <label className="text-gray-500 text-sm">
              Gender
            </label>
            <p className="font-medium">Male</p>
          </div>

          <div>
            <label className="text-gray-500 text-sm">
              Phone Number
            </label>
            <p className="font-medium">+91 9876543210</p>
          </div>

          <div>
            <label className="text-gray-500 text-sm">
              Blood Group
            </label>
            <p className="font-medium">O+</p>
          </div>

          <div>
            <label className="text-gray-500 text-sm">
              Disease
            </label>
            <p className="font-medium">Skin Allergy</p>
          </div>

          <div>
            <label className="text-gray-500 text-sm">
              Assigned Doctor
            </label>
            <p className="font-medium">Dr. Smith</p>
          </div>

          <div>
            <label className="text-gray-500 text-sm">
              Last Appointment
            </label>
            <p className="font-medium">01 June 2026</p>
          </div>

          <div>
            <label className="text-gray-500 text-sm">
              Next Appointment
            </label>
            <p className="font-medium">15 June 2026</p>
          </div>

        </div>

        <div className="mt-6">
          <label className="text-gray-500 text-sm">
            Address
          </label>

          <p className="font-medium">
            Ahmedabad, Gujarat, India
          </p>
        </div>

        <div className="mt-6">
          <label className="text-gray-500 text-sm">
            Emergency Contact
          </label>

          <p className="font-medium">
            Ahmed Doe - +91 9999999999
          </p>
        </div>

      </div>

    </div>
  );
}