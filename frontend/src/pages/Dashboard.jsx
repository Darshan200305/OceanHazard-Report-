import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import "leaflet.heat";
import DashboardInsights from "../components/DashboardInsights";
import LiveAlertPanel from "../components/LiveAlertPanel";
import NotificationCenter from "../components/NotificationCenter";
import { useLanguage } from "../hooks/useLanguage";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

const SAMPLE_REPORTS = [
  {
    id: "OW-2401",
    location: "Chennai, Tamil Nadu",
    region: "Tamil Nadu",
    latitude: 13.0827,
    longitude: 80.2707,
    hazardType: "High Waves",
    severity: "High",
    status: "Monitoring",
    reportedAt: "10:18 PM",
    verified: true,
    description: "Strong surf reported near the public shoreline.",
  },
  {
    id: "OW-2402",
    location: "Kochi, Kerala",
    region: "Kerala",
    latitude: 9.9312,
    longitude: 76.2673,
    hazardType: "Abnormal Tide",
    severity: "Moderate",
    status: "Needs review",
    reportedAt: "9:52 PM",
    verified: true,
    description: "Water levels appear higher than expected near the estuary.",
  },
  {
    id: "OW-2403",
    location: "Visakhapatnam, Andhra Pradesh",
    region: "Andhra Pradesh",
    latitude: 17.6868,
    longitude: 83.2185,
    hazardType: "Storm Surge",
    severity: "Critical",
    status: "Response active",
    reportedAt: "9:40 PM",
    verified: true,
    description: "A sample surge report has been escalated for review.",
  },
  {
    id: "OW-2404",
    location: "Mumbai, Maharashtra",
    region: "Maharashtra",
    latitude: 19.076,
    longitude: 72.8777,
    hazardType: "High Waves",
    severity: "High",
    status: "Monitoring",
    reportedAt: "9:16 PM",
    verified: false,
    description: "Large waves observed from a safe distance along the coast.",
  },
  {
    id: "OW-2405",
    location: "Puri, Odisha",
    region: "Odisha",
    latitude: 19.8135,
    longitude: 85.8312,
    hazardType: "Abnormal Tide",
    severity: "Moderate",
    status: "Needs review",
    reportedAt: "8:58 PM",
    verified: false,
    description: "Community report of an unusual high tide.",
  },
];

const SAMPLE_ALERTS = [
  {
    id: "AL-101",
    severity: "Critical",
    title: "Storm surge watch",
    location: "Mumbai, Maharashtra",
    time: "10:35 PM",
    affected: "137K",
    teamsDeployed: 11,
    evacuationZone: "Zone A",
    impact: "High",
    message: "Sample surge conditions require review. Follow local authority guidance.",
  },
  {
    id: "AL-102",
    severity: "High",
    title: "High wave advisory",
    location: "Chennai, Tamil Nadu",
    time: "10:18 PM",
    affected: "52K",
    teamsDeployed: 4,
    evacuationZone: "Zone B",
    impact: "Medium",
    message: "Rough surf is reported near exposed shoreline areas.",
  },
  {
    id: "AL-103",
    severity: "Moderate",
    title: "Abnormal tide monitoring",
    location: "Kochi, Kerala",
    time: "9:52 PM",
    affected: "8K",
    teamsDeployed: 2,
    evacuationZone: "Zone C",
    impact: "Low",
    message: "A community report of a higher-than-usual tide is under review.",
  },
];

const SOCIAL_POSTS = [
  {
    id: "SOC-01",
    user: "CoastWatch",
    location: "Chennai",
    time: "10:22 PM",
    sentiment: "Caution",
    text: "High waves seen near the promenade. Please stay behind the barriers.",
  },
  {
    id: "SOC-02",
    user: "KeralaCoastal",
    location: "Kochi",
    time: "9:58 PM",
    sentiment: "Monitoring",
    text: "Tide looks higher around the estuary this evening; checking official updates.",
  },
  {
    id: "SOC-03",
    user: "OceanWatch Demo",
    location: "Platform",
    time: "9:30 PM",
    sentiment: "Information",
    text: "Example social posts are illustrative and are not ingested from live networks.",
  },
];

const VIEWS = [
  { id: "overview", label: "Overview", icon: "⌂" },
  { id: "map", label: "Live Map", icon: "⌖" },
  { id: "reports", label: "Reports", icon: "▤" },
  { id: "analytics", label: "Analytics", icon: "▥" },
  { id: "emergency", label: "Emergency", icon: "＋" },
  { id: "social", label: "Social Intel", icon: "◌" },
];

function Heatmap({ reports }) {
  const map = useMap();

  useEffect(() => {
    const heat = L.heatLayer(
      reports.map((report) => [report.latitude, report.longitude, 1]),
      { radius: 25, blur: 15 },
    );
    heat.addTo(map);
    return () => map.removeLayer(heat);
  }, [map, reports]);

  return null;
}

function HazardMap({ reports, height = 390 }) {
  const { t } = useLanguage();
  return (
    <div className="dashboard-map-card">
      <MapContainer
        center={[17.5, 80.5]}
        zoom={5}
        scrollWheelZoom
        style={{ height, width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {reports.map((report) => (
          <Marker key={report.id} position={[report.latitude, report.longitude]}>
            <Popup>
              <strong>{t(report.hazardType)}</strong>
              <br />
              {t(report.location)} · {t(report.severity)}
            </Popup>
          </Marker>
        ))}
        <Heatmap reports={reports} />
      </MapContainer>
    </div>
  );
}

function AlertDetailsDialog({ alert, onClose, onAcknowledge, acknowledged }) {
  const { t } = useLanguage();
  useEffect(() => {
    if (!alert) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [alert, onClose]);

  if (!alert) return null;

  return (
    <div className="alert-dialog-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section
        className="alert-details-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="alert-details-title"
      >
        <div className="alert-dialog-heading">
          <div>
            <p className="command-eyebrow">{t(alert.severity)} · {t("sample alert")}</p>
            <h2 id="alert-details-title">{t(alert.title)}</h2>
          </div>
          <button type="button" className="notification-close" onClick={onClose} aria-label={t("Close alert details")}>
            ×
          </button>
        </div>
        <p className="alert-dialog-message">{t(alert.message)}</p>
        <dl className="alert-detail-grid">
          <div><dt>{t("Location")}</dt><dd>{t(alert.location)}</dd></div>
          <div><dt>{t("Reported")}</dt><dd>{alert.time}</dd></div>
          <div><dt>{t("Potentially affected")}</dt><dd>{alert.affected} ({t("sample")})</dd></div>
          <div><dt>{t("Response teams")}</dt><dd>{alert.teamsDeployed} ({t("sample")})</dd></div>
          <div><dt>{t("Evacuation zone")}</dt><dd>{t(alert.evacuationZone)}</dd></div>
          <div><dt>{t("Impact estimate")}</dt><dd>{t(alert.impact)}</dd></div>
        </dl>
        <p className="alert-dialog-disclaimer">
          {t("This is illustrative dashboard data, not an official emergency warning.")}
        </p>
        <div className="alert-dialog-actions">
          <button className="secondary-action" type="button" onClick={onClose}>{t("Close")}</button>
          <button
            className="primary-action"
            type="button"
            onClick={() => onAcknowledge(alert.id)}
            disabled={acknowledged}
          >
            {acknowledged ? t("Acknowledged") : t("Acknowledge alert")}
          </button>
        </div>
      </section>
    </div>
  );
}

function ReportList({ reports, hazardFilter, severityFilter, query, onHazardChange, onSeverityChange, onQueryChange }) {
  const { t } = useLanguage();
  const hazardTypes = [...new Set(SAMPLE_REPORTS.map((report) => report.hazardType))];

  return (
    <section className="command-panel">
      <div className="command-panel-heading">
        <div>
          <p className="command-eyebrow">{t("Community report queue")}</p>
          <h2>{t("Hazard reports")}</h2>
        </div>
        <span className="alert-count">{reports.length} {t("results")}</span>
      </div>

      <div className="report-filters">
        <label>
          {t("Search reports")}
          <input
            className="form-control"
            type="search"
            placeholder={t("Search location or report ID")}
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
          />
        </label>
        <label>
          {t("Hazard")}
          <select className="form-control" value={hazardFilter} onChange={(event) => onHazardChange(event.target.value)}>
            <option value="all">{t("All hazards")}</option>
            {hazardTypes.map((hazard) => <option key={hazard} value={hazard}>{t(hazard)}</option>)}
          </select>
        </label>
        <label>
          {t("Severity")}
          <select className="form-control" value={severityFilter} onChange={(event) => onSeverityChange(event.target.value)}>
            <option value="all">{t("All levels")}</option>
            {["Critical", "High", "Moderate", "Low"].map((severity) => (
              <option key={severity} value={severity}>{t(severity)}</option>
            ))}
          </select>
        </label>
      </div>

      {reports.length ? (
        <div className="report-queue">
          {reports.map((report) => (
            <article className="report-queue-card" key={report.id}>
              <div className="report-queue-title">
                <div>
                  <p className="report-id">{report.id} · {report.reportedAt}</p>
                  <h3>{t(report.hazardType)}</h3>
                  <p>{t(report.location)}</p>
                </div>
                <span className={`severity-pill severity-${report.severity.toLowerCase()}`}>
                  {t(report.severity)}
                </span>
              </div>
              <p className="report-description">{t(report.description)}</p>
              <div className="report-queue-meta">
                <span>{t(report.status)}</span>
                <span>{report.verified ? t("Verified sample") : t("Pending verification")}</span>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="empty-reports">{t("No sample reports match these filters.")}</p>
      )}
    </section>
  );
}

function SocialIntel({ query, onQueryChange }) {
  const { t } = useLanguage();
  const filteredPosts = SOCIAL_POSTS.filter((post) =>
    `${post.user} ${post.location} ${post.text} ${t(post.text)}`.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <section className="command-panel">
      <div className="command-panel-heading">
        <div>
          <p className="command-eyebrow">{t("Community signal")}</p>
          <h2>{t("Social intelligence")}</h2>
        </div>
        <span className="demo-badge">{t("Sample posts")}</span>
      </div>
      <label className="social-search">
        {t("Search sample posts")}
        <input
          className="form-control"
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder={t("Search location or keywords")}
        />
      </label>
      <div className="social-post-list">
        {filteredPosts.map((post) => (
          <article className="social-post-card" key={post.id}>
            <div className="social-post-topline">
              <strong>@{post.user}</strong>
              <span>{t(post.location)} · {post.time}</span>
            </div>
            <p>{t(post.text)}</p>
            <span className="sentiment-pill">{t(post.sentiment)}</span>
          </article>
        ))}
        {!filteredPosts.length ? <p className="empty-reports">{t("No sample posts match that search.")}</p> : null}
      </div>
    </section>
  );
}

function EmergencyGuide() {
  const { t } = useLanguage();
  const steps = [
    "Follow evacuation instructions from local authorities.",
    "Move away from beaches, seawalls, river mouths, and floodwater.",
    "Keep essential medication, water, and a charged phone ready.",
    "Share hazard details only when you can do so from a safe location.",
  ];

  return (
    <section className="command-panel emergency-guide">
      <p className="command-eyebrow">{t("Preparedness")}</p>
      <h2>{t("Emergency response guide")}</h2>
      <p className="emergency-intro">
        {t("If you are in immediate danger, contact your local emergency services and follow official instructions. OceanWatch sample alerts are not an emergency dispatch service.")}
      </p>
      <ol className="emergency-steps">
        {steps.map((step, index) => (
          <li key={step}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <p>{t(step)}</p>
          </li>
        ))}
      </ol>
      <Link to="/report" className="primary-action emergency-report-link">
        {t("Submit a hazard report")}
      </Link>
    </section>
  );
}

export default function Dashboard() {
  const { t, language } = useLanguage();
  const location = useLocation();
  const [activeView, setActiveView] = useState("overview");
  const [acknowledgedIds, setAcknowledgedIds] = useState([]);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(() => new Date());
  const [hazardFilter, setHazardFilter] = useState("all");
  const [severityFilter, setSeverityFilter] = useState("all");
  const [reportQuery, setReportQuery] = useState("");
  const [socialQuery, setSocialQuery] = useState("");

  useEffect(() => {
    if (location.hash === "#notifications") {
      setNotificationOpen(true);
      window.requestAnimationFrame(() => {
        document.getElementById("dashboard-notifications")?.scrollIntoView({
          block: "center",
          behavior: "smooth",
        });
      });
    }
  }, [location.hash]);

  useEffect(() => {
    const openNotifications = () => {
      setNotificationOpen(true);
      document.getElementById("dashboard-notifications")?.scrollIntoView({
        block: "center",
        behavior: "smooth",
      });
    };
    window.addEventListener("oceanwatch:open-notifications", openNotifications);
    return () => window.removeEventListener("oceanwatch:open-notifications", openNotifications);
  }, []);

  const filteredReports = useMemo(() => SAMPLE_REPORTS.filter((report) => {
    const matchesHazard = hazardFilter === "all" || report.hazardType === hazardFilter;
    const matchesSeverity = severityFilter === "all" || report.severity === severityFilter;
    const matchesQuery = `${report.id} ${report.location} ${report.description} ${t(report.hazardType)} ${t(report.description)}`
      .toLowerCase()
      .includes(reportQuery.toLowerCase());
    return matchesHazard && matchesSeverity && matchesQuery;
  }), [hazardFilter, severityFilter, reportQuery, t]);

  const acknowledgeAlert = (alertId) => {
    setAcknowledgedIds((current) => current.includes(alertId) ? current : [...current, alertId]);
  };

  const activeAlerts = SAMPLE_ALERTS.filter((alert) => !acknowledgedIds.includes(alert.id));
  const featuredAlert = SAMPLE_ALERTS.find((alert) => alert.severity === "High");
  const metrics = [
    {
      icon: "⌁",
      label: "Active reports",
      value: SAMPLE_REPORTS.filter((report) => report.status !== "Resolved").length,
      note: "Illustrative report queue",
      tone: "blue",
    },
    {
      icon: "⚠",
      label: "Critical alerts",
      value: activeAlerts.filter((alert) => alert.severity === "Critical").length,
      note: "Unacknowledged sample alerts",
      tone: "red",
    },
    {
      icon: "✓",
      label: "Verified reports",
      value: `${SAMPLE_REPORTS.filter((report) => report.verified).length}/${SAMPLE_REPORTS.length}`,
      note: "In the demo dataset",
      tone: "green",
    },
    {
      icon: "⌖",
      label: "Coastal regions",
      value: new Set(SAMPLE_REPORTS.map((report) => report.region)).size,
      note: "With sample reports",
      tone: "teal",
    },
  ];

  const viewContent = () => {
    if (activeView === "map") {
      return (
        <section className="command-panel">
          <div className="command-panel-heading">
            <div>
              <p className="command-eyebrow">{t("Geographic overview")}</p>
              <h2>{t("Live hazard map")}</h2>
            </div>
            <span className="demo-badge">{t("Sample locations")}</span>
          </div>
          <HazardMap reports={SAMPLE_REPORTS} height={540} />
          <p className="map-disclaimer">{t("Markers and heat layer are illustrative and not live incident locations.")}</p>
        </section>
      );
    }

    if (activeView === "reports") {
      return (
        <ReportList
          reports={filteredReports}
          hazardFilter={hazardFilter}
          severityFilter={severityFilter}
          query={reportQuery}
          onHazardChange={setHazardFilter}
          onSeverityChange={setSeverityFilter}
          onQueryChange={setReportQuery}
        />
      );
    }

    if (activeView === "analytics") return <DashboardInsights reports={SAMPLE_REPORTS} />;
    if (activeView === "emergency") return <EmergencyGuide />;
    if (activeView === "social") return <SocialIntel query={socialQuery} onQueryChange={setSocialQuery} />;

    return (
      <>
        <div className="command-overview-grid">
          <section className="command-panel map-overview-panel">
            <div className="command-panel-heading">
              <div>
                <p className="command-eyebrow">{t("Sample geographic data")}</p>
                <h2>{t("Hazard monitoring map")}</h2>
              </div>
              <button className="panel-link-button" type="button" onClick={() => setActiveView("map")}>
                {t("Expand map")}
              </button>
            </div>
            <HazardMap reports={SAMPLE_REPORTS} />
          </section>
          <LiveAlertPanel
            alerts={SAMPLE_ALERTS}
            acknowledgedIds={acknowledgedIds}
            onAcknowledge={acknowledgeAlert}
            onViewDetails={setSelectedAlert}
          />
        </div>

        <div className="command-bottom-grid">
          <section className="command-panel">
            <div className="command-panel-heading">
              <div>
                <p className="command-eyebrow">{t("Community signal")}</p>
                <h2>{t("Social activity")}</h2>
              </div>
              <button className="panel-link-button" type="button" onClick={() => setActiveView("social")}>
                {t("View all")}
              </button>
            </div>
            {SOCIAL_POSTS.slice(0, 2).map((post) => (
              <article className="social-post-card compact-social-post" key={post.id}>
                <div className="social-post-topline">
                  <strong>@{post.user}</strong>
                  <span>{t(post.location)} · {post.time}</span>
                </div>
                <p>{t(post.text)}</p>
              </article>
            ))}
            <p className="demo-note">{t("Example posts only. No live social feeds are connected.")}</p>
          </section>
          <section className="command-panel quick-response-panel">
            <p className="command-eyebrow">{t("Response tools")}</p>
            <h2>{t("Need to report a hazard?")}</h2>
            <p>{t("Share a location and description to help create a useful community report.")}</p>
            <Link to="/report" className="primary-action emergency-report-link">{t("Report a hazard")}</Link>
          </section>
        </div>
      </>
    );
  };

  return (
    <main className="command-center-page">
      <header className="command-center-header">
        <div className="command-center-brand">
          <div className="command-center-mark" aria-hidden="true">≋</div>
          <div>
            <p className="command-eyebrow">{t("OceanWatch · response workspace")}</p>
            <h1>{t("Ocean Hazard Command Center")}</h1>
            <p className="command-subtitle">{t("Coastal monitoring and early-warning dashboard")}</p>
            <div className="command-status-row">
              <span>{t("Updated")} {lastUpdated.toLocaleTimeString(language === "hi" ? "hi-IN" : "en-US", { hour: "numeric", minute: "2-digit" })}</span>
              <span>{SAMPLE_REPORTS.length} {t("sample reports")}</span>
              <span className="system-operational"><i /> {t("Demo system operational")}</span>
            </div>
          </div>
        </div>

        <div className="command-header-actions">
          <div className="conditions-card">
            <span className="conditions-icon" aria-hidden="true">☀</span>
            <div><strong>{t("Chennai")} · 28°C</strong><span>{t("Illustrative conditions")}</span></div>
          </div>
          <button
            className="refresh-demo-button"
            type="button"
            onClick={() => setLastUpdated(new Date())}
          >
            ↻ {t("Refresh")}
          </button>
          <NotificationCenter
            alerts={SAMPLE_ALERTS}
            acknowledgedIds={acknowledgedIds}
            isOpen={notificationOpen}
            onToggle={() => setNotificationOpen((open) => !open)}
            onAcknowledge={acknowledgeAlert}
            onViewDetails={(alert) => {
              setSelectedAlert(alert);
              setNotificationOpen(false);
            }}
          />
        </div>
      </header>

      <section className="command-alert-banner" aria-label={t("Sample warning alert")}>
        <div className="warning-icon" aria-hidden="true">!</div>
        <div className="warning-copy">
          <div className="warning-label-row">
            <strong>{t("Warning alert")}</strong>
            <span>{t("High")}</span>
            <small>{t("Demo notice")}</small>
          </div>
          <p>{t("High wave advisory for the Tamil Nadu coast — rough surf reported in sample data.")}</p>
          <div className="warning-meta">
            <span>{t("Region: Tamil Nadu")}</span><span>{t("Issued: 10:18 PM")}</span>
          </div>
        </div>
        <button type="button" className="warning-details-button" onClick={() => setSelectedAlert(featuredAlert)}>
          {t("View details")}
        </button>
      </section>

      <section className="command-metrics" aria-label={t("Sample response metrics")}>
        {metrics.map((metric) => (
          <article className={`command-metric-card metric-${metric.tone}`} key={metric.label}>
            <div className="metric-topline">
              <span className="metric-icon" aria-hidden="true">{metric.icon}</span>
              <span className="metric-dot" aria-hidden="true" />
            </div>
            <p>{t(metric.label)}</p>
            <strong>{metric.value}</strong>
            <small>{t(metric.note)}</small>
          </article>
        ))}
      </section>

      <nav className="command-tabs" role="tablist" aria-label={t("Command center sections")}>
        {VIEWS.map((view) => (
          <button
            key={view.id}
            id={`tab-${view.id}`}
            className={`command-tab ${activeView === view.id ? "is-active" : ""}`}
            type="button"
            role="tab"
            aria-selected={activeView === view.id}
            aria-controls="command-view-panel"
            onClick={() => setActiveView(view.id)}
          >
            <span aria-hidden="true">{view.icon}</span>{t(view.label)}
            {view.id === "reports" ? <span className="tab-count">{SAMPLE_REPORTS.length}</span> : null}
          </button>
        ))}
      </nav>

      <div id="command-view-panel" role="tabpanel" aria-labelledby={`tab-${activeView}`}>
        {viewContent()}
      </div>

      <p className="command-data-disclaimer">
        {t("Demo workspace: all counts, notices, posts, and weather shown here are sample data and are not live official alerts.")}
      </p>

      {selectedAlert ? (
        <AlertDetailsDialog
          alert={selectedAlert}
          onClose={() => setSelectedAlert(null)}
          onAcknowledge={acknowledgeAlert}
          acknowledged={acknowledgedIds.includes(selectedAlert.id)}
        />
      ) : null}
    </main>
  );
}
