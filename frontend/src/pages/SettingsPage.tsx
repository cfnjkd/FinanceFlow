import { useEffect, useState } from "react";
import { Sidebar } from "../components/layout/Sidebar";
import { Navbar } from "../components/layout/Navbar";
import {
  User,
  Moon,
  Bell,
  Shield,
  Database,
  Download,
  Palette,
  Globe,
  Save,
} from "lucide-react";

import {
  getTransactions,
  deleteAllTransactions,
  getCurrentUser,
  updateCurrentUser,
} from "../api/client";

type Transaction = {
  id: string;
  title: string;
  amount: number;
  category: string;
  transaction_type: string;
  created_at: string;
};

export function SettingsPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [currency, setCurrency] = useState("CAD");
  const [budgetAlerts, setBudgetAlerts] = useState(true);
  const [monthlyReports, setMonthlyReports] = useState(true);
  const [aiRecommendations, setAiRecommendations] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  async function loadSettings() {
    setLoading(true);
    setError("");

    try {
      const user = await getCurrentUser();

      setFullName(user.full_name ?? "");
      setEmail(user.email ?? "");
      setCurrency(user.currency ?? "CAD");
      setBudgetAlerts(user.budget_alerts);
      setMonthlyReports(user.monthly_reports);
      setAiRecommendations(user.ai_recommendations);
    } catch (err) {
      console.error(err);
      setError("Failed to load settings. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function saveSettings() {
    setSaving(true);
    setError("");

    try {
      const updated = await updateCurrentUser({
        full_name: fullName,
        currency,
        budget_alerts: budgetAlerts,
        monthly_reports: monthlyReports,
        ai_recommendations: aiRecommendations,
      });

      setFullName(updated.full_name ?? "");
      setCurrency(updated.currency ?? "CAD");
      setBudgetAlerts(updated.budget_alerts);
      setMonthlyReports(updated.monthly_reports);
      setAiRecommendations(updated.ai_recommendations);

      setMessage("✅ Settings saved successfully!");
      setTimeout(() => setMessage(""), 2500);
    } catch (err) {
      console.error(err);
      setError("Failed to save settings. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  async function exportCSV() {
    try {
      const transactions = (await getTransactions()) as Transaction[];

      if (!transactions.length) {
        alert("No transactions available to export.");
        return;
      }

      const headers = ["Title", "Amount", "Category", "Type", "Created At"];

      const rows = transactions.map((t) => [
        t.title,
        t.amount,
        t.category,
        t.transaction_type,
        new Date(t.created_at).toLocaleString(),
      ]);

      const csv = [headers, ...rows].map((row) => row.join(",")).join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = "transactions.csv";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error(error);
      alert("Failed to export transactions.");
    }
  }

  async function handleDeleteAll() {
    const confirmed = window.confirm(
      "Are you sure you want to delete all transactions? This action cannot be undone."
    );

    if (!confirmed) return;

    try {
      await deleteAllTransactions();
      alert("All transactions deleted successfully.");
      window.location.reload();
    } catch (error) {
      console.error(error);
      alert("Failed to delete transactions.");
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B1120] flex items-center justify-center">
        <div className="text-lg text-slate-400">Loading settings...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B1120]">
      <Sidebar />

      <div className="ml-72">
        <Navbar searchTerm="" setSearchTerm={() => {}} />

        <main className="space-y-8 p-8">
          {/* Header */}
          <div>
            <h1 className="text-4xl font-bold text-white">Settings</h1>
            <p className="mt-2 text-slate-400">
              Manage your FinanceFlow preferences and account settings.
            </p>

            {message && (
              <div className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-emerald-400">
                {message}
              </div>
            )}

            {error && (
              <div className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-400">
                {error}
              </div>
            )}
          </div>

          {/* Profile */}
          <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6">
            <div className="mb-6 flex items-center gap-3">
              <User className="text-cyan-400" size={24} />
              <h2 className="text-xl font-semibold text-white">Profile</h2>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm text-slate-400">
                  Full Name
                </label>
                <input
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full rounded-xl border border-slate-700 bg-[#0B1120] p-3 text-white outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-400">
                  Email
                </label>
                <input
                  value={email}
                  readOnly
                  disabled
                  placeholder="john@email.com"
                  title="Email cannot be changed"
                  className="w-full cursor-not-allowed rounded-xl border border-slate-700 bg-[#0B1120] p-3 text-slate-400 outline-none"
                />
              </div>
            </div>
          </div>

          {/* Preferences */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Appearance */}
            <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6">
              <div className="mb-5 flex items-center gap-3">
                <Palette className="text-purple-400" />
                <h2 className="text-xl font-semibold text-white">Appearance</h2>
              </div>

              <div className="space-y-5">
                <div className="flex items-center justify-between rounded-xl bg-[#0B1120] p-4">
                  <span className="flex items-center gap-3 text-white">
                    <Moon size={20} />
                    Dark Theme
                  </span>
                  <span className="font-semibold text-cyan-400">Enabled</span>
                </div>

                <div className="rounded-xl bg-[#0B1120] p-4">
                  <div className="mb-3 flex items-center gap-3 text-white">
                    <Globe size={20} />
                    Currency
                  </div>

                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className="w-full rounded-lg border border-slate-700 bg-[#111827] p-3 text-white"
                  >
                    <option value="CAD">CAD ($)</option>
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                    <option value="GBP">GBP (£)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Notifications */}
            <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6">
              <div className="mb-5 flex items-center gap-3">
                <Bell className="text-yellow-400" />
                <h2 className="text-xl font-semibold text-white">
                  Notifications
                </h2>
              </div>

              <div className="space-y-4">
                <button
                  onClick={() => setBudgetAlerts(!budgetAlerts)}
                  className="flex w-full items-center justify-between rounded-xl bg-[#0B1120] p-4 transition hover:bg-slate-800"
                >
                  <span className="text-white">Budget Alerts</span>
                  <span
                    className={
                      budgetAlerts
                        ? "font-semibold text-emerald-400"
                        : "font-semibold text-red-400"
                    }
                  >
                    {budgetAlerts ? "ON" : "OFF"}
                  </span>
                </button>

                <button
                  onClick={() => setMonthlyReports(!monthlyReports)}
                  className="flex w-full items-center justify-between rounded-xl bg-[#0B1120] p-4 transition hover:bg-slate-800"
                >
                  <span className="text-white">Monthly Reports</span>
                  <span
                    className={
                      monthlyReports
                        ? "font-semibold text-emerald-400"
                        : "font-semibold text-red-400"
                    }
                  >
                    {monthlyReports ? "ON" : "OFF"}
                  </span>
                </button>

                <button
                  onClick={() => setAiRecommendations(!aiRecommendations)}
                  className="flex w-full items-center justify-between rounded-xl bg-[#0B1120] p-4 transition hover:bg-slate-800"
                >
                  <span className="text-white">AI Recommendations</span>
                  <span
                    className={
                      aiRecommendations
                        ? "font-semibold text-emerald-400"
                        : "font-semibold text-red-400"
                    }
                  >
                    {aiRecommendations ? "ON" : "OFF"}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Security */}
          <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6">
            <div className="mb-6 flex items-center gap-3">
              <Shield className="text-red-400" />
              <h2 className="text-xl font-semibold text-white">Security</h2>
            </div>

            <div className="space-y-4">
              <button
                disabled
                className="flex w-full items-center justify-between rounded-xl bg-[#0B1120] p-4 opacity-70"
              >
                <span className="text-white">Change Password</span>
                <span className="text-slate-400">Coming Soon</span>
              </button>

              <button
                disabled
                className="flex w-full items-center justify-between rounded-xl bg-[#0B1120] p-4 opacity-70"
              >
                <span className="text-white">Two-Factor Authentication</span>
                <span className="text-slate-400">Coming Soon</span>
              </button>
            </div>
          </div>

          {/* Data */}
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6">
              <div className="mb-5 flex items-center gap-3">
                <Database className="text-emerald-400" />
                <h2 className="text-xl font-semibold text-white">
                  Data Management
                </h2>
              </div>

              <button
                onClick={exportCSV}
                className="mb-4 flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-500 py-3 font-semibold text-white transition hover:bg-cyan-400"
              >
                <Download size={18} />
                Export CSV
              </button>

              <button
                onClick={() => setShowDeleteModal(true)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 py-3 font-semibold text-white transition hover:bg-red-500"
              >
                Delete All Transactions
              </button>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#111827] p-6">
              <div>
                <h2 className="mb-3 text-xl font-semibold text-white">
                  FinanceFlow
                </h2>
                <p className="leading-7 text-slate-400">
                  Version 1.0.0
                  <br />
                  Built with React, FastAPI & PostgreSQL.
                </p>
              </div>

              <button
                onClick={saveSettings}
                disabled={saving}
                className="mt-8 flex items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3 font-semibold text-white transition hover:bg-emerald-400 disabled:opacity-60"
              >
                <Save size={18} />
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>

          {/* Delete Modal */}
          {showDeleteModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
              <div className="w-full max-w-md rounded-2xl bg-[#111827] p-8">
                <h2 className="mb-4 text-2xl font-bold text-white">
                  Delete All Transactions
                </h2>
                <p className="mb-8 text-slate-400">
                  This action cannot be undone. All of your transactions will
                  be permanently deleted.
                </p>

                <div className="flex justify-end gap-4">
                  <button
                    onClick={() => setShowDeleteModal(false)}
                    className="rounded-xl bg-slate-700 px-5 py-3 text-white transition hover:bg-slate-600"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleDeleteAll}
                    className="rounded-xl bg-red-600 px-5 py-3 font-semibold text-white transition hover:bg-red-500"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default SettingsPage;