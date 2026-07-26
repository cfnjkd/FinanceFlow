import { useState } from "react";
import { Sidebar } from "../components/layout/Sidebar";
import { Navbar } from "../components/layout/Navbar";

import {
  Target,
  AlertTriangle,
  CheckCircle2,
  Wallet,
  TrendingUp,
} from "lucide-react";

type Budget = {
  id: number;
  category: string;
  spent: number;
  budget: number;
};

export function BudgetsPage() {
  const [searchTerm, setSearchTerm] =
    useState("");

  const [budgets] = useState<Budget[]>([
    {
      id: 1,
      category: "Food & Dining",
      spent: 320,
      budget: 500,
    },
    {
      id: 2,
      category: "Transportation",
      spent: 140,
      budget: 300,
    },
    {
      id: 3,
      category: "Shopping",
      spent: 430,
      budget: 400,
    },
    {
      id: 4,
      category: "Entertainment",
      spent: 110,
      budget: 250,
    },
  ]);

  const totalBudget = budgets.reduce(
    (sum, budget) => sum + budget.budget,
    0
  );

  const totalSpent = budgets.reduce(
    (sum, budget) => sum + budget.spent,
    0
  );

  const remaining =
    totalBudget - totalSpent;

  const onTrack = budgets.filter(
    (budget) => budget.spent <= budget.budget
  ).length;

  const overBudget = budgets.filter(
    (budget) => budget.spent > budget.budget
  ).length;

  return (
    <div className="min-h-screen bg-[#0B1120]">
      <Sidebar />

      <div className="ml-72">
        <Navbar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        <main className="space-y-8 p-8">
          <div>
            <h1 className="text-4xl font-bold text-white">
              Budgets
            </h1>

            <p className="mt-2 text-slate-400">
              Track monthly spending goals and stay in control of your finances.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">
                    Active Budgets
                  </p>

                  <h2 className="mt-2 text-3xl font-bold text-white">
                    {budgets.length}
                  </h2>
                </div>

                <Target
                  className="text-cyan-400"
                  size={24}
                />
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">
                    Budget Remaining
                  </p>

                  <h2 className="mt-2 text-3xl font-bold text-emerald-400">
                    ${remaining.toFixed(2)}
                  </h2>
                </div>

                <Wallet
                  className="text-emerald-400"
                  size={24}
                />
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">
                    On Track
                  </p>

                  <h2 className="mt-2 text-3xl font-bold text-blue-400">
                    {onTrack}
                  </h2>
                </div>

                <CheckCircle2
                  className="text-blue-400"
                  size={24}
                />
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">
                    Over Budget
                  </p>

                  <h2 className="mt-2 text-3xl font-bold text-red-400">
                    {overBudget}
                  </h2>
                </div>

                <AlertTriangle
                  className="text-red-400"
                  size={24}
                />
              </div>
            </div>
          </div> 
          <div className="grid gap-6 lg:grid-cols-2">
            {budgets.map((budget) => {
              const progress = Math.min(
                (budget.spent / budget.budget) * 100,
                100
              );

              const color =
                progress >= 100
                  ? "bg-red-500"
                  : progress >= 80
                  ? "bg-yellow-500"
                  : "bg-emerald-500";

              return (
                <div
                  key={budget.id}
                  className="rounded-2xl border border-slate-800 bg-[#111827] p-6"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <h2 className="text-xl font-semibold text-white">
                        {budget.category}
                      </h2>

                      <p className="mt-1 text-sm text-slate-400">
                        ${budget.spent.toFixed(2)} of $
                        {budget.budget.toFixed(2)}
                      </p>
                    </div>

                    <TrendingUp
                      className="text-cyan-400"
                      size={22}
                    />
                  </div>

                  <div className="mb-3 h-3 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className={`h-full ${color} transition-all duration-700`}
                      style={{
                        width: `${progress}%`,
                      }}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-400">
                      {progress.toFixed(0)}% Used
                    </span>

                    <span
                      className={`text-sm font-medium ${
                        progress >= 100
                          ? "text-red-400"
                          : progress >= 80
                          ? "text-yellow-400"
                          : "text-emerald-400"
                      }`}
                    >
                      {progress >= 100
                        ? "Over Budget"
                        : progress >= 80
                        ? "Almost There"
                        : "On Track"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6">
            <h2 className="mb-6 text-2xl font-bold text-white">
              Monthly Budget Overview
            </h2>

            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-xl bg-[#0B1120] p-6">
                <p className="text-sm text-slate-400">
                  Total Budget
                </p>

                <h3 className="mt-2 text-3xl font-bold text-cyan-400">
                  ${totalBudget.toFixed(2)}
                </h3>
              </div>

              <div className="rounded-xl bg-[#0B1120] p-6">
                <p className="text-sm text-slate-400">
                  Total Spent
                </p>

                <h3 className="mt-2 text-3xl font-bold text-red-400">
                  ${totalSpent.toFixed(2)}
                </h3>
              </div>

              <div className="rounded-xl bg-[#0B1120] p-6">
                <p className="text-sm text-slate-400">
                  Remaining Budget
                </p>

                <h3 className="mt-2 text-3xl font-bold text-emerald-400">
                  ${remaining.toFixed(2)}
                </h3>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-blue-500/20 bg-blue-500/10 p-6">
            <h2 className="text-xl font-semibold text-blue-300">
              AI Budget Insight
            </h2>

            <p className="mt-4 leading-7 text-slate-300">
              {overBudget > 0
                ? `You have ${overBudget} budget${
                    overBudget > 1 ? "s" : ""
                  } over the monthly limit. Consider reducing spending in those categories.`
                : "All budgets are currently on track. Maintaining this pace will help you stay within your monthly spending goals."}
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}

export default BudgetsPage;