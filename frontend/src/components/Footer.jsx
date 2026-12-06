import { Link } from "react-router-dom";
import { useLanguage } from "../hooks/useLanguage";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="site-footer">
      <div className="site-footer-content">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" className="footer-brand-link">
              <span className="footer-brand-mark" aria-hidden="true">🌊</span>
              <span>OceanWatch</span>
            </Link>
            <span className="footer-kicker">{t("Coastal awareness, together")}</span>
            <p>
              {t("A community platform for sharing coastal hazard reports and improving preparedness.")}
            </p>
          </div>

          <nav className="footer-nav" aria-label={t("Footer navigation")}>
            <h2>{t("Explore")}</h2>
            <ul>
              <li><Link className="footer-link" to="/">{t("Home")}</Link></li>
              <li><Link className="footer-link" to="/dashboard">{t("Dashboard")}</Link></li>
              <li><Link className="footer-link" to="/report">{t("Report a hazard")}</Link></li>
              <li><Link className="footer-link" to="/login">{t("Sign in")}</Link></li>
            </ul>
          </nav>

          <section className="footer-safety" aria-labelledby="footer-safety-title">
            <div className="footer-safety-heading">
              <span className="footer-safety-icon" aria-hidden="true">!</span>
              <h2 id="footer-safety-title">{t("Stay safety-first")}</h2>
            </div>
            <p>
              {t("For urgent decisions, follow official local advisories. Community reports are not a substitute for emergency alerts.")}
            </p>
            <Link className="footer-report-link" to="/report">
              {t("Share a community report")} <span aria-hidden="true">→</span>
            </Link>
          </section>
        </div>

        <div className="footer-bottom">
          <p>OceanWatch &copy; {new Date().getFullYear()}</p>
          <p>{t("Community reports support coastal awareness.")}</p>
        </div>
      </div>
    </footer>
  );
}
