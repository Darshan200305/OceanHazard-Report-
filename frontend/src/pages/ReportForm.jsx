import { useState, useEffect } from "react";
import { useLanguage } from "../hooks/useLanguage";

export default function ReportForm() {
  const { t } = useLanguage();
  const [form, setForm] = useState({
    name: "",
    hazardType: "",
    description: "",
    media: null,
    latitude: "",
    longitude: "",
  });

  // Auto-fetch location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        setForm((prev) => ({
          ...prev,
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        }));
      });
    }
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setForm({ ...form, media: files[0] });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(t("Report submitted! Check console for values."));
    console.log(form);
    // Here you can integrate API POST request
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50 py-12 px-4">
      <div className="report-form-card max-w-2xl w-full bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold text-blue-900 mb-6 text-center">
          📝 {t("Report Ocean Hazard")}
        </h2>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder={t("Your Name")}
            value={form.name}
            onChange={handleChange}
            className="form-control w-full border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
          <select
            name="hazardType"
            value={form.hazardType}
            onChange={handleChange}
            className="form-control w-full border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          >
            <option value="">{t("Select Hazard Type")}</option>
            <option value="High Waves">{t("High Waves")}</option>
            <option value="Storm Surge">{t("Storm Surge")}</option>
            <option value="Abnormal Tide">{t("Abnormal Tide")}</option>
            <option value="Coastal Flooding">{t("Coastal Flooding")}</option>
          </select>
          <textarea
            name="description"
            placeholder={t("Describe the hazard")}
            value={form.description}
            onChange={handleChange}
            className="form-control w-full border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            rows={4}
            required
          ></textarea>
          <input type="file" name="media" onChange={handleChange} className="form-control w-full rounded-lg border border-blue-100 p-2" />

          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-gray-700">{t("Latitude")}</label>
              <input
                type="number"
                name="latitude"
                value={form.latitude}
                onChange={handleChange}
                className="form-control w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                step="0.0001"
                required
              />
            </div>
            <div className="flex-1">
              <label className="block text-gray-700">{t("Longitude")}</label>
              <input
                type="number"
                name="longitude"
                value={form.longitude}
                onChange={handleChange}
                className="form-control w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                step="0.0001"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="primary-action w-full bg-blue-600 text-white py-3 rounded-xl shadow-lg hover:bg-blue-700"
          >
            {t("Submit Report")}
          </button>
        </form>
      </div>
    </div>
  );
}
