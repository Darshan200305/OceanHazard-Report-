import { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../hooks/useLanguage";

const STORAGE_KEY = "oceanwatch-safety-planner";

const PLANS = {
  waves: {
    label: "High waves",
    steps: [
      { id: "distance", text: "Move away from the shoreline, seawalls, piers, and rocks." },
      { id: "warnings", text: "Follow local warnings and stay behind safety barriers." },
      { id: "water", text: "Avoid swimming, boating, and entering the water." },
      { id: "phone", text: "Keep your phone charged and let someone know where you are." },
    ],
  },
  surge: {
    label: "Storm surge",
    steps: [
      { id: "inland", text: "Move inland or to higher ground when officials advise evacuation." },
      { id: "low-areas", text: "Stay clear of low-lying coasts, river mouths, and flooded roads." },
      { id: "go-bag", text: "Pack essential medication, water, documents, and a phone charger." },
      { id: "route", text: "Know your evacuation route and follow official updates." },
    ],
  },
  tide: {
    label: "Abnormal tide",
    steps: [
      { id: "alerts", text: "Check official tide and weather alerts before going near the coast." },
      { id: "flats", text: "Keep away from tidal flats, estuaries, and exposed reefs." },
      { id: "equipment", text: "Move vehicles and equipment away from low shoreline areas if safe." },
      { id: "observe", text: "Report unusual water levels from a safe distance." },
    ],
  },
  flooding: {
    label: "Coastal flooding",
    steps: [
      { id: "high-ground", text: "Move to higher ground and follow marked evacuation routes." },
      { id: "water", text: "Do not walk or drive through floodwater." },
      { id: "power", text: "Keep away from downed power lines and damaged electrical equipment." },
      { id: "updates", text: "Use official updates and reconnect with family once you are safe." },
    ],
  },
};

function readProgress() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : {};

    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("Saved checklist data is invalid.");
    }

    const progress = {};
    for (const [planId, completed] of Object.entries(parsed)) {
      const plan = PLANS[planId];
      if (
        !plan ||
        !Array.isArray(completed) ||
        !completed.every((stepId) => plan.steps.some((step) => step.id === stepId))
      ) {
        throw new Error("Saved checklist data is invalid.");
      }
      progress[planId] = completed;
    }

    return { progress, error: "" };
  } catch {
    return {
      progress: {},
      error: "Saved checklist progress could not be read. You can still use this planner for now.",
    };
  }
}

export default function CoastalSafetyPlanner() {
  const { t } = useLanguage();
  const [saved, setSaved] = useState(readProgress);
  const [selectedPlan, setSelectedPlan] = useState("waves");
  const plan = PLANS[selectedPlan];
  const completed = saved.progress[selectedPlan] || [];
  const completion = Math.round((completed.length / plan.steps.length) * 100);

  const updateCompleted = (stepId, isChecked) => {
    const nextCompleted = isChecked
      ? [...completed, stepId]
      : completed.filter((id) => id !== stepId);
    const nextProgress = { ...saved.progress, [selectedPlan]: nextCompleted };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextProgress));
      setSaved({ progress: nextProgress, error: "" });
    } catch {
      setSaved({
        progress: nextProgress,
        error: "Progress is available until you leave this page, but could not be saved in this browser.",
      });
    }
  };

  const resetPlan = () => {
    const nextProgress = { ...saved.progress };
    delete nextProgress[selectedPlan];

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextProgress));
      setSaved({ progress: nextProgress, error: "" });
    } catch {
      setSaved({
        progress: nextProgress,
        error: "Progress was reset for this page, but the change could not be saved in this browser.",
      });
    }
  };

  return (
    <section className="bg-gradient-to-b from-blue-50 to-white py-14">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-blue-600">
              {t("Coastwise preparedness")}
            </p>
            <h2 className="mb-2 text-3xl font-bold text-blue-900">{t("Build your safety plan")}</h2>
            <p className="max-w-2xl text-gray-600">
              {t("Choose a coastal hazard and check off practical steps. Your progress is saved on this device.")}
            </p>
          </div>
          <label className="grid gap-2 text-sm font-semibold text-gray-700">
            {t("Plan for")}
            <select
              className="rounded-lg border border-blue-200 bg-white px-4 py-3 text-gray-800 shadow-sm"
              value={selectedPlan}
              onChange={(event) => setSelectedPlan(event.target.value)}
            >
              {Object.entries(PLANS).map(([id, option]) => (
                <option key={id} value={id}>{t(option.label)}</option>
              ))}
            </select>
          </label>
        </div>

        <div className="safety-plan-card rounded-2xl border border-blue-100 bg-white p-6 shadow-lg md:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="mb-1 text-xl font-bold text-blue-900">{t(plan.label)}{t(" checklist")}</h3>
              <p className="text-sm text-gray-500">
                {completed.length} {t("of")} {plan.steps.length} {t("steps complete")}
              </p>
            </div>
            <button
              type="button"
              className="secondary-action rounded-lg border border-blue-200 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50"
              onClick={resetPlan}
              disabled={completed.length === 0}
            >
              {t("Reset checklist")}
            </button>
          </div>

          <div
            className="mb-6 h-2 overflow-hidden rounded-full bg-blue-100"
            role="progressbar"
            aria-label={`${t(plan.label)} ${t("checklist progress")}`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={completion}
          >
            <div
              className="h-full rounded-full bg-blue-600 transition-all"
              style={{ width: `${completion}%` }}
            />
          </div>

          <ul className="space-y-3">
            {plan.steps.map((step) => (
              <li key={step.id}>
                <label className="checklist-row flex cursor-pointer items-start gap-3 rounded-xl border border-gray-100 p-4 hover:border-blue-200 hover:bg-blue-50">
                  <input
                    className="mt-1 h-4 w-4 accent-blue-600"
                    type="checkbox"
                    checked={completed.includes(step.id)}
                    onChange={(event) => updateCompleted(step.id, event.target.checked)}
                  />
                  <span className={completed.includes(step.id) ? "text-gray-500 line-through" : "text-gray-700"}>
                    {t(step.text)}
                  </span>
                </label>
              </li>
            ))}
          </ul>

          {saved.error ? (
            <p className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-800" role="status">
              {t(saved.error)}
            </p>
          ) : null}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-5">
            <p className="mb-0 text-sm text-gray-500">
              {t("Always follow instructions from local emergency services.")}
            </p>
            <Link
              to="/report"
              className="font-semibold text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-900"
            >
              {t("Report a coastal hazard")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
