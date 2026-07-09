import {
  Bell,
  Mail,
  Search,
  ChevronDown,
} from "lucide-react";
import { useLocation } from "react-router-dom";
const Navbar = () => {
  const location = useLocation();
  return (
    <header className={`${location.pathname === "/login" ? "hidden" : "block"} sticky top-0 bg-gray-800 px-10 py-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6`}>

      {/* Left Section */}
      <div>

        <h1 className="text-3xl font-bold text-gray-200">
          Dashboard
        </h1>

        <p className="text-gray-300 mt-1">
          Welcome back! Here's what's happening today.
        </p>

      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4 flex-wrap">

        {/* Search */}

        <div className="relative">

          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search..."
            className="w-72 rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-indigo-500"
          />

        </div>

        {/* Notification */}

        <button className="w-12 h-12 rounded-xl border border-gray-200 bg-white flex items-center justify-center hover:bg-gray-100 transition">

          <Bell size={20} />

        </button>

        {/* Messages */}

        <button className="w-12 h-12 rounded-xl border border-gray-200 bg-white flex items-center justify-center hover:bg-gray-100 transition">

          <Mail size={20} />

        </button>

        {/* Profile */}

        <button className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl px-3 py-2 hover:shadow-md transition">

          <img
            src="https://i.pravatar.cc/150?img=12"
            alt="profile"
            className="w-11 h-11 rounded-full object-cover"
          />

          <div className="hidden md:block text-left">

            <h4 className="font-semibold text-sm">
              John Doe
            </h4>

            <p className="text-xs text-gray-500">
              Administrator
            </p>

          </div>

          <ChevronDown size={18} />

        </button>

      </div>

    </header>
  );
};

export default Navbar;