import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Brain, Upload, LogOut } from "lucide-react";
import { usePuterStore } from "~/lib/puter";

const Navbar = () => {
  const { auth, kv } = usePuterStore();


  return (
    <nav className="w-full bg-white/70 backdrop-blur-md shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Left side — Logo / Brand */}
        <Link to="/" className="flex items-center gap-2">
          <Brain className="w-8 h-8 text-blue-600" />
          <span className="text-2xl font-bold text-gray-900 tracking-tight">
            AI Resume Builder
          </span>
        </Link>

        {/* Right side — Navigation buttons */}
        <div className="flex gap-4 items-center">
          <Link
            to="/make-resume"
            className="px-5 py-2.5 bg-blue-600 text-white rounded-xl font-medium shadow hover:bg-blue-700 transition-all duration-200"
          >
            ✨ Make Resume
          </Link>

          <Link
            to="/upload"
            className="px-5 py-2.5 bg-gray-100 text-gray-800 rounded-xl font-medium hover:bg-gray-200 border transition-all duration-200 flex items-center gap-2"
          >
            <Upload className="w-4 h-4" />
            Upload for Feedback
          </Link>

          {/* Logout button */}
          <button
            onClick={auth.signOut}
            className="px-5 py-2.5 bg-red-500 text-white rounded-xl font-medium shadow hover:bg-red-600 transition-all duration-200 flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
