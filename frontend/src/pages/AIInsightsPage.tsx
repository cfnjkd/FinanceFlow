import { useEffect, useMemo, useState } from "react";
import { Sidebar } from "../components/layout/Sidebar";
import { Navbar } from "../components/layout/Navbar";

import { getTransactions } from "../api/client";

import {
  Brain,
  Sparkles,
  TrendingUp,
  TrendingDown,
  PiggyBank,
  TriangleAlert,
  Lightbulb,
  ArrowUpRight,
} from "lucide-react";

type Transaction = {
  id: string;
  title: string;
  amount: number;
  category: string;
  transaction_type: string;
  created_at: string;
};

type Insight = {
  title: string;
  description: string;
};

export function AIInsightsPage() {
  const [searchTerm, setSearchTerm] =
    useState("");

  const [transactions, setTransactions] =
    useState<Transaction[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [generating, setGenerating] =
    useState(false);

  const [showAnalysis, setShowAnalysis] =
    useState(false);

  const [recommendations, setRecommendations] =
    useState<Insight[]>([]);

  const [alerts, setAlerts] =
    useState<Insight[]>([]);

  async function loadTransactions() {
    setLoading(true);

    try {
      const data =
        (await getTransactions()) as Transaction[];

      setTransactions(data);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTransactions();
  }, []);

  const incomeTransactions = useMemo(
    () =>
      transactions.filter(
        (transaction) =>
          transaction.transaction_type ===
          "income"
      ),
    [transactions]
  );

  const expenseTransactions = useMemo(
    () =>
      transactions.filter(
        (transaction) =>
          transaction.transaction_type ===
          "expense"
      ),
    [transactions]
  );

  const totalIncome = useMemo(
    () =>
      incomeTransactions.reduce(
        (sum, transaction) =>
          sum + transaction.amount,
        0
      ),
    [incomeTransactions]
  );

  const totalExpenses = useMemo(
    () =>
      expenseTransactions.reduce(
        (sum, transaction) =>
          sum + transaction.amount,
        0
      ),
    [expenseTransactions]
  );

  const netSavings =
    totalIncome - totalExpenses;

  const savingsRate =
    totalIncome > 0
      ? (netSavings / totalIncome) * 100
      : 0;

  const spendingRate =
    totalIncome > 0
      ? (totalExpenses / totalIncome) * 100
      : 0;

  const monthlyGoal = Math.max(
    0,
    Math.min(
      savingsRate,
      100
    )
  );

  const aiScore = Math.max(
    0,
    Math.min(
      Math.round(
        100 -
          spendingRate * 0.4 +
          savingsRate * 0.6
      ),
      100
    )
  );

  const categoryTotals = useMemo(() => {
    const totals: Record<
      string,
      number
    > = {};

    expenseTransactions.forEach(
      (transaction) => {
        totals[transaction.category] =
          (totals[
            transaction.category
          ] ?? 0) +
          transaction.amount;
      }
    );

    return totals;
  }, [expenseTransactions]);

  const topCategory = useMemo(() => {
    const entries =
      Object.entries(categoryTotals);

    if (!entries.length) {
      return null;
    }

    return entries.sort(
      (a, b) => b[1] - a[1]
    )[0];
  }, [categoryTotals]);
  function generateReport() {
    setGenerating(true);

    setTimeout(() => {
      const newRecommendations: Insight[] = [];
      const newAlerts: Insight[] = [];

      if (transactions.length === 0) {
        newAlerts.push({
          title: "No Transactions",
          description:
            "Add transactions to receive personalized financial insights.",
        });
      }

      if (topCategory) {
        newRecommendations.push({
          title: "Highest Spending Category",
          description: `${topCategory[0]} is your highest spending category at $${topCategory[1].toFixed(
            2
          )}.`,
        });
      }

      if (totalIncome > 0) {
        newRecommendations.push({
          title: "Savings Rate",
          description: `You're currently saving ${savingsRate.toFixed(
            1
          )}% of your income.`,
        });
      }

      if (expenseTransactions.length > 0) {
        const largestExpense = expenseTransactions.reduce((largest, current) =>
          current.amount > largest.amount ? current : largest
        );

        newRecommendations.push({
          title: "Largest Expense",
          description: `${largestExpense.title} was your largest purchase at $${largestExpense.amount.toFixed(
            2
          )}.`,
        });
      }

      if (totalExpenses > totalIncome && totalIncome > 0) {
        newAlerts.push({
          title: "Overspending",
          description:
            "Your expenses currently exceed your income.",
        });
      }

      if (
        topCategory &&
        totalExpenses > 0 &&
        (topCategory[1] / totalExpenses) * 100 > 40
      ) {
        newAlerts.push({
          title: "Category Warning",
          description: `${topCategory[0]} accounts for ${(
            (topCategory[1] / totalExpenses) *
            100
          ).toFixed(1)}% of your total spending.`,
        });
      }

      if (netSavings < 0) {
        newAlerts.push({
          title: "Negative Savings",
          description:
            "You're spending more than you're earning.",
        });
      }

      if (newRecommendations.length === 0) {
        newRecommendations.push({
          title: "Great Start",
          description:
            "Continue tracking your finances to unlock deeper insights.",
        });
      }

      setRecommendations(newRecommendations);
      setAlerts(newAlerts);

      setGenerating(false);
    }, 800);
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
                AI Insights
              </h1>

              <p className="mt-2 text-slate-400">
                Smart financial insights generated from your
                real transaction history.
              </p>
            </div>

            <button
              onClick={generateReport}
              disabled={generating || loading}
              className="flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-white transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Sparkles size={18} />

              {generating
                ? "Generating..."
                : "Generate Report"}
            </button>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

            <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">
                    AI Score
                  </p>

                  <h2 className="mt-2 text-3xl font-bold text-cyan-400">
                    {aiScore}
                  </h2>
                </div>

                <Brain
                  className="text-cyan-400"
                  size={24}
                />
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">
                    Savings Rate
                  </p>

                  <h2 className="mt-2 text-3xl font-bold text-emerald-400">
                    {savingsRate.toFixed(1)}%
                  </h2>
                </div>

                <TrendingUp
                  className="text-emerald-400"
                  size={24}
                />
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">
                    Spending Rate
                  </p>

                  <h2 className="mt-2 text-3xl font-bold text-red-400">
                    {spendingRate.toFixed(1)}%
                  </h2>
                </div>

                <TrendingDown
                  className="text-red-400"
                  size={24}
                />
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">
                    Monthly Goal
                  </p>

                  <h2 className="mt-2 text-3xl font-bold text-yellow-400">
                    {monthlyGoal.toFixed(1)}%
                  </h2>
                </div>

                <PiggyBank
                  className="text-yellow-400"
                  size={24}
                />
              </div>
            </div>

          </div>
          <div className="grid gap-6 lg:grid-cols-2">

            <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6">
              <div className="mb-5 flex items-center gap-3">
                <Lightbulb className="text-yellow-400" />

                <h2 className="text-xl font-semibold text-white">
                  Recommendations
                </h2>
              </div>

              <div className="space-y-4">

                {recommendations.length === 0 ? (

                  <div className="rounded-xl bg-[#0B1120] p-5 text-center">
                    <p className="text-slate-400">
                      Click <strong>Generate Report</strong> to
                      analyze your transactions.
                    </p>
                  </div>

                ) : (

                  recommendations.map((recommendation) => (
                    <div
                      key={recommendation.title}
                      className="rounded-xl bg-[#0B1120] p-4"
                    >
                      <h3 className="font-semibold text-white">
                        {recommendation.title}
                      </h3>

                      <p className="mt-2 text-slate-300 leading-6">
                        {recommendation.description}
                      </p>
                    </div>
                  ))

                )}

              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6">

              <div className="mb-5 flex items-center gap-3">
                <TriangleAlert className="text-red-400" />

                <h2 className="text-xl font-semibold text-white">
                  Alerts
                </h2>
              </div>

              <div className="space-y-4">

                {alerts.length === 0 ? (

                  <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4">
                    <p className="text-emerald-300">
                      No financial alerts detected.
                    </p>
                  </div>

                ) : (

                  alerts.map((alert) => (
                    <div
                      key={alert.title}
                      className="rounded-xl border border-red-500/30 bg-red-500/10 p-4"
                    >
                      <h3 className="font-semibold text-red-300">
                        {alert.title}
                      </h3>

                      <p className="mt-2 text-red-200 leading-6">
                        {alert.description}
                      </p>
                    </div>
                  ))

                )}

              </div>
            </div>

          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#111827] p-8">

            <div className="mb-6 flex items-center gap-3">
              <Brain className="text-cyan-400" />

              <h2 className="text-2xl font-semibold text-white">
                Monthly AI Report
              </h2>
            </div>

            <div className="space-y-5 leading-7 text-slate-300">

              {transactions.length === 0 ? (

                <p>
                  Start adding transactions to receive a personalized
                  AI financial report.
                </p>

              ) : (

                <>
                  <p>
                    Based on <strong>{transactions.length}</strong>{" "}
                    recorded transactions, your total income is{" "}
                    <strong>
                      ${totalIncome.toFixed(2)}
                    </strong>{" "}
                    while your total expenses are{" "}
                    <strong>
                      ${totalExpenses.toFixed(2)}
                    </strong>.
                  </p>

                  <p>
                    Your current net savings are{" "}
                    <strong>
                      ${netSavings.toFixed(2)}
                    </strong>{" "}
                    with a savings rate of{" "}
                    <strong>
                      {savingsRate.toFixed(1)}%
                    </strong>.
                  </p>

                  {topCategory && (
                    <p>
                      Your highest spending category is{" "}
                      <strong>{topCategory[0]}</strong>, accounting
                      for{" "}
                      <strong>
                        ${topCategory[1].toFixed(2)}
                      </strong>{" "}
                      in expenses.
                    </p>
                  )}

                  <p>
                    Overall, your financial health score is{" "}
                    <strong>{aiScore}/100</strong>. Continue tracking
                    your finances regularly to improve future
                    recommendations and long-term spending habits.
                  </p>
                </>

              )}

              <button
                onClick={() => setShowAnalysis(true)}
                className="mt-4 flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-white transition hover:bg-cyan-400"
              >
                <ArrowUpRight size={18} />
                View Detailed AI Analysis
              </button>

            </div>
          </div>

          {showAnalysis && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6">

              <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-[#111827] p-8">

                <div className="mb-8 flex items-center justify-between">

                  <div>
                    <h2 className="text-3xl font-bold text-white">
                      Detailed AI Analysis
                    </h2>

                    <p className="mt-2 text-slate-400">
                      Generated from your current transaction history.
                    </p>
                  </div>

                  <button
                    onClick={() => setShowAnalysis(false)}
                    className="rounded-lg bg-slate-700 px-4 py-2 text-white hover:bg-slate-600"
                  >
                    Close
                  </button>

                </div>

                <div className="grid gap-5 md:grid-cols-2">

                  <div className="rounded-xl bg-[#0B1120] p-5">
                    <p className="text-slate-400">
                      Total Transactions
                    </p>

                    <h3 className="mt-2 text-3xl font-bold text-white">
                      {transactions.length}
                    </h3>
                  </div>

                  <div className="rounded-xl bg-[#0B1120] p-5">
                    <p className="text-slate-400">
                      Financial Health
                    </p>

                    <h3 className="mt-2 text-3xl font-bold text-cyan-400">
                      {aiScore}/100
                    </h3>
                  </div>

                  <div className="rounded-xl bg-[#0B1120] p-5">
                    <p className="text-slate-400">
                      Total Income
                    </p>

                    <h3 className="mt-2 text-3xl font-bold text-emerald-400">
                      ${totalIncome.toFixed(2)}
                    </h3>
                  </div>

                  <div className="rounded-xl bg-[#0B1120] p-5">
                    <p className="text-slate-400">
                      Total Expenses
                    </p>

                    <h3 className="mt-2 text-3xl font-bold text-red-400">
                      ${totalExpenses.toFixed(2)}
                    </h3>
                  </div>

                  <div className="rounded-xl bg-[#0B1120] p-5">
                    <p className="text-slate-400">
                      Net Savings
                    </p>

                    <h3 className="mt-2 text-3xl font-bold text-yellow-400">
                      ${netSavings.toFixed(2)}
                    </h3>
                  </div>

                  <div className="rounded-xl bg-[#0B1120] p-5">
                    <p className="text-slate-400">
                      Highest Spending Category
                    </p>

                    <h3 className="mt-2 text-2xl font-bold text-white">
                      {topCategory
                        ? topCategory[0]
                        : "N/A"}
                    </h3>

                    {topCategory && (
                      <p className="mt-2 text-slate-400">
                        ${topCategory[1].toFixed(2)}
                      </p>
                    )}
                  </div>

                </div>

              </div>

            </div>
          )}

        </main>
      </div>
    </div>
  );
}

export default AIInsightsPage;