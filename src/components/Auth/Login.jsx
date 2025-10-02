import React from "react";

const Login = () => {
  return (
    <div className="flex h-screen w-screen items-center justify-center bg-gradient-to-b from-black via-gray-900 to-black">
      {/* Glassmorphic container */}
      <div className="border-2 border-gray-700 py-20 px-8  rounded-2xl bg-black/30 backdrop-blur-lg shadow-xl">
        <form className="flex flex-col items-center justify-center gap-6 w-96">
          
          <h1 className="text-white text-3xl font-semibold mb-6">LOGIN</h1>

          {/* Email Input */}
          <input
            type="email"
            required
            placeholder="Enter Your Email"
            className="w-full text-white placeholder-gray-400 bg-black/20 border border-gray-600 rounded-full py-3 px-5 outline-none focus:ring-2 focus:ring-emerald-500 transition"
          />

          {/* Password Input */}
          <input
            type="password"
            required
            placeholder="Enter Password"
            className="w-full text-white placeholder-gray-400 bg-black/20 border border-gray-600 rounded-full py-3 px-5 outline-none focus:ring-2 focus:ring-emerald-500 transition"
          />

          {/* Button */}
          <button className="w-full text-white bg-emerald-600 hover:bg-emerald-700 py-3 px-5 rounded-full font-semibold transition">
            Log In
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
