import { useEffect, useMemo, useState } from "react";
import {
  createTransaction,
  deleteTransaction,
  getTransactions,
  updateTransaction,
} from "../../api/client";

import TransactionTable from "./TransactionTable";
import TransactionForm from "./TransactionForm";

type Transaction = {
  id: string;
  title: string;
  amount: number;
  category: string;
  transaction_type: string;
  created_at: string;
};

type Props = {
  showForm?: boolean;
};

export default function TransactionManager({
  showForm = true,
}: Props) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");

  const [editingId, setEditingId] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [transactionType, setTransactionType] =
    useState("expense");

  function loadTransactions() {
    setLoading(true);

    getTransactions()
  .then((data) => {
    console.log("Transactions:", data);

    setTransactions(data as Transaction[]);
  })
  .finally(() => setLoading(false)); 
  }

  useEffect(() => {
    loadTransactions();
  }, []);

  function clearForm() {
    setEditingId(null);
    setTitle("");
    setAmount("");
    setCategory("");
    setTransactionType("expense");
  }

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    const transaction = {
      title,
      amount: Number(amount),
      category,
      transaction_type: transactionType,
    };

    if (editingId) {
      await updateTransaction(
        editingId,
        transaction
      );
    } else {
      await createTransaction(transaction);
    }

    clearForm();
    loadTransactions();
  }

  function handleEdit(
    transaction: Transaction
  ) {
    setEditingId(transaction.id);
    setTitle(transaction.title);
    setAmount(
      transaction.amount.toString()
    );
    setCategory(transaction.category);
    setTransactionType(
      transaction.transaction_type
    );

    requestAnimationFrame(() => {
      document
        .getElementById("add-transaction-form")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    });
  }

  async function handleDelete(id: string) {
    await deleteTransaction(id);

    if (editingId === id) {
      clearForm();
    }

    loadTransactions();
  }

  const filteredTransactions = useMemo(() => {
    const search = searchTerm.toLowerCase();

    return transactions.filter(
      (transaction) =>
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
  }, [transactions, searchTerm]);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-white">
            Transactions
          </h2>

          <p className="text-slate-400 mt-1">
            View, search and manage every
            transaction.
          </p>
        </div>

        <input
          type="text"
          placeholder="Search transactions..."
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm(e.target.value)
          }
          className="bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white w-80 outline-none focus:border-blue-500"
        />
      </div>

      <TransactionTable
        loading={loading}
        transactions={filteredTransactions}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
      />

      {showForm && (
        <div
          id="add-transaction-form"
          className="mt-8"
        >
          <TransactionForm
            editingId={editingId}
            title={title}
            amount={amount}
            category={category}
            transactionType={transactionType}
            setTitle={setTitle}
            setAmount={setAmount}
            setCategory={setCategory}
            setTransactionType={
              setTransactionType
            }
            handleSubmit={handleSubmit}
            clearForm={clearForm}
          />
        </div>
      )}
    </div>
  );
}