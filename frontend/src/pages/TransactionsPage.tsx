import { Sidebar } from "../components/layout/Sidebar";
import { Navbar } from "../components/layout/Navbar";
import TransactionManager from "../components/transactions/TransactionManager";

export function TransactionsPage() {
  return (
    <div className="min-h-screen bg-[#0B1120]">
      <Sidebar />

      <div className="ml-72">
        <Navbar searchTerm="" setSearchTerm={() => {}} />

        <main className="p-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-white">
              Transactions
            </h1>

            <p className="mt-2 text-slate-400 max-w-2xl">
              View, search, edit, and organize all of your financial
              transactions in one place.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6 shadow-lg">
            <TransactionManager />
          </div>
        </main>
      </div>
    </div>
  );
}

export default TransactionsPage;