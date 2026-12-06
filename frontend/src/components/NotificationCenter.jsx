import { useLanguage } from "../hooks/useLanguage";

export default function NotificationCenter({
  alerts,
  acknowledgedIds,
  isOpen,
  onToggle,
  onAcknowledge,
  onViewDetails,
}) {
  const { t } = useLanguage();
  const unreadCount = alerts.filter((alert) => !acknowledgedIds.includes(alert.id)).length;

  return (
    <div className="notification-center" id="dashboard-notifications">
      <button
        className="notification-trigger"
        type="button"
        aria-label={`${t("Open notifications")}, ${unreadCount} ${t("unacknowledged")}`}
        aria-expanded={isOpen}
        onClick={onToggle}
      >
        <span aria-hidden="true">♢</span>
        <span>{t("Alerts")}</span>
        {unreadCount > 0 ? <span className="notification-count">{unreadCount}</span> : null}
      </button>

      {isOpen ? (
        <section className="notification-menu" aria-label={t("Alert notifications")}>
          <div className="notification-menu-heading">
            <div>
              <p className="command-eyebrow">{t("Sample notifications")}</p>
              <h2>{t("Alert inbox")}</h2>
            </div>
            <button
              className="notification-close"
              type="button"
              aria-label={t("Close alert inbox")}
              onClick={onToggle}
            >
              ×
            </button>
          </div>
          {alerts.map((alert) => {
            const acknowledged = acknowledgedIds.includes(alert.id);
            return (
              <article className={`notification-row ${acknowledged ? "is-acknowledged" : ""}`} key={alert.id}>
                <div className="notification-row-copy">
                  <strong>{t(alert.title)}</strong>
                  <span>{t(alert.location)} · {t(alert.severity)}</span>
                </div>
                <div className="notification-row-actions">
                  <button type="button" onClick={() => onViewDetails(alert)}>{t("View")}</button>
                  <button
                    type="button"
                    onClick={() => onAcknowledge(alert.id)}
                    disabled={acknowledged}
                  >
                    {acknowledged ? t("Done") : t("Acknowledge")}
                  </button>
                </div>
              </article>
            );
          })}
          <p className="notification-disclaimer">
            {t("Demo alerts only. Confirm urgent conditions with local authorities.")}
          </p>
        </section>
      ) : null}
    </div>
  );
}
