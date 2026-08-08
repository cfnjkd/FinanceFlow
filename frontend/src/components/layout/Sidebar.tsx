import {
  LayoutDashboard,
  CreditCard,
  BarChart3,
  Target,
  Sparkles,
  Settings,
  LogOut,
  Wallet,
} from "lucide-react";

import { useNavigate, useLocation } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

const menuItems = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    path: "/",
  },
  {
    name: "Transactions",
    icon: CreditCard,
    path: "/transactions",
  },
  {
    name: "Analytics",
    icon: BarChart3,
    path: "/analytics",
  },
  {
    name: "Budgets",
    icon: Target,
    path: "/budgets",
  },
  {
    name: "AI Insights",
    icon: Sparkles,
    path: "/ai-insights",
  },
  {
    name: "Settings",
    icon: Settings,
    path: "/settings",
  },
];

export function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, loading, clearUser } = useAuth();

  const handleLogout = () => {
    localStorage.removeItem("token");
    clearUser();
    navigate("/login");
  };

  const displayName = loading
    ? "Loading..."
    : user?.full_name?.trim() ||
      user?.username?.trim() ||
      user?.email?.split("@")[0] ||
      "User";

  return (
    <aside className="w-72 h-screen bg-[#111827] border-r border-slate-800 flex flex-col justify-between fixed left-0 top-0">
      <div>
        <div className="px-8 py-8">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-3 rounded-xl">
              <Wallet size={26} className="text-white" />
            </div>

            <div>
              <h1 className="text-white text-2xl font-bold">
                FinanceFlow
              </h1>

              <p className="text-slate-400 text-sm">
                Personal Finance
              </p>
            </div>
          </div>
        </div>

        <nav className="mt-8 px-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.path;

            return (
              <button
                key={item.name}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-4 px-5 py-4 rounded-xl mb-2 transition-all ${
                  active
                    ? "bg-blue-600 text-white"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <Icon size={22} />
                <span className="font-medium">
                  {item.name}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="p-6 border-t border-slate-800">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-white font-semibold">
              {displayName}
            </h3>

            <p className="text-slate-400 text-sm">
              Welcome back
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="text-slate-400 hover:text-red-400 transition"
          >
            <LogOut size={22} />
          </button>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;