import { useState } from "react";
import { useLanguage } from "../hooks/useLanguage";

const SEVERITIES = [
  { name: "Low", color: "#22c55e" },
  { name: "Moderate", color: "#f59e0b" },
  { name: "High", color: "#f97316" },
  { name: "Critical", color: "#ef4444" },
];

const SAMPLE_ALERTS = [
  {
    id: "surf-awareness",
    title: "High surf awareness",
    location: "Chennai coast",
    message: "Keep clear of seawalls and exposed shorelines when waves are rough.",
    tone: "amber",
  },
  {
    id: "tide-check",
    title: "Check local tide updates",
    location: "Kerala coast",
    message: "Tidal conditions can change quickly around estuaries and low-lying areas.",
    tone: "blue",
  },
  {
    id: "sample-data",
    title: "Dashboard data is illustrative",
    location: "Demo mode",
    message: "These charts and notices use sample data, not official live alerts.",
    tone: "slate",
  },
];

function BarChart({ title, items, colorFor }) {
  const { t } = useLanguage();
  const maxCount = Math.max(...items.map((item) => item.count), 1);

  return (
    <section className="analytics-card rounded-2xl border border-blue-100 bg-white p-6 shadow-sm">
      <h3 className="mb-1 text-lg font-bold text-blue-900">{t(title)}</h3>
      <p className="mb-5 text-sm text-gray-500">{t("Count in the sample report set")}</p>
      <div className="space-y-4" role="list" aria-label={title}>
        {items.map((item) => (
          <div key={item.name} role="listitem">
            <div className="mb-1 flex justify-between gap-3 text-sm">
              <span className="text-gray-700">{t(item.name)}</span>
              <span className="font-semibold text-gray-900">{item.count}</span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-blue-50">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${(item.count / maxCount) * 100}%`,
                  backgroundColor: colorFor(item),
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function DashboardInsights({ reports }) {
  const { t } = useLanguage();
  const [readAlerts, setReadAlerts] = useState([]);
  const hazardCounts = reports.reduce((counts, report) => {
    counts[report.hazardType] = (counts[report.hazardType] || 0) + 1;
    return counts;
  }, {});
  const severityCounts = reports.reduce((counts, report) => {
    counts[report.severity] = (counts[report.severity] || 0) + 1;
    return counts;
  }, {});
  const hazardItems = Object.entries(hazardCounts).map(([name, count]) => ({ name, count }));
  const severityItems = SEVERITIES.map(({ name }) => ({
    name,
    count: severityCounts[name] || 0,
  }));
  const unreadCount = SAMPLE_ALERTS.length - readAlerts.length;

  const markRead = (alertId) => {
    setReadAlerts((current) => current.includes(alertId) ? current : [...current, alertId]);
  };

  return (
    <section className="mt-8">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="mb-1 text-sm font-bold uppercase tracking-widest text-blue-600">{t("Dashboard insights")}</p>
          <h2 className="mb-0 text-2xl font-bold text-blue-900">{t("Reports and safety notices")}</h2>
        </div>
        <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-800">
          {t("Sample data")}
        </span>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <BarChart
          title="Reports by hazard"
          items={hazardItems}
          colorFor={(item) => item.name === "Storm Surge" ? "#f97316" : "#0284c7"}
        />
        <BarChart
          title="Reports by severity"
          items={severityItems}
          colorFor={(item) => SEVERITIES.find((severity) => severity.name === item.name)?.color || "#0284c7"}
        />

        <section className="analytics-card rounded-2xl border border-blue-100 bg-white p-6 shadow-sm" aria-labelledby="safety-notices-heading">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h3 id="safety-notices-heading" className="mb-1 text-lg font-bold text-blue-900">
                {t("Safety notices")}
              </h3>
              <p className="mb-0 text-sm text-gray-500">{t("Example notifications")}</p>
            </div>
            <span className="rounded-full bg-orange-100 px-2.5 py-1 text-xs font-bold text-orange-800" aria-live="polite">
              {unreadCount} {t("new")}
            </span>
          </div>

          <ul className="space-y-3">
            {SAMPLE_ALERTS.map((alert) => {
              const isRead = readAlerts.includes(alert.id);
              return (
                <li
                  key={alert.id}
                  className={`notice-item rounded-xl border p-3 ${isRead ? "border-gray-100 bg-gray-50" : "border-blue-100 bg-blue-50"}`}
                >
                  <div className="flex items-start gap-2">
                    <span
                      className={`mt-1.5 h-2.5 w-2.5 flex-none rounded-full ${isRead ? "bg-gray-300" : alert.tone === "amber" ? "bg-amber-500" : alert.tone === "blue" ? "bg-blue-500" : "bg-gray-500"}`}
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="mb-0.5 text-sm font-semibold text-gray-900">{t(alert.title)}</p>
                      <p className="mb-1 text-xs font-medium text-blue-700">{t(alert.location)}</p>
                      <p className="mb-2 text-xs leading-relaxed text-gray-600">{t(alert.message)}</p>
                      <button
                        type="button"
                        className="notice-action text-xs font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-900"
                        onClick={() => markRead(alert.id)}
                        disabled={isRead}
                      >
                        {isRead ? t("Read") : t("Mark as read")}
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </section>
  );
}
