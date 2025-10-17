// src/app/admin/dashboard/components/DashboardCard.jsx
export default function DashboardCard({ title, value }) {
    return (
      <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-lg transition">
        <h3 className="text-gray-600 text-sm mb-2">{title}</h3>
        <p className="text-2xl font-semibold text-gray-800">{value}</p>
      </div>
    );
  }
  