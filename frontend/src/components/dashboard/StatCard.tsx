import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type StatCardProps = {
  title: string;
  value: string;
  change?: string;
  period?: string;
  positive?: boolean;
  icon: ReactNode;
};

export function StatCard({
  title,
  value,
  change = "",
  period = "Selected Period",
  positive = true,
  icon,
}: StatCardProps) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6 shadow-xl transition-all duration-300 hover:border-blue-500">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-400">{title}</p>

          <h2 className="mt-3 text-3xl font-bold text-white">
            {value}
          </h2>
        </div>

        <div className="rounded-xl bg-slate-800 p-3">
          {icon}
        </div>
      </div>

      <div className="mt-6 flex items-center gap-2">
        {positive ? (
          <ArrowUpRight
            size={18}
            className="text-emerald-400"
          />
        ) : (
          <ArrowDownRight
            size={18}
            className="text-red-400"
          />
        )}

        {change && (
          <span
            className={`font-medium ${
              positive
                ? "text-emerald-400"
                : "text-red-400"
            }`}
          >
            {change}
          </span>
        )}

        <span className="text-sm text-slate-500">
          {period}
        </span>
      </div>
    </div>
  );
}

export default StatCard;