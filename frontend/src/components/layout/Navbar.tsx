import { Bell, Search } from "lucide-react";

type NavbarProps = {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
};

export function Navbar({
  searchTerm,
  setSearchTerm,
}: NavbarProps) {
  return (
    <header className="h-20 bg-[#111827] border-b border-slate-800 flex items-center justify-between px-8">
      <div>
        <h1 className="text-3xl font-bold text-white">
          Dashboard
        </h1>

        <p className="text-slate-400 mt-1">
          Welcome back 👋 Here's your financial overview.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            placeholder="Search transactions..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(e.target.value)
            }
            className="bg-slate-800 border border-slate-700 rounded-xl pl-11 pr-4 py-3 text-white w-72 outline-none focus:border-blue-500"
          />
        </div>

        <button className="bg-slate-800 p-3 rounded-xl hover:bg-slate-700 transition">
          <Bell size={20} className="text-white" />
        </button>
      </div>
    </header>
  );
}

export default Navbar;