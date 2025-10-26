"use client";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Jan", value: 150 },
  { name: "Feb", value: 180 },
  { name: "Mar", value: 140 },
  { name: "Apr", value: 200 },
  { name: "Mei", value: 170 },
  { name: "Jun", value: 190 },
  { name: "Jul", value: 180 },
  { name: "Agu", value: 195 },
  { name: "Sep", value: 160 },
  { name: "Okt", value: 170 },
];

export default function TransactionChart() {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-lg font-semibold">Rp125.098.500</p>
          <p className="text-sm text-gray-500">Transaksi</p>
        </div>
        <div className="flex gap-2 text-sm bg-gray-100 p-1 rounded-lg">
          <button className="px-3 py-1 bg-white rounded-md shadow text-gray-700">Minggu</button>
          <button className="px-3 py-1 text-gray-500 hover:text-gray-700">Bulan</button>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="value" stroke="#4F46E5" strokeWidth={2} dot={{ r: 4 }} fill="rgba(79,70,229,0.1)" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
