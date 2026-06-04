// src/pages/Home.jsx
import React from "react";

export default function Home() {
    return (
        <div className="bg-[#FAF7F2] text-gray-800">

            {/* HERO SECTION */}
            <section className="max-w-[1920px] w-full mx-auto px-4 py-12 grid md:grid-cols-2 items-center gap-8">

                {/* Left Content */}
                <div>
                    <h1 className="text-3xl md:text-5xl font-semibold leading-tight">
                        Advanced <span className="text-[#C65A59]">Dermatology</span> Care with a Personal Touch
                    </h1>

                    <p className="mt-4 text-gray-600">
                        Experience modern skincare treatments with expert dermatologists.
                    </p>

                    <button className="mt-6 bg-[#C65A59] text-white px-6 py-3 rounded-full">
                        Book Appointment
                    </button>

                    {/* Stats */}
                    <div className="flex gap-6 mt-6">
                        <div>
                            <h3 className="font-bold text-lg">28K+</h3>
                            <p className="text-sm text-gray-500">Patients Treated</p>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg">2M+</h3>
                            <p className="text-sm text-gray-500">Successful Results</p>
                        </div>
                    </div>
                </div>

                {/* Right Image */}
                <div>
                    <img
                        src="https://images.unsplash.com/photo-1607746882042-944635dfe10e"
                        alt="model"
                        className="rounded-xl"
                    />
                </div>
            </section>

            {/* SERVICES */}
            <section className="max-w-[1920px] w-full mx-auto px-4 py-10">
                <h2 className="text-2xl font-semibold mb-6">
                    Comprehensive Skin Care Solutions
                </h2>

                <div className="grid md:grid-cols-3 gap-4">
                    {["Cosmetic Dermatology", "Medical Dermatology", "Surgical Procedures"].map((item, i) => (
                        <div key={i} className="rounded-xl overflow-hidden shadow">
                            <img
                                src="https://images.unsplash.com/photo-1556228720-195a672e8a03"
                                className="h-48 w-full object-cover"
                            />
                            <div className="p-4 bg-white">
                                <h3 className="font-semibold">{item}</h3>
                                <p className="text-sm text-gray-500 mt-2">
                                    Advanced treatments with expert care.
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* BEFORE AFTER */}
            <section className="max-w-[1920px] w-full mx-auto px-4 py-10">
                <h2 className="text-2xl font-semibold mb-6">
                    Real Results, Proven Excellence
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {Array(8).fill(0).map((_, i) => (
                        <img
                            key={i}
                            src="https://images.unsplash.com/photo-1581091012184-5c8e3c9b63c2"
                            className="rounded-lg"
                        />
                    ))}
                </div>
            </section>

            {/* DOCTOR */}
            <section className="max-w-[1920px] w-full mx-auto px-4 py-10 bg-white rounded-xl shadow">
                <div className="grid md:grid-cols-2 gap-6 items-center">
                    <img
                        src="https://images.unsplash.com/photo-1607746882042-944635dfe10e"
                        className="rounded-xl"
                    />

                    <div>
                        <h2 className="text-xl font-semibold mb-2">
                            Meet Our Specialist
                        </h2>
                        <p className="text-gray-600 mb-4">
                            Expert dermatologist with years of experience in skincare treatments.
                        </p>

                        <div className="flex gap-6">
                            <div>
                                <h3 className="font-bold">28K+</h3>
                                <p className="text-sm">Patients</p>
                            </div>
                            <div>
                                <h3 className="font-bold">15+</h3>
                                <p className="text-sm">Experience</p>
                            </div>
                            <div>
                                <h3 className="font-bold">4.8</h3>
                                <p className="text-sm">Rating</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* LOCATIONS */}
            <section className="max-w-[1920px] w-full mx-auto px-4 py-10">
                <h2 className="text-2xl font-semibold mb-6">
                    Our Locations
                </h2>

                <div className="grid md:grid-cols-3 gap-4">
                    {["Mahuva", "Bhavnagar", "Ahmedabad"].map((city, i) => (
                        <div key={i} className="bg-white rounded-lg p-4 shadow">
                            <h3 className="font-semibold">{city}</h3>
                            <p className="text-sm text-gray-500">Visit our clinic</p>
                            <button className="mt-3 text-[#C65A59]">
                                Get Directions →
                            </button>
                        </div>
                    ))}
                </div>
            </section>

            {/* TESTIMONIAL */}
            <section className="max-w-[1920px] w-full mx-auto px-4 py-10">
                <h2 className="text-2xl font-semibold mb-6">
                    What Our Patients Say
                </h2>

                <div className="bg-white p-6 rounded-xl shadow flex flex-col md:flex-row gap-6 items-center">
                    <img
                        src="https://images.unsplash.com/photo-1544005313-94ddf0286df2"
                        className="w-40 rounded-lg"
                    />
                    <div>
                        <p className="text-gray-600">
                            "Amazing service and results. Highly recommend this clinic!"
                        </p>
                        <p className="mt-3 font-semibold">Sarah M.</p>
                    </div>
                </div>
            </section>

        </div>
    );
}