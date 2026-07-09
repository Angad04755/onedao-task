import {
  LayoutDashboard,
  Truck,
  Package,
  Users,
  BarChart3,
  Settings,
  LogOut,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();
  const navigate  = useNavigate();
  return (
    <aside className={`${location.pathname === "/login" ? "hidden" : "block"} sticky top-0 left-0 h-[100vh] w-72 shrink-0 bg-gray-900 border-r border-gray-800 flex flex-col justify-between`}>

      {/* Logo */}
      <div>
        <div className="flex h-20 items-center border-b border-gray-800 px-8">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-xl font-bold text-white">
            D
          </div>

          <div className="ml-4">
            <h2 className="text-xl font-bold text-white">
              DriveHub
            </h2>

            <p className="text-sm text-gray-400">
              Fleet Dashboard
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="mt-8 px-4">
          <ul className="space-y-2">

            <li>
              <button className="flex w-full items-center gap-4 rounded-xl bg-indigo-600 px-5 py-4 text-white shadow-lg transition">
                <LayoutDashboard size={20} />
                <span className="font-medium">Dashboard</span>
              </button>
            </li>

            <li>
              <button className="flex w-full items-center gap-4 rounded-xl px-5 py-4 text-gray-300 transition hover:bg-gray-800 hover:text-white">
                <Truck size={20} />
                <span className="font-medium">Drivers</span>
              </button>
            </li>

            <li>
              <button className="flex w-full items-center gap-4 rounded-xl px-5 py-4 text-gray-300 transition hover:bg-gray-800 hover:text-white">
                <Package size={20} />
                <span className="font-medium">Orders</span>
              </button>
            </li>

            <li>
              <button className="flex w-full items-center gap-4 rounded-xl px-5 py-4 text-gray-300 transition hover:bg-gray-800 hover:text-white">
                <Users size={20} />
                <span className="font-medium">Customers</span>
              </button>
            </li>

            <li>
              <button className="flex w-full items-center gap-4 rounded-xl px-5 py-4 text-gray-300 transition hover:bg-gray-800 hover:text-white">
                <BarChart3 size={20} />
                <span className="font-medium">Analytics</span>
              </button>
            </li>

          </ul>
        </nav>
      </div>

      {/* Bottom Menu */}
      <div className="border-t border-gray-800 px-4 py-6">
        <ul className="space-y-2">

          <li>
            <button className="flex w-full items-center gap-4 rounded-xl px-5 py-4 text-gray-300 transition hover:bg-gray-800 hover:text-white">
              <Settings size={20} />
              <span className="font-medium">Settings</span>
            </button>
          </li>

          <li>
            <button className="flex w-full items-center gap-4 rounded-xl px-5 py-4 text-red-400 transition hover:bg-red-500/10 hover:text-red-300">
              <LogOut size={20} />
              <span className="font-medium" onClick={() => navigate("/login")}>Logout</span>
            </button>
          </li>

        </ul>
      </div>

    </aside>
  );
};

export default Sidebar;