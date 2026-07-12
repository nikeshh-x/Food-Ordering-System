import React, { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/ReactToastify.css";
import { RiAdminFill } from "react-icons/ri";
import { Link } from "react-router-dom";
import { FaHome } from "react-icons/fa";

const AdminLogin = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("http://127.0.0.1:8000/api/admin-login/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json();

    if (response.status === 200) {
      localStorage.setItem('adminUser', username)
      window.location.href = "/admin-dashboard";
    } else {
      toast.error(data.error);
    }
  };

  return (
    <div
      className="flex justify-center items-center h-screen "
      style={{ backgroundImage: "url('/images/bg.webp')" }}
    >
      <div className="absolute inset-0 backdrop-blur-sm bg-black/30"></div>
      <div className="relative bg-gray-200/90 px-4 py-6 max-w-3xl rounded-lg shadow-md">
        <h2 className="text-lg font-semibold text-center mb-4">
          <RiAdminFill className="inline mr-2" />
          Admin Login
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4 w-full">
          <input
            type="text"
            placeholder="Username"
            className="w-full rounded p-2 outline-none focus:ring-2 focus:ring-blue-300 border border-gray-500"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full rounded p-2 outline-none focus:ring-2 focus:ring-blue-300 border border-gray-500"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="submit"
            className="w-full mt-2 bg-blue-500 py-2 rounded-lg text-white font-semibold"
          >
            Login
          </button>
        </form>

        <div className="text-center mt-3">
          <Link to={'/'} className="text-blue-500 underline flex items-center justify-center gap-3"> <FaHome/>  Back to Home</Link>
        </div>
      </div>
      <ToastContainer position="top-right" />
    </div>
  );
};

export default AdminLogin;
