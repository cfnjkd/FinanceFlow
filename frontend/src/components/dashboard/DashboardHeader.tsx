import { CalendarDays } from "lucide-react";

export default function DashboardHeader() {
  const today = new Date().toLocaleDateString("en-CA", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="flex items-center justify-between mb-8">
      <div>
        <h1 className="text-4xl font-bold text-white">
          Financial Dashboard
        </h1>

        <p className="text-slate-400 mt-2">
          Track your money and stay in control.
        </p>
      </div>

      <div className="bg-[#111827] border border-slate-800 rounded-xl px-5 py-3 flex items-center gap-3">
        <CalendarDays className="text-blue-400" size={20} />
        <span className="text-slate-300">{today}</span>
      </div>
    </div>
  );
}