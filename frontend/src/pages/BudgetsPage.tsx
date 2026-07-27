import { useEffect, useState } from "react";
import { Sidebar } from "../components/layout/Sidebar";
import { Navbar } from "../components/layout/Navbar";

import {
  Target,
  AlertTriangle,
  CheckCircle2,
  Wallet,
  TrendingUp,
  Plus,
  Pencil,
  Trash2,
  X,
  Save,
  Sparkles,
} from "lucide-react";

import {
  getBudgets,
  createBudget,
  updateBudget,
  deleteBudget,
  type Budget,
} from "../api/client";

export function BudgetsPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [editingBudget, setEditingBudget] = useState<Budget | null>(null);
  const [categoryInput, setCategoryInput] = useState("");
  const [limitInput, setLimitInput] = useState("");
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    loadBudgets();
  }, []);

  async function loadBudgets() {
    setLoading(true);
    setError("");

    try {
      const data = await getBudgets();
      setBudgets(data);
    } catch (err) {
      console.error(err);
      setError("Failed to load budgets. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function openAddModal() {
    setEditingBudget(null);
    setCategoryInput("");
    setLimitInput("");
    setFormError("");
    setShowModal(true);
  }

  function openEditModal(budget: Budget) {
    setEditingBudget(budget);
    setCategoryInput(budget.category);
    setLimitInput(String(budget.monthly_limit));
    setFormError("");
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setEditingBudget(null);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const parsedLimit = parseFloat(limitInput);

    if (!categoryInput.trim()) {
      setFormError("Please enter a category.");
      return;
    }

    if (isNaN(parsedLimit) || parsedLimit <= 0) {
      setFormError("Please enter a valid monthly limit.");
      return;
    }

    setSaving(true);
    setFormError("");

    try {
      if (editingBudget) {
        await updateBudget(editingBudget.id, {
          category: categoryInput.trim(),
          monthly_limit: parsedLimit,
        });
      } else {
        await createBudget({
          category: categoryInput.trim(),
          monthly_limit: parsedLimit,
        });
      }

      await loadBudgets();
      closeModal();
    } catch (err) {
      console.error(err);
      setFormError("Failed to save budget. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(budget: Budget) {
    const confirmed = window.confirm(
      `Are you sure you want to delete the "${budget.category}" budget? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      await deleteBudget(budget.id);
      await loadBudgets();
    } catch (err) {
      console.error(err);
      alert("Failed to delete budget.");
    }
  }

  const totalBudget = budgets.reduce(
    (sum, b) => sum + b.monthly_limit,
    0
  );

  const totalSpent = budgets.reduce(
    (sum, b) => sum + b.amount_spent,
    0
  );

  const remaining = totalBudget - totalSpent;

  const overBudgetCount = budgets.filter(
    (b) => b.is_over_budget
  ).length;

  function generateInsights(): string[] {
    if (budgets.length === 0) {
      return [
        "You haven't set up any budgets yet. Add one to start getting personalized insights.",
      ];
    }

    const insights: string[] = [];

    budgets.forEach((b) => {
      if (b.is_over_budget) {
        insights.push(`You are over budget in ${b.category}.`);
      } else if (b.percent_used >= 80) {
        insights.push(
          `You've already used ${b.percent_used.toFixed(
            0
          )}% of your ${b.category} budget.`
        );
      }
    });

    if (remaining >= 0) {
      insights.push(
        `You still have $${remaining.toFixed(
          2
        )} remaining across all budgets.`
      );
    } else {
      insights.push(
        `You've exceeded your total budget by $${Math.abs(
          remaining
        ).toFixed(2)} this month.`
      );
    }

    return insights;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B1120] flex items-center justify-center">
        <div className="text-lg text-slate-400">Loading budgets...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B1120]">
      <Sidebar />

      <div className="ml-72">
        <Navbar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        <main className="space-y-8 p-8">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-4xl font-bold text-white">Budgets</h1>
              <p className="mt-2 text-slate-400">
                Track monthly spending goals and stay in control of your
                finances.
              </p>
            </div>

            <button
              onClick={openAddModal}
              className="flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-white transition hover:bg-cyan-400"
            >
              <Plus size={18} />
              Add Budget
            </button>
          </div>

          {error && (
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-400">
              {error}
            </div>
          )}

          {/* Summary cards */}
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-5">
            <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Active Budgets</p>
                  <h2 className="mt-2 text-3xl font-bold text-white">
                    {budgets.length}
                  </h2>
                </div>
                <Target className="text-cyan-400" size={24} />
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Total Budget</p>
                  <h2 className="mt-2 text-3xl font-bold text-cyan-400">
                    ${totalBudget.toFixed(2)}
                  </h2>
                </div>
                <Wallet className="text-cyan-400" size={24} />
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Total Spent</p>
                  <h2 className="mt-2 text-3xl font-bold text-red-400">
                    ${totalSpent.toFixed(2)}
                  </h2>
                </div>
                <TrendingUp className="text-red-400" size={24} />
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Remaining Budget</p>
                  <h2 className="mt-2 text-3xl font-bold text-emerald-400">
                    ${remaining.toFixed(2)}
                  </h2>
                </div>
                <CheckCircle2 className="text-emerald-400" size={24} />
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Over Budget</p>
                  <h2 className="mt-2 text-3xl font-bold text-red-400">
                    {overBudgetCount}
                  </h2>
                </div>
                <AlertTriangle className="text-red-400" size={24} />
              </div>
            </div>
          </div>

          {/* Budget cards */}
          {budgets.length === 0 ? (
            <div className="rounded-2xl border border-slate-800 bg-[#111827] p-10 text-center">
              <p className="text-slate-400">
                No budgets yet. Click "Add Budget" to create your first one.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 lg:grid-cols-2">
              {budgets.map((budget) => {
                const progress = Math.min(budget.percent_used, 100);

                const color = budget.is_over_budget
                  ? "bg-red-500"
                  : budget.percent_used >= 80
                  ? "bg-yellow-500"
                  : "bg-emerald-500";

                const statusText = budget.is_over_budget
                  ? "Over Budget"
                  : budget.percent_used >= 80
                  ? "Almost There"
                  : "On Track";

                const statusColor = budget.is_over_budget
                  ? "text-red-400"
                  : budget.percent_used >= 80
                  ? "text-yellow-400"
                  : "text-emerald-400";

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
                          ${budget.amount_spent.toFixed(2)} of $
                          {budget.monthly_limit.toFixed(2)}
                        </p>
                        <p className="mt-1 text-sm text-slate-500">
                          ${budget.remaining.toFixed(2)} remaining
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openEditModal(budget)}
                          className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-800 hover:text-white"
                          title="Edit budget"
                        >
                          <Pencil size={18} />
                        </button>

                        <button
                          onClick={() => handleDelete(budget)}
                          className="rounded-lg p-2 text-slate-400 transition hover:bg-red-500/10 hover:text-red-400"
                          title="Delete budget"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>

                    <div className="mb-3 h-3 overflow-hidden rounded-full bg-slate-800">
                      <div
                        className={`h-full ${color} transition-all duration-700`}
                        style={{ width: `${progress}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-400">
                        {budget.percent_used.toFixed(0)}% Used
                      </span>

                      <span className={`text-sm font-medium ${statusColor}`}>
                        {statusText}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* AI Insight */}
          <div className="rounded-2xl border border-blue-500/20 bg-blue-500/10 p-6">
            <div className="flex items-center gap-2">
              <Sparkles className="text-blue-300" size={20} />
              <h2 className="text-xl font-semibold text-blue-300">
                AI Budget Insight
              </h2>
            </div>

            <ul className="mt-4 space-y-2">
              {generateInsights().map((insight, i) => (
                <li key={i} className="leading-7 text-slate-300">
                  {insight}
                </li>
              ))}
            </ul>
          </div>
        </main>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
          <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-[#111827] p-8">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-white">
                {editingBudget ? "Edit Budget" : "Add Budget"}
              </h2>

              <button
                onClick={closeModal}
                className="rounded-lg p-1 text-slate-400 transition hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            {formError && (
              <div className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
                {formError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm text-slate-400">
                  Category
                </label>
                <input
                  value={categoryInput}
                  onChange={(e) => setCategoryInput(e.target.value)}
                  placeholder="e.g. Food & Dining"
                  className="w-full rounded-xl border border-slate-700 bg-[#0B1120] p-3 text-white outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-400">
                  Monthly Limit
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={limitInput}
                  onChange={(e) => setLimitInput(e.target.value)}
                  placeholder="500.00"
                  className="w-full rounded-xl border border-slate-700 bg-[#0B1120] p-3 text-white outline-none focus:border-cyan-500"
                />
              </div>

              <div className="flex justify-end gap-4 pt-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-xl bg-slate-700 px-5 py-3 text-white transition hover:bg-slate-600"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-white transition hover:bg-cyan-400 disabled:opacity-60"
                >
                  <Save size={18} />
                  {saving ? "Saving..." : editingBudget ? "Update" : "Add"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default BudgetsPage;