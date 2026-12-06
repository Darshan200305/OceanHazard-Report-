import { useLanguage } from "../hooks/useLanguage";

export default function SocialFeed() {
  const { t } = useLanguage();
  const posts = [
    { user: "User123", text: "High waves observed near Chennai coast!" },
    { user: "User456", text: "Unusual tide levels reported in Kerala." },
  ];

  return (
    <div className="feed-card rounded-xl border border-blue-100 bg-white p-4 shadow-md">
      <h3 className="text-lg font-semibold mb-3">{t("Live Social Media Feed")}</h3>
      <ul className="space-y-3">
        {posts.map((p, i) => (
          <li key={i} className="feed-item border-b border-blue-100 pb-2">
            <strong>@{p.user}:</strong> {t(p.text)}
          </li>
        ))}
      </ul>
    </div>
  );
}
