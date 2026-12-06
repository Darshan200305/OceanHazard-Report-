import { useState } from "react";
import { useLanguage } from "../hooks/useLanguage";

export default function ReportForm() {
  const { t } = useLanguage();
  const [form, setForm] = useState({
    name: "",
    location: "",
    type: "",
    media: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm({ ...form, [name]: files ? files[0] : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Report submitted:", form);
    alert(t("✅ Report submitted (check console for data)"));
  };

  return (
    <div className="report-form-card max-w-md mx-auto bg-white shadow-md rounded-xl p-6 mt-6">
      <h3 className="text-xl font-semibold mb-4">{t("Report an Ocean Hazard")}</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder={t("Your Name")}
          onChange={handleChange}
          className="form-control w-full border px-3 py-2 rounded-md"
        />
        <input
          type="text"
          name="location"
          placeholder={t("Location")}
          onChange={handleChange}
          className="form-control w-full border px-3 py-2 rounded-md"
        />
        <select
          name="type"
          onChange={handleChange}
          className="form-control w-full border px-3 py-2 rounded-md"
        >
          <option value="">{t("Select Hazard Type")}</option>
          <option value="tsunami">{t("Tsunami")}</option>
          <option value="waves">{t("High Waves")}</option>
          <option value="surge">{t("Storm Surge")}</option>
          <option value="flood">{t("Flooding")}</option>
        </select>
        <input
          type="file"
          name="media"
          onChange={handleChange}
          className="form-control w-full rounded-md border border-blue-100 p-2"
        />
        <button
          type="submit"
          className="primary-action w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
        >
          {t("Submit Report")}
        </button>
      </form>
    </div>
  );
}
