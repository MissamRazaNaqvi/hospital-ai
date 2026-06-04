import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Header() {
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user") || "null");

    const handleLogout = () => {
        localStorage.removeItem("user");
        navigate("/login");
    };

    return (
        <header className="bg-white shadow-sm border-b">
            <div className="max-w-[1920px] w-full mx-auto px-4 py-3 flex justify-between items-center">

                {/* Logo */}
                <Link to="/">
                    <h1 className="text-xl font-semibold text-[#C65A59]">
                        SkinCare Hospital
                    </h1>
                </Link>

                {/* Navigation */}
                <nav className="flex items-center gap-6 text-sm">

                    <Link to="/" className="hover:text-[#C65A59]">Home</Link>

                    <Link to="/appointments" className="hover:text-[#C65A59]">
                        Appointments
                    </Link>

                    {!user ? (
                        <Link to="/login" className="hover:text-[#C65A59]">
                            Login
                        </Link>
                    ) : (
                        <>
                            <Link to={user.role} className="hover:text-[#C65A59]" >
                                <span className="text-gray-600">Welcome, {user.role}</span>
                            </Link>

                            <button onClick={handleLogout}
                                className="bg-red-500 text-white px-3 py-1 rounded">
                                Logout
                            </button>
                        </>
                    )}
                </nav>
            </div>
        </header>
    );
}