"use client";
import { PieChart, Pie, Cell } from "recharts";

export default function SalesTargetCard() {
  const total = 10000;
  const sold = 8500;
  const remaining = total - sold;
  const percentage = (sold / total) * 100;

  const data = [
    { name: "Terjual", value: sold },
    { name: "Sisa", value: remaining },
  ];

  const COLORS = ["#4F46E5", "#E5E7EB"];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <h3 className="text-md font-semibold mb-4">Target Penjualan</h3>
      <div className="flex flex-col items-center">
        <PieChart width={180} height={120}>
          <Pie data={data} cx="50%" cy="100%" startAngle={180} endAngle={0} innerRadius={50} outerRadius={80} paddingAngle={5} dataKey="value">
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
        </PieChart>

        <p className="text-lg font-bold">{percentage.toFixed(0)}%</p>
        <p className="text-sm text-gray-500 mb-4">Target Tercapai</p>

        <div className="flex justify-between w-full text-sm">
          <div>
            <p>Total</p>
            <p className="font-semibold">{total.toLocaleString()}</p>
          </div>
          <div className="text-green-600">
            <p>Terjual</p>
            <p className="font-semibold">{sold.toLocaleString()}</p>
          </div>
          <div className="text-red-500">
            <p>Sisa</p>
            <p className="font-semibold">{remaining.toLocaleString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
