export default function StatCard({ icon, title, value }) {
  return (
    <div className="bg-white p-4 rounded-2xl shadow-sm flex items-center gap-3">
      <div className="p-3 bg-gray-50 rounded-xl">{icon}</div>
      <div>
        <h3 className="text-sm text-gray-500">{title}</h3>
        <p className="text-lg font-semibold">{value}</p>
      </div>
    </div>
  );
}
