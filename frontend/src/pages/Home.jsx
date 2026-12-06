import { Link } from "react-router-dom";
import CoastalSafetyPlanner from "../components/CoastalSafetyPlanner";
import CoastalPhotoGallery from "../components/CoastalPhotoGallery";
import { useLanguage } from "../hooks/useLanguage";

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="home-page min-h-screen flex flex-col bg-gradient-to-b from-blue-50 to-blue-100">
      
      {/* Hero Section */}
      <section className="home-hero flex-1 flex flex-col items-center justify-center text-center px-6 py-20">
        <h1 className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-4">
          🌊 {t("Ocean Hazard Reporting Platform")}
        </h1>
        <p className="text-lg md:text-xl text-gray-700 max-w-2xl mb-8">
          {t("A unified platform to report real-time ocean hazards, visualize social media discussions, and support disaster management agencies in making informed decisions.")}
        </p>
        <div className="flex gap-4 flex-wrap justify-center">
          <Link
            to="/report"
            className="primary-action rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg hover:bg-blue-700"
          >
            {t("Report a Hazard")}
          </Link>
          <Link
            to="/dashboard"
            className="secondary-action rounded-xl border border-blue-200 bg-white px-6 py-3 font-semibold text-blue-700 shadow-md hover:bg-blue-50"
          >
            {t("View Dashboard")}
          </Link>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="bg-white py-12 shadow-inner">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-3 gap-8 text-center">
          <div className="feature-card rounded-xl border border-blue-100 bg-blue-50 p-6 shadow">
            <h3 className="text-xl font-bold text-blue-800 mb-2">📍 {t("Geo-tagged Reports")}</h3>
            <p className="text-gray-600">
              {t("Citizens can submit location-based hazard reports with photos or videos.")}
            </p>
          </div>
          <div className="feature-card rounded-xl border border-blue-100 bg-blue-50 p-6 shadow">
            <h3 className="text-xl font-bold text-blue-800 mb-2">📊 {t("Social Media Analytics")}</h3>
            <p className="text-gray-600">
              {t("Track hazard-related conversations and sentiment from Twitter, YouTube, and more.")}
            </p>
          </div>
          <div className="feature-card rounded-xl border border-blue-100 bg-blue-50 p-6 shadow">
            <h3 className="text-xl font-bold text-blue-800 mb-2">⚡ {t("Real-time Dashboard")}</h3>
            <p className="text-gray-600">
              {t("Interactive map with dynamic hotspots and verified hazard alerts.")}
            </p>
          </div>
        </div>
      </section>
      <CoastalPhotoGallery />
      <CoastalSafetyPlanner />
    </div>
  );
}
