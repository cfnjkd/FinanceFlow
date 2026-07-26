import { Pencil, Trash2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

type Transaction = {
  id: string;
  title: string;
  amount: number;
  category: string;
  transaction_type: string;
  created_at: string;
};

type Props = {
  loading: boolean;
  transactions: Transaction[];
  handleEdit: (transaction: Transaction) => void;
  handleDelete: (id: string) => void;
};

export default function TransactionTable({
  loading,
  transactions,
  handleEdit,
  handleDelete,
}: Props) {
  if (loading) {
    return (
      <div className="bg-[#111827] border border-slate-800 rounded-2xl p-8 text-center text-slate-400">
        Loading transactions...
      </div>
    );
  }

  if (transactions.length === 0) {
    return (
      <div className="bg-[#111827] border border-slate-800 rounded-2xl p-12 text-center">
        <h2 className="text-2xl font-bold text-white">
          No transactions yet
        </h2>

        <p className="text-slate-400 mt-2">
          Add your first transaction to start tracking your finances.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-[#111827] border border-slate-800 rounded-2xl overflow-hidden shadow-lg">
      <div className="px-6 py-5 border-b border-slate-800 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">
            Recent Transactions
          </h2>

          <p className="text-sm text-slate-400 mt-1">
            Your latest financial activity.
          </p>
        </div>

        <Link
          to="/transactions"
          className="flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium transition"
        >
          View All
          <ArrowRight size={18} />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-900">
            <tr className="text-left text-slate-400 uppercase text-xs tracking-wider">
              <th className="p-5">Title</th>
              <th>Category</th>
              <th>Type</th>
              <th>Date</th>
              <th>Amount</th>
              <th className="text-right pr-6">Actions</th>
            </tr>
          </thead>

          <tbody>
            {transactions.map((transaction) => (
              <tr
                key={transaction.id}
                className="border-t border-slate-800 hover:bg-slate-900/70 transition-colors"
              >
                <td className="p-5">
                  <div className="font-semibold text-white">
                    {transaction.title}
                  </div>
                </td>

                <td className="text-slate-300 capitalize">
                  {transaction.category}
                </td>

                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      transaction.transaction_type === "income"
                        ? "bg-emerald-500/20 text-emerald-400"
                        : "bg-red-500/20 text-red-400"
                    }`}
                  >
                    {transaction.transaction_type === "income"
                      ? "Income"
                      : "Expense"}
                  </span>
                </td>

                <td className="text-slate-400">
                  {new Date(transaction.created_at).toLocaleString("en-US", {
                    timeZone: "America/Toronto",
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                    hour: "numeric",
                    minute: "2-digit",
                    hour12: true,
                  })}
                </td>

                <td
                  className={`font-bold ${
                    transaction.transaction_type === "income"
                      ? "text-emerald-400"
                      : "text-red-400"
                  }`}
                >
                  {transaction.transaction_type === "income" ? "+" : "-"}$
                  {transaction.amount.toFixed(2)}
                </td>

                <td>
                  <div className="flex justify-end gap-2 pr-5">
                    <button
                      onClick={() => handleEdit(transaction)}
                      className="p-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition"
                      title="Edit Transaction"
                    >
                      <Pencil size={16} className="text-white" />
                    </button>

                    <button
                      onClick={() => {
                        if (
                          window.confirm(
                            "Delete this transaction? This action cannot be undone."
                          )
                        ) {
                          handleDelete(transaction.id);
                        }
                      }}
                      className="p-2 rounded-lg bg-red-600 hover:bg-red-700 transition"
                      title="Delete Transaction"
                    >
                      <Trash2 size={16} className="text-white" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}