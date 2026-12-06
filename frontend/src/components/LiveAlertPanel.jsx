import { useLanguage } from "../hooks/useLanguage";

const SEVERITY_CLASSES = {
  Critical: "live-alert-critical",
  High: "live-alert-high",
  Moderate: "live-alert-moderate",
  Low: "live-alert-low",
};

export default function LiveAlertPanel({
  alerts,
  acknowledgedIds,
  onAcknowledge,
  onViewDetails,
}) {
  const { t } = useLanguage();

  return (
    <section className="command-panel">
      <div className="command-panel-heading">
        <div>
          <p className="command-eyebrow">{t("Demo alert feed")}</p>
          <h2>{t("Live alerts")}</h2>
        </div>
        <span className="alert-count">{alerts.length} {t("sample")}</span>
      </div>

      <div className="live-alert-list">
        {alerts.map((alert) => {
          const acknowledged = acknowledgedIds.includes(alert.id);
          return (
            <article
              key={alert.id}
              className={`live-alert-card ${SEVERITY_CLASSES[alert.severity] || SEVERITY_CLASSES.Moderate} ${acknowledged ? "is-acknowledged" : ""}`}
            >
              <div className="live-alert-topline">
                <span className="live-alert-severity">{t(alert.severity)} {t("alert")}</span>
                <span className="live-alert-time">{alert.time}</span>
              </div>
              <h3>{t(alert.title)}</h3>
              <p className="live-alert-message">{t(alert.message)}</p>
              <div className="live-alert-metadata">
                <span>{t(alert.location)}</span>
                <span>{alert.affected} {t("affected (sample)")}</span>
                <span>{alert.teamsDeployed} {t("teams")}</span>
                <span>{t(alert.evacuationZone)}</span>
              </div>
              <div className="live-alert-actions">
                <span className="live-alert-impact">{t("Impact:")} {t(alert.impact)}</span>
                <div>
                  <button
                    className="alert-acknowledge"
                    type="button"
                    onClick={() => onAcknowledge(alert.id)}
                    disabled={acknowledged}
                  >
                    {acknowledged ? t("Acknowledged") : t("Acknowledge")}
                  </button>
                  <button
                    className="alert-details-button"
                    type="button"
                    onClick={() => onViewDetails(alert)}
                  >
                    {t("Details")}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
