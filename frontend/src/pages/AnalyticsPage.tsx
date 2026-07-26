import { useEffect, useMemo, useState } from "react";
import { Sidebar } from "../components/layout/Sidebar";
import { Navbar } from "../components/layout/Navbar";
import { getTransactions } from "../api/client";

import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  DollarSign,
  PieChart,
  Calendar,
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart as RePieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

type Transaction = {
  id: string;
  title: string;
  amount: number;
  category: string;
  transaction_type: string;
  created_at: string;
};

type TimeRange =
  | "30days"
  | "thisMonth"
  | "3months"
  | "thisYear"
  | "all";

const COLORS = [
  "#3B82F6",
  "#10B981",
  "#F59E0B",
  "#EF4444",
  "#8B5CF6",
  "#06B6D4",
];

export function AnalyticsPage() {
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

  const filteredTransactions = useMemo(() => {
    if (timeRange === "all") return transactions;

    const now = new Date();

    return transactions.filter((transaction) => {
      const date = new Date(transaction.created_at);

      switch (timeRange) {
        case "30days":
          return (
            now.getTime() - date.getTime() <=
            30 * 24 * 60 * 60 * 1000
          );

        case "thisMonth":
          return (
            date.getMonth() === now.getMonth() &&
            date.getFullYear() === now.getFullYear()
          );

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

  const income = filteredTransactions
    .filter(
      (t) => t.transaction_type === "income"
    )
    .reduce((sum, t) => sum + t.amount, 0);

  const expenses = filteredTransactions
    .filter(
      (t) => t.transaction_type === "expense"
    )
    .reduce((sum, t) => sum + t.amount, 0);

  const savings = income - expenses;

  const averageTransaction =
    filteredTransactions.length > 0
      ? filteredTransactions.reduce(
          (sum, t) => sum + t.amount,
          0
        ) / filteredTransactions.length
      : 0;

  const largestExpense =
    filteredTransactions
      .filter(
        (t) => t.transaction_type === "expense"
      )
      .sort((a, b) => b.amount - a.amount)[0];

  const categoryTotals: Record<
    string,
    number
  > = {};

  filteredTransactions
    .filter(
      (t) => t.transaction_type === "expense"
    )
    .forEach((transaction) => {
      categoryTotals[transaction.category] =
        (categoryTotals[
          transaction.category
        ] || 0) + transaction.amount;
    });

  const topCategory =
    Object.entries(categoryTotals).sort(
      (a, b) => b[1] - a[1]
    )[0];

  const pieData = Object.entries(
    categoryTotals
  ).map(([name, value]) => ({
    name,
    value,
  }));

  const chartData = [
    {
      name: "Income",
      value: income,
    },
    {
      name: "Expenses",
      value: expenses,
    },
  ];
  if (loading) {
  return (
    <div className="min-h-screen bg-[#0B1120] flex items-center justify-center">
      <div className="text-lg text-slate-400">
        Loading analytics...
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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white">
              Analytics
            </h1>

            <p className="mt-2 text-slate-400">
              Analyze your spending patterns and financial trends.
            </p>
          </div>

          <select
            value={timeRange}
            onChange={(e) =>
              setTimeRange(
                e.target.value as TimeRange
              )
            }
            className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-white"
          >
            <option value="30days">
              Last 30 Days
            </option>
            <option value="thisMonth">
              This Month
            </option>
            <option value="3months">
              Last 3 Months
            </option>
            <option value="thisYear">
              This Year
            </option>
            <option value="all">
              All Time
            </option>
          </select>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6">
            <p className="text-sm text-slate-400">
              Total Income
            </p>

            <h2 className="mt-3 text-3xl font-bold text-emerald-400">
              ${income.toFixed(2)}
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6">
            <p className="text-sm text-slate-400">
              Total Expenses
            </p>

            <h2 className="mt-3 text-3xl font-bold text-red-400">
              ${expenses.toFixed(2)}
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6">
            <p className="text-sm text-slate-400">
              Net Savings
            </p>

            <h2 className="mt-3 text-3xl font-bold text-cyan-400">
              ${savings.toFixed(2)}
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6">
            <p className="text-sm text-slate-400">
              Transactions
            </p>

            <h2 className="mt-3 text-3xl font-bold text-yellow-400">
              {filteredTransactions.length}
            </h2>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">

          <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6">
            <div className="mb-6 flex items-center gap-3">
              <BarChart3
                className="text-cyan-400"
                size={22}
              />

              <h2 className="text-xl font-semibold text-white">
                Income vs Expenses
              </h2>
            </div>

            <div className="h-80">
              <ResponsiveContainer
                width="100%"
                height="100%"
              >
                <BarChart data={chartData}>
                  <CartesianGrid
                    stroke="#1e293b"
                  />

                  <XAxis
                    dataKey="name"
                    stroke="#94a3b8"
                  />

                  <YAxis
                    stroke="#94a3b8"
                  />

                  <Tooltip />

                  <Legend />

                  <Bar
                    dataKey="value"
                    fill="#3B82F6"
                    radius={[8,8,0,0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6">
            <div className="mb-6 flex items-center gap-3">
              <PieChart
                className="text-purple-400"
                size={22}
              />

              <h2 className="text-xl font-semibold text-white">
                Spending Categories
              </h2>
            </div>

            <div className="h-80">
              <ResponsiveContainer
                width="100%"
                height="100%"
              >
                <RePieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={110}
                    label
                  >
                    {pieData.map(
                      (_, index) => (
                        <Cell
                          key={index}
                          fill={
                            COLORS[
                              index %
                                COLORS.length
                            ]
                          }
                        />
                      )
                    )}
                  </Pie>

                  <Tooltip />
                </RePieChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>
        {/* Insights */}
        <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6">
          <div className="mb-6 flex items-center gap-3">
            <Calendar
              className="text-indigo-400"
              size={22}
            />

            <h2 className="text-xl font-semibold text-white">
              Analytics Insights
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-4">
            <div className="rounded-xl bg-[#0B1120] p-5">
              <p className="text-sm text-slate-400">
                Highest Spending Category
              </p>

              <h3 className="mt-2 text-lg font-semibold text-white">
                {topCategory ? topCategory[0] : "—"}
              </h3>

              {topCategory && (
                <p className="mt-2 text-red-400 font-medium">
                  ${topCategory[1].toFixed(2)}
                </p>
              )}
            </div>

            <div className="rounded-xl bg-[#0B1120] p-5">
              <p className="text-sm text-slate-400">
                Average Transaction
              </p>

              <h3 className="mt-2 text-lg font-semibold text-cyan-400">
                ${averageTransaction.toFixed(2)}
              </h3>
            </div>

            <div className="rounded-xl bg-[#0B1120] p-5">
              <p className="text-sm text-slate-400">
                Largest Expense
              </p>

              <h3 className="mt-2 text-lg font-semibold text-red-400">
                {largestExpense
                  ? `$${largestExpense.amount.toFixed(2)}`
                  : "$0.00"}
              </h3>

              {largestExpense && (
                <p className="mt-2 text-sm text-slate-400">
                  {largestExpense.title}
                </p>
              )}
            </div>

            <div className="rounded-xl bg-[#0B1120] p-5">
              <p className="text-sm text-slate-400">
                Savings Rate
              </p>

              <h3 className="mt-2 text-lg font-semibold text-emerald-400">
                {income > 0
                  ? `${Math.round(
                      (savings / income) * 100
                    )}%`
                  : "0%"}
              </h3>
            </div>
          </div>

          <div className="mt-8 rounded-xl border border-blue-500/20 bg-blue-500/10 p-5">
            <h3 className="font-semibold text-blue-300">
              AI Summary
            </h3>

            <p className="mt-3 leading-7 text-slate-300">
              {filteredTransactions.length === 0
                ? "No transactions available yet. Add transactions to unlock detailed analytics."
                : `You currently have ${filteredTransactions.length} transactions. Income is $${income.toFixed(
                    2
                  )}, expenses are $${expenses.toFixed(
                    2
                  )}, leaving net savings of $${savings.toFixed(
                    2
                  )}. ${
                    savings >= 0
                      ? "Your finances are healthy."
                      : "Your expenses exceed your income."
                  }`}
            </p>
          </div>
        </div>
      </main>
    </div>
  </div>
);
}

export default AnalyticsPage;