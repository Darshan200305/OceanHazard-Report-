import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useLanguage } from "../hooks/useLanguage";

function WaveMark() {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M5 12c3.7 0 3.7-3 7.4-3s3.7 3 7.4 3 3.7-3 7.4-3" />
      <path d="M5 19c3.7 0 3.7-3 7.4-3s3.7 3 7.4 3 3.7-3 7.4-3" />
      <path d="M5 26c3.7 0 3.7-3 7.4-3s3.7 3 7.4 3 3.7-3 7.4-3" />
    </svg>
  );
}

function NotificationIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
      <path d="M10 21h4" />
    </svg>
  );
}

function SettingsIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z" />
      <path d="m19.4 15 .1.1 1.1.9-1.5 2.6-1.4-.5a8 8 0 0 1-1.6.9l-.3 1.5h-3l-.3-1.5a8 8 0 0 1-1.6-.9l-1.4.5L8 16l1.1-.9a7 7 0 0 1 0-1.8L8 12.4l1.5-2.6 1.4.5a8 8 0 0 1 1.6-.9l.3-1.5h3l.3 1.5a8 8 0 0 1 1.6.9l1.4-.5 1.5 2.6-1.1.9a7 7 0 0 1-.1 1.7Z" />
    </svg>
  );
}

function LanguageSelector({ language, setLanguage, t }) {
  return (
    <label className="site-language-control">
      <span className="site-sr-only">{t("Language")}</span>
      <span className="site-language-icon" aria-hidden="true">文</span>
      <select
        aria-label={t("Language")}
        value={language}
        onChange={(event) => setLanguage(event.target.value)}
      >
        <option value="en">English</option>
        <option value="hi">हिन्दी</option>
      </select>
    </label>
  );
}

function SettingsControl({
  isOpen,
  setIsOpen,
  reduceMotion,
  setReduceMotion,
  compactDashboard,
  setCompactDashboard,
  error,
  t,
}) {
  return (
    <div className="site-settings-control">
      <button
        className="site-icon-button"
        type="button"
        aria-label={t("Settings")}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        onClick={() => setIsOpen(!isOpen)}
      >
        <SettingsIcon />
      </button>
      {isOpen ? (
        <section className="site-settings-popover" role="dialog" aria-label={t("Display settings")}>
          <div className="site-settings-heading">
            <h2>{t("Display settings")}</h2>
            <button type="button" onClick={() => setIsOpen(false)} aria-label={t("Close settings")}>×</button>
          </div>
          <label className="site-setting-option">
            <input
              type="checkbox"
              checked={reduceMotion}
              onChange={(event) => setReduceMotion(event.target.checked)}
            />
            <span>{t("Reduce motion")}</span>
          </label>
          <p className="site-setting-description">{t("Reduce animations and transitions")}</p>
          <label className="site-setting-option">
            <input
              type="checkbox"
              checked={compactDashboard}
              onChange={(event) => setCompactDashboard(event.target.checked)}
            />
            <span>{t("Compact dashboard")}</span>
          </label>
          <p className="site-setting-description">{t("Use tighter spacing for dashboard cards")}</p>
          {error ? <p className="site-preference-error" role="status">{error}</p> : null}
        </section>
      ) : null}
    </div>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(() => {
    try {
      return window.localStorage.getItem("oceanwatch-reduce-motion") === "true";
    } catch {
      return false;
    }
  });
  const [compactDashboard, setCompactDashboard] = useState(() => {
    try {
      return window.localStorage.getItem("oceanwatch-compact-dashboard") === "true";
    } catch {
      return false;
    }
  });
  const [preferenceError, setPreferenceError] = useState("");
  const { language, setLanguage, error: languageError, t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const navLinkClass = ({ isActive }) => `site-nav-link${isActive ? " is-active" : ""}`;

  useEffect(() => {
    document.documentElement.classList.toggle("reduce-motion", reduceMotion);
    document.documentElement.classList.toggle("compact-dashboard", compactDashboard);
    try {
      window.localStorage.setItem("oceanwatch-reduce-motion", String(reduceMotion));
      window.localStorage.setItem("oceanwatch-compact-dashboard", String(compactDashboard));
      setPreferenceError("");
    } catch {
      setPreferenceError(language === "hi"
        ? "यह प्राथमिकता इस ब्राउज़र में सहेजी नहीं जा सकी।"
        : "Your preference could not be saved in this browser.");
    }
  }, [reduceMotion, compactDashboard, language]);

  const openNotifications = () => {
    setIsOpen(false);
    if (location.pathname === "/dashboard") {
      window.dispatchEvent(new Event("oceanwatch:open-notifications"));
    } else {
      navigate("/dashboard#notifications");
    }
  };

  const menuButton = (
    <button
      className="nav-menu-button"
      type="button"
      aria-label={isOpen ? t("Close navigation menu") : t("Open navigation menu")}
      aria-expanded={isOpen}
      aria-controls="site-mobile-menu"
      onClick={() => setIsOpen(!isOpen)}
    >
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        {isOpen ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
      </svg>
    </button>
  );

  const settingsControl = (
    <SettingsControl
      isOpen={settingsOpen}
      setIsOpen={setSettingsOpen}
      reduceMotion={reduceMotion}
      setReduceMotion={setReduceMotion}
      compactDashboard={compactDashboard}
      setCompactDashboard={setCompactDashboard}
      error={preferenceError || languageError}
      t={t}
    />
  );

  return (
    <nav className="site-nav" aria-label={t("Main navigation")}>
      <div className="site-nav-inner">
        <Link to="/" className="site-brand" aria-label={t("OceanWatch home")}>
          <span className="site-brand-mark"><WaveMark /></span>
          <span className="site-brand-copy">
            <span className="site-brand-name">OceanWatch</span>
            <span className="site-brand-label">{t("Coastal hazard reporting")}</span>
          </span>
        </Link>

        <div className="site-nav-desktop">
          <div className="site-nav-links">
            <NavLink to="/" end className={navLinkClass}>{t("Home")}</NavLink>
            <NavLink to="/dashboard" className={navLinkClass}>{t("Dashboard")}</NavLink>
            <NavLink to="/login" className={navLinkClass}>{t("Sign in")}</NavLink>
          </div>
          <NavLink
            to="/report"
            className={({ isActive }) => `site-nav-cta${isActive ? " is-active" : ""}`}
          >
            {t("Report a hazard")} <span aria-hidden="true">↗</span>
          </NavLink>
        </div>

        <div className="site-nav-tools">
          <button
            className="site-icon-button"
            type="button"
            aria-label={t("Open notifications")}
            title={t("Notifications")}
            onClick={openNotifications}
          >
            <NotificationIcon />
          </button>
          {settingsControl}
          <LanguageSelector language={language} setLanguage={setLanguage} t={t} />
        </div>

        {menuButton}
      </div>

      {isOpen ? (
        <div className="site-mobile-menu" id="site-mobile-menu">
          <NavLink to="/" end className={navLinkClass} onClick={() => setIsOpen(false)}>{t("Home")}</NavLink>
          <NavLink to="/dashboard" className={navLinkClass} onClick={() => setIsOpen(false)}>{t("Dashboard")}</NavLink>
          <NavLink to="/login" className={navLinkClass} onClick={() => setIsOpen(false)}>{t("Sign in")}</NavLink>
          <div className="site-mobile-language">
            <LanguageSelector language={language} setLanguage={setLanguage} t={t} />
          </div>
          <NavLink
            to="/report"
            className={({ isActive }) => `site-nav-cta${isActive ? " is-active" : ""}`}
            onClick={() => setIsOpen(false)}
          >
            {t("Report a hazard")} <span aria-hidden="true">↗</span>
          </NavLink>
        </div>
      ) : null}
    </nav>
  );
}
