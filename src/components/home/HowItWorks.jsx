import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import {
  ArrowUpRight,
  Banknote,
  Bookmark,
  Languages,
  Layers,
  MapPinned,
  Sparkles,
} from "lucide-react";

const SERVICE_CHIPS = [
  "semi_sitting",
  "general",
  "ac_service",
  "local_service",
  "circular",
];

const HUBS = ["Paltan", "Shahbag", "Mirpur 10", "Farmgate", "Airport"];

const ROUTE_STOPS = [
  "Mirpur 10",
  "Kazipara",
  "Farmgate",
  "Shahbag",
  "Motijheel",
];

const HowItWorks = () => {
  const { t } = useLanguage();

  return (
    <section
      aria-labelledby="why"
      className="relative isolate overflow-hidden rounded-[28px] border border-slate-200 bg-slate-50 px-5 py-9 sm:px-8 sm:py-12 lg:px-12 lg:py-14"
    >
      {/* subtle grid background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-[0.4]"
        style={{
          backgroundImage:"linear-gradient(to right,#e2e8f0 1px,transparent 1px),linear-gradient(to bottom,#e2e8f0 1px,transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage:"radial-gradient(ellipse at center, black 40%, transparent 75%)",
          WebkitMaskImage:"radial-gradient(ellipse at center, black 40%, transparent 75%)",
        }}
      />

      {/* Heading */}
      <div className="mb-9 max-w-2xl">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700 shadow-sm">
          <Sparkles className="h-3.5 w-3.5" />
          {t("why_us_badge")}
        </div>

        <h2
          id="why"
          className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl"
        >
          {t("why_us_title")}{" "}
          <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
            {t("why_us_highlight")}
          </span>
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {t("why_us_subtitle")}
        </p>
      </div>

      {/* Bento grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-4 md:gap-5">
        {/* 1. Route stops (large, dark) */}
        <article className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900 p-6 text-white shadow-xl shadow-emerald-900/20 md:col-span-2 md:row-span-2 sm:p-8">
          <div
            aria-hidden="true"
            className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-emerald-400/20 blur-3xl"
          />
          <div className="relative flex h-full flex-col">
            <div className="flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/20 backdrop-blur">
                <MapPinned className="h-5 w-5" />
              </span>
              <ArrowUpRight className="h-5 w-5 text-white/40 transition group-hover:text-white" />
            </div>

            <h3 className="mt-6 text-xl font-bold sm:text-2xl">
              {t("why_stops_title")}
            </h3>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-emerald-100/80">
              {t("why_stops_desc")}
            </p>

            {/* mini route timeline */}
            <ol className="relative mt-8 space-y-4 pl-6">
              <span
                aria-hidden="true"
                className="absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-emerald-300 via-emerald-400/50 to-emerald-300/10"
              />
              {ROUTE_STOPS.map((stop, i) => (
                <li key={stop} className="relative flex items-center gap-3">
                  <span
                    className={`absolute -left-6 h-3.5 w-3.5 rounded-full border-2 border-emerald-900 ${
                      i === 0 || i === ROUTE_STOPS.length - 1
                        ? "bg-amber-300 ring-4 ring-amber-300/20"
                        : "bg-emerald-300"
                    }`}
                  />
                  <span className="text-sm font-medium text-white/90">
                    {stop}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </article>

        {/* 2. Fare */}
        <article className="group relative overflow-hidden rounded-3xl border border-amber-100 bg-gradient-to-br from-amber-50 to-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-900/10">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500 text-white shadow-lg shadow-amber-500/30">
            <Banknote className="h-5 w-5" />
          </span>
          <p className="mt-5 text-3xl font-black tracking-tight text-slate-900">
            ৳10 – ৳45
          </p>
          <h3 className="mt-1 text-sm font-bold text-slate-900">
            {t("why_fare_title")}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            {t("why_fare_desc")}
          </p>
        </article>

        {/* 3. Bilingual */}
        <article className="group relative overflow-hidden rounded-3xl border border-sky-100 bg-gradient-to-br from-sky-50 to-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-sky-900/10">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-600 text-white shadow-lg shadow-sky-600/30">
            <Languages className="h-5 w-5" />
          </span>
          <div className="mt-5 inline-flex rounded-full bg-white p-1 text-xs font-bold shadow-sm ring-1 ring-sky-100">
            <span className="rounded-full bg-sky-600 px-3 py-1 text-white">
              বাংলা
            </span>
            <span className="px-3 py-1 text-slate-500">EN</span>
          </div>
          <h3 className="mt-3 text-sm font-bold text-slate-900">
            {t("why_lang_title")}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            {t("why_lang_desc")}
          </p>
        </article>

        {/* 4. Service types (wide) */}
        <article className="group relative overflow-hidden rounded-3xl border border-violet-100 bg-gradient-to-br from-violet-50 to-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-900/10 md:col-span-2">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white shadow-lg shadow-violet-600/30">
              <Layers className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                {t("why_types_title")}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                {t("why_types_desc")}
              </p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {SERVICE_CHIPS.map((key) => (
              <span
                key={key}
                className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-violet-700 ring-1 ring-violet-100"
              >
                {t(key)}
              </span>
            ))}
          </div>
        </article>

        {/* 5. Hubs (wide) */}
        <article className="group relative overflow-hidden rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-900/10 md:col-span-2">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-lg shadow-emerald-600/30">
              <MapPinned className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                {t("why_hubs_title")}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                {t("why_hubs_desc")}
              </p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {HUBS.map((h) => (
              <span
                key={h}
                className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-100"
              >
                {h}
              </span>
            ))}
          </div>
        </article>

        {/* 6. Save (wide) */}
        <article className="group relative overflow-hidden rounded-3xl border border-rose-100 bg-gradient-to-br from-rose-50 to-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-rose-900/10 md:col-span-2">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-500 text-white shadow-lg shadow-rose-500/30">
              <Bookmark className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                {t("why_save_title")}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                {t("why_save_desc")}
              </p>
            </div>
          </div>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-rose-600 ring-1 ring-rose-100">
            <Bookmark className="h-3.5 w-3.5" />
            {t("why_save_chip")}
          </div>
        </article>
      </div>

      {/* Bottom note */}
      <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
        <p className="text-xs text-slate-600">
          <span className="font-bold text-emerald-700">
            {t("less_confusion")}
          </span>{" "}
          {t("more_confident_journeys")}
        </p>
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
          {t("made_for_dhaka_commuters")}
          <span className="text-base">🚌</span>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;