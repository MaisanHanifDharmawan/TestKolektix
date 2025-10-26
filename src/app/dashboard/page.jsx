"use client";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import StatCard from "../components/StatCard";
import TransactionChart from "../components/TransactionChart";
import SalesTargetCard from "../components/SalesTargetCard";
import { Calendar, Ticket, CreditCard, Wallet } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-[#F9FAFB] text-gray-800">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <Header title="Dashboard" />

        {/* Content */}
        <main className="flex-1 p-6 space-y-6">
          {/* Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <StatCard icon={<Calendar className="text-indigo-600" />} title="Event Aktif" value="2" />
            <StatCard icon={<Ticket className="text-purple-600" />} title="Total Tiket Terjual" value="200.000" />
            <StatCard icon={<CreditCard className="text-red-600" />} title="Total Transaksi" value="103.567" />
            <StatCard icon={<Wallet className="text-green-600" />} title="Total Pendapatan" value="Rp200.000.000" />
          </div>

          {/* Chart & Sales */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="col-span-2 bg-white rounded-2xl p-6 shadow-sm">
              <TransactionChart />
            </div>
            <SalesTargetCard />
          </div>
        </main>
      </div>
    </div>
  );
}
