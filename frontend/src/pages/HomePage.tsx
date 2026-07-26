import { useEffect, useMemo, useState } from "react";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  PiggyBank,
} from "lucide-react";

import { getTransactions } from "../api/client";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import StatCard from "../components/dashboard/StatCard";
import ExpenseChart from "../components/charts/ExpensePieChart";

type Transaction = {
  id: string;
  title: string;
  amount: number;
  category: string;
  transaction_type: string;
  created_at: string;
};

type TimeRange =
  | "today"
  | "7days"
  | "30days"
  | "thisMonth"
  | "lastMonth"
  | "3months"
  | "thisYear"
  | "all";

export function HomePage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [timeRange, setTimeRange] =
    useState<TimeRange>("all");

  function loadTransactions() {
    setLoading(true);

    getTransactions()
      .then((data) =>
        setTransactions(data as Transaction[])
      )
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadTransactions();
  }, []);

  const rangeTransactions = useMemo(() => {
    if (timeRange === "all") return transactions;

    const now = new Date();

    return transactions.filter((transaction) => {
      const date = new Date(transaction.created_at);

      switch (timeRange) {
        case "today":
          return (
            date.toDateString() ===
            now.toDateString()
          );

        case "7days":
          return (
            now.getTime() - date.getTime() <=
            7 * 24 * 60 * 60 * 1000
          );

        case "30days":
          return (
            now.getTime() - date.getTime() <=
            30 * 24 * 60 * 60 * 1000
          );

        case "thisMonth":
          return (
            date.getMonth() === now.getMonth() &&
            date.getFullYear() ===
              now.getFullYear()
          );

        case "lastMonth": {
          const lastMonth = new Date(
            now.getFullYear(),
            now.getMonth() - 1,
            1
          );

          return (
            date.getMonth() ===
              lastMonth.getMonth() &&
            date.getFullYear() ===
              lastMonth.getFullYear()
          );
        }

        case "3months":
          return (
            now.getTime() - date.getTime() <=
            90 * 24 * 60 * 60 * 1000
          );

        case "thisYear":
          return (
            date.getFullYear() ===
            now.getFullYear()
          );

        default:
          return true;
      }
    });
  }, [transactions, timeRange]);

  const filteredTransactions =
    rangeTransactions.filter((transaction) => {
      const search = searchTerm.toLowerCase();

      return (
        transaction.title
          .toLowerCase()
          .includes(search) ||
        transaction.category
          .toLowerCase()
          .includes(search) ||
        transaction.transaction_type
          .toLowerCase()
          .includes(search)
      );
    });

  const totalIncome = filteredTransactions
    .filter(
      (t) => t.transaction_type === "income"
    )
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = filteredTransactions
    .filter(
      (t) => t.transaction_type === "expense"
    )
    .reduce((sum, t) => sum + t.amount, 0);

  const balance =
    totalIncome - totalExpenses;

  const savings =
    balance > 0 ? balance : 0;

  const savingsRate =
    totalIncome > 0
      ? Math.round(
          (savings / totalIncome) * 100
        )
      : 0;

  const expenseRate =
    totalIncome > 0
      ? Math.round(
          (totalExpenses / totalIncome) * 100
        )
      : 0;

  const periodLabel: Record<
    TimeRange,
    string
  > = {
    today: "Today",
    "7days": "Last 7 Days",
    "30days": "Last 30 Days",
    thisMonth: "This Month",
    lastMonth: "Last Month",
    "3months": "Last 3 Months",
    thisYear: "This Year",
    all: "All Time",
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B1120] flex items-center justify-center">
        <div className="text-lg text-slate-400">
          Loading dashboard...
        </div>
      </div>
    );
  }

return (
  <div className="min-h-screen bg-[#0B1120]">
    <Sidebar />

    <div className="ml-72">
      <Navbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <main className="space-y-8 p-8">
        <DashboardHeader />

        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-white">
              Dashboard
            </h2>

            <p className="mt-1 text-slate-400">
              Track your finances and monitor your spending.
            </p>
          </div>

          <select
            value={timeRange}
            onChange={(e) =>
              setTimeRange(
                e.target.value as TimeRange
              )
            }
            className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-white outline-none"
          >
            <option value="today">Today</option>
            <option value="7days">Last 7 Days</option>
            <option value="30days">Last 30 Days</option>
            <option value="thisMonth">This Month</option>
            <option value="lastMonth">Last Month</option>
            <option value="3months">Last 3 Months</option>
            <option value="thisYear">This Year</option>
            <option value="all">All Time</option>
          </select>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Balance"
            value={`$${balance.toFixed(2)}`}
            change=""
            period={periodLabel[timeRange]}
            positive={balance >= 0}
            icon={<Wallet size={22} />}
          />

          <StatCard
            title="Income"
            value={`$${totalIncome.toFixed(2)}`}
            change=""
            period={periodLabel[timeRange]}
            positive={true}
            icon={<TrendingUp size={22} />}
          />

          <StatCard
            title="Expenses"
            value={`$${totalExpenses.toFixed(2)}`}
            change=""
            period={periodLabel[timeRange]}
            positive={false}
            icon={<TrendingDown size={22} />}
          />

          <StatCard
            title="Savings"
            value={`$${savings.toFixed(2)}`}
            change=""
            period={periodLabel[timeRange]}
            positive={savings >= 0}
            icon={<PiggyBank size={22} />}
          />
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6 shadow-lg lg:col-span-2">
            <ExpenseChart
              transactions={filteredTransactions}
            />
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6 shadow-lg">
            <h2 className="mb-5 text-xl font-semibold text-white">
              Financial Health
            </h2>

            <div className="space-y-5">
              <div>
                <div className="mb-2 flex justify-between text-sm text-slate-300">
                  <span>Savings Rate</span>
                  <span>{savingsRate}%</span>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all"
                    style={{
                      width: `${Math.min(
                        savingsRate,
                        100
                      )}%`,
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between text-sm text-slate-300">
                  <span>Expense Ratio</span>
                  <span>{expenseRate}%</span>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-red-500 transition-all"
                    style={{
                      width: `${Math.min(
                        expenseRate,
                        100
                      )}%`,
                    }}
                  />
                </div>
              </div>

              <div className="rounded-xl bg-slate-900 p-4">
                <p className="text-sm text-slate-400">
                  Quick Summary
                </p>

                <p className="mt-3 text-white">
                  You have spent{" "}
                  <span className="font-semibold text-red-400">
                    ${totalExpenses.toFixed(2)}
                  </span>{" "}
                  while earning{" "}
                  <span className="font-semibold text-emerald-400">
                    ${totalIncome.toFixed(2)}
                  </span>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>

<div className="grid gap-8 lg:grid-cols-2">
  {/* Top Spending */}
  <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6 shadow-lg">
    <div className="mb-6 flex items-center justify-between">
      <h2 className="text-xl font-semibold text-white">
        Top Spending
      </h2>

      <span className="rounded-full bg-red-500/10 px-3 py-1 text-sm font-medium text-red-400">
        Highest Expenses
      </span>
    </div>

    <div className="space-y-4">
      {filteredTransactions
        .filter(
          (t) => t.transaction_type === "expense"
        )
        .sort((a, b) => b.amount - a.amount)
        .slice(0, 5)
        .map((transaction) => (
          <div
            key={transaction.id}
            className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900 p-4 transition hover:border-blue-500"
          >
            <div>
              <h3 className="font-medium text-white">
                {transaction.title}
              </h3>

              <p className="mt-1 text-sm text-slate-400">
                {transaction.category}
              </p>
            </div>

            <span className="text-lg font-bold text-red-400">
              -${transaction.amount.toFixed(2)}
            </span>
          </div>
        ))}

      {filteredTransactions.filter(
        (t) => t.transaction_type === "expense"
      ).length === 0 && (
        <div className="rounded-xl border border-dashed border-slate-700 py-10 text-center text-slate-500">
          No expenses found.
        </div>
      )}
    </div>
  </div>

  {/* AI Insights */}
  <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6 shadow-lg">
    <h2 className="mb-6 text-xl font-semibold text-white">
      AI Financial Insights
    </h2>

    <div className="space-y-5">
      <div className="rounded-xl bg-slate-900 p-5">
        <h3 className="font-semibold text-white">
          Current Balance
        </h3>

        <p className="mt-2 text-slate-400">
          {balance >= 0
            ? "Your finances are healthy with a positive balance."
            : "Your expenses currently exceed your income."}
        </p>
      </div>

      <div className="rounded-xl bg-slate-900 p-5">
        <h3 className="font-semibold text-white">
          Savings Rate
        </h3>

        <p className="mt-2 text-slate-400">
          You're currently saving{" "}
          <span className="font-semibold text-emerald-400">
            {savingsRate}%
          </span>{" "}
          of your income.
        </p>
      </div>

      <div className="rounded-xl bg-slate-900 p-5">
        <h3 className="font-semibold text-white">
          Spending Analysis
        </h3>

        <p className="mt-2 text-slate-400">
          {expenseRate > 70
            ? "High spending detected. Try lowering discretionary expenses."
            : expenseRate > 40
            ? "Your spending is balanced. Continue monitoring monthly trends."
            : "Excellent financial discipline. Keep maintaining your current habits."}
        </p>
      </div>

      <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-5">
        <h3 className="font-semibold text-emerald-300">
          Recommendation
        </h3>

        <p className="mt-2 text-sm leading-6 text-emerald-100">
          As you add more transactions, FinanceFlow will provide more accurate
          insights, spending trends, and budgeting recommendations.
        </p>
      </div>
    </div>
  </div>
</div>

      </main>
    </div>
  </div>
);

}

export default HomePage;