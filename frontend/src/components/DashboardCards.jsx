import { useLanguage } from "../hooks/useLanguage";

export default function DashboardCards() {
  const { t } = useLanguage();
  const stats = [
    { label: "Reports Today", value: 12 },
    { label: "Active Hazards", value: 3 },
    { label: "Verified Reports", value: 8 },
  ];

  return (
    <div className="space-y-4">
      {stats.map((s, i) => (
        <div
          key={i}
          className="dashboard-stat-card rounded-xl border border-blue-100 bg-white p-4 text-center shadow-md"
        >
          <h4 className="text-gray-500">{t(s.label)}</h4>
          <p className="text-2xl font-bold">{s.value}</p>
        </div>
      ))}
    </div>
  );
}
