import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

export default function AuthPage() {
    const [activeTab, setActiveTab] = useState("login");
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors }, reset } = useForm();

    const onSubmit = (data) => {
        console.log(activeTab, "Data:", data);

        if (
            data.email === "admin@gmail.com" &&
            data.password === "123456"
        ) {

            localStorage.setItem(
                "user",
                JSON.stringify({
                    email: data.email,
                    role: "admin"
                })
            );

            navigate("/admin");

            return;
        }

        if (
            data.email === "doctor@gmail.com" &&
            data.password === "123456"
        ) {

            localStorage.setItem(
                "user",
                JSON.stringify({
                    email: data.email,
                    role: "doctor"
                })
            );

            navigate("/doctor");

            return;
        }

        if (
            data.email === "patient@gmail.com" &&
            data.password === "123456"
        ) {

            localStorage.setItem(
                "user",
                JSON.stringify({
                    email: data.email,
                    role: "patient"
                })
            );

            navigate("/patient");

            return;
        }

        alert("Invalid Credentials");
        reset();
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#f9f7f6] px-4">
            <div className="w-full max-w-5xl bg-white rounded-2xl shadow-lg grid md:grid-cols-2 overflow-hidden">

                {/* Left Image */}
                <div className="hidden md:flex items-center justify-center bg-[#FEEDED] p-6">
                    <img
                        src="https://images.unsplash.com/photo-1544005313-94ddf0286df2"
                        alt="Skin Care"
                        className="rounded-xl object-cover"
                    />
                </div>

                {/* Right Form */}
                <div className="p-6 md:p-10">

                    {/* Tabs */}
                    <div className="flex mb-6 border-b">
                        <button
                            onClick={() => setActiveTab("login")}
                            className={`flex-1 py-2 text-sm font-medium ${activeTab === "login"
                                ? "border-b-2 border-[#C65A59] text-[#C65A59]"
                                : "text-gray-500"
                                }`}
                        >
                            Login
                        </button>
                        <button
                            onClick={() => setActiveTab("register")}
                            className={`flex-1 py-2 text-sm font-medium ${activeTab === "register"
                                ? "border-b-2 border-[#C65A59] text-[#C65A59]"
                                : "text-gray-500"
                                }`}
                        >
                            Register
                        </button>
                    </div>

                    {/* Title */}
                    <h2 className="text-2xl font-semibold mb-2">
                        {activeTab === "login" ? "Welcome Back 👋" : "Create Account"}
                    </h2>
                    <p className="text-sm text-gray-500 mb-6">
                        {activeTab === "login"
                            ? "Login to manage your appointments"
                            : "Register to book appointments easily"}
                    </p>

                    {/* FORM */}
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

                        {/* Name (Register only) */}
                        {activeTab === "register" && (
                            <div>
                                <label className="text-sm">Full Name</label>
                                <input
                                    className="w-full mt-1 px-4 py-2 border rounded-lg"
                                    placeholder="Enter your name"
                                    {...register("name", {
                                        required: activeTab === "register"
                                            ? "Name is required"
                                            : false,
                                    })}
                                />
                                {errors.name && (
                                    <p className="text-red-500 text-xs">{errors.name.message}</p>
                                )}
                            </div>
                        )}

                        {/* Email */}
                        <div>
                            <label className="text-sm">Email</label>
                            <input
                                className="w-full mt-1 px-4 py-2 border rounded-lg"
                                placeholder="Enter your email"
                                {...register("email", {
                                    required: "Email is required",
                                })}
                            />
                            {errors.email && (
                                <p className="text-red-500 text-xs">{errors.email.message}</p>
                            )}
                        </div>

                        {/* Password */}
                        <div>
                            <label className="text-sm">Password</label>
                            <input
                                type="password"
                                className="w-full mt-1 px-4 py-2 border rounded-lg"
                                placeholder="Enter your password"
                                {...register("password", {
                                    required: "Password is required",
                                    minLength: {
                                        value: 6,
                                        message: "Minimum 6 characters required",
                                    },
                                })}
                            />
                            {errors.password && (
                                <p className="text-red-500 text-xs">
                                    {errors.password.message}
                                </p>
                            )}
                        </div>

                        {/* Confirm Password (Register only) */}
                        {activeTab === "register" && (
                            <div>
                                <label className="text-sm">Confirm Password</label>
                                <input
                                    type="password"
                                    className="w-full mt-1 px-4 py-2 border rounded-lg"
                                    placeholder="Confirm password"
                                    {...register("confirmPassword", {
                                        required: "Confirm password is required",
                                    })}
                                />
                                {errors.confirmPassword && (
                                    <p className="text-red-500 text-xs">
                                        {errors.confirmPassword.message}
                                    </p>
                                )}
                            </div>
                        )}

                        {/* Forgot Password (Login only) */}
                        {activeTab === "login" && (
                            <div className="text-right text-sm">
                                <a href="#" className="text-[#C65A59] hover:underline">
                                    Forgot Password?
                                </a>
                            </div>
                        )}

                        {/* Submit */}
                        <button className="w-full bg-[#C65A59] text-white py-2 rounded-lg">
                            {activeTab === "login" ? "Login" : "Register"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}