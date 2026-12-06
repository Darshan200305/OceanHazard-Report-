import { useLanguage } from "../hooks/useLanguage";

export default function MapView() {
  const { t } = useLanguage();
  return (
    <div className="map-placeholder w-full h-64 bg-gray-200 rounded-xl flex items-center justify-center">
      <span className="text-gray-600">[{t("Interactive Map Placeholder")}]</span>
    </div>
  );
}
