import { useLanguage } from "../hooks/useLanguage";

const COASTAL_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=85",
    alt: "Ocean waves rolling toward the coast",
    title: "Changing surf",
    caption: "Notice changing wave conditions before heading to the shore.",
  },
  {
    src: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=85",
    alt: "Blue ocean surface with a breaking wave",
    title: "Open water",
    caption: "Keep a safe distance from rough water and exposed edges.",
  },
  {
    src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",
    alt: "Coastal landscape beneath a wide sky",
    title: "Coastal communities",
    caption: "Prepared communities can respond faster when conditions change.",
  },
];

export default function CoastalPhotoGallery() {
  const { t } = useLanguage();

  return (
    <section className="bg-white py-14">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-blue-600">
              {t("Coastlines in focus")}
            </p>
            <h2 className="mb-0 text-3xl font-bold text-blue-900">{t("Know the coast. Respect the water.")}</h2>
          </div>
          <a
            className="text-sm text-gray-500 underline underline-offset-4 hover:text-blue-700"
            href="https://unsplash.com/license"
            target="_blank"
            rel="noreferrer"
          >
            {t("Representative imagery · Unsplash")}
          </a>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {COASTAL_IMAGES.map((image) => (
            <figure key={image.title} className="coastal-photo-card group relative h-72 overflow-hidden rounded-2xl bg-blue-100 shadow-md">
              <img
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                src={image.src}
                alt={t(image.alt)}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <figcaption
                className="absolute inset-x-0 bottom-0 p-5 pt-16 text-white"
                style={{ background: "linear-gradient(transparent, rgba(15, 23, 42, 0.92))" }}
              >
                <h3 className="mb-1 text-xl font-bold">{t(image.title)}</h3>
                <p className="mb-0 text-sm text-blue-50">{t(image.caption)}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
