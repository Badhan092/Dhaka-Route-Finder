import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { useLanguage } from "@/context/LanguageContext";
import { convertToBanglaNumber } from "@/utils/convertToBanglaNumber";

const MAX_SAMPLES = 3;

/* Full class strings so Tailwind can see them */
const THEMES = {
  featured: {
    card: "border-teal-900 bg-teal-800 text-white hover:shadow-teal-950/30",
    ghost: "text-teal-700/70",
    markerLine: "text-amber-400",
    markerFill: "fill-teal-800",
    markerRing: "stroke-white",
    rank: "bg-white/10 text-teal-50",
    title: "text-white",
    subtitle: "text-teal-100/80",
    chip: "bg-amber-400 text-amber-950",
    row: "text-teal-50",
    more: "text-amber-300",
    cta: "text-white",
    ctaBtn: "bg-amber-400 text-amber-950",
    badges: [
      "bg-amber-400 text-amber-950",
      "bg-white text-teal-900",
      "bg-sky-300 text-sky-950",
      "bg-rose-300 text-rose-950",
    ],
  },
  default: {
    card: "border-slate-200 bg-white text-slate-900 hover:border-teal-300 hover:shadow-teal-950/10",
    ghost: "text-slate-100",
    markerLine: "text-teal-600",
    markerFill: "fill-white",
    markerRing: "stroke-slate-900",
    rank: "bg-slate-100 text-slate-600",
    title: "text-slate-900",
    subtitle: "text-slate-500",
    chip: "bg-teal-50 text-teal-800",
    row: "text-slate-700",
    more: "text-teal-700",
    cta: "text-slate-900",
    ctaBtn: "bg-teal-700 text-white",
    badges: [
      "bg-amber-100 text-amber-900",
      "bg-teal-100 text-teal-900",
      "bg-sky-100 text-sky-900",
      "bg-rose-100 text-rose-900",
    ],
  },
};

// Transit-line stripe along the bottom edge
const STRIPE = ["bg-amber-400", "bg-teal-500", "bg-sky-500", "bg-rose-400"];

/** Transit-map "interchange" symbol: a line passing through a ringed stop. */
const InterchangeMark = ({ theme }) => (
  <svg viewBox="0 0 56 28" aria-hidden="true" className="h-7 w-14">
    <line
      x1="0" y1="14" x2="56" y2="14"
      stroke="currentColor" strokeWidth="5" strokeLinecap="round"
      className={theme.markerLine}
    />
    <circle
      cx="28" cy="14" r="9" strokeWidth="4"
      className={`${theme.markerFill} ${theme.markerRing}`}
    />
  </svg>
);

const HubCard = ({ hub, index }) => {
  const { t, language } = useLanguage();

  const isBn = language === "bn";
  const fmt = (n) => (isBn ? convertToBanglaNumber(n) : n);

  const theme = THEMES[index === 0 ? "featured" : "default"];
  const samples = (hub.sample || []).slice(0, MAX_SAMPLES);
  const remaining = Math.max(0, hub.n - samples.length);

  const hubName = t(hub.name);
  const ariaLabel = t("hubs.ariaLabel")
    .replace("{n}", fmt(hub.n))
    .replace("{name}", hubName);

  return (
    <Link
      href={{ pathname: "/buses", query: { stop: hub.name } }}
      aria-label={ariaLabel}
      className={`group relative isolate flex h-full min-h-[320px] flex-col overflow-hidden rounded-[28px] border p-6 pb-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 ${theme.card}`}
    >
      {/* Oversized bus-count numeral (decorative; the real count is in the chip) */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-8 -right-3 -z-10 select-none text-[9.5rem] font-black leading-none tracking-tighter ${theme.ghost}`}
      >
        {fmt(hub.n)}
      </span>

      {/* Top row */}
      <div className="flex items-center justify-between">
        <InterchangeMark theme={theme} />
        <span className={`rounded-md px-2 py-1 text-xs font-bold tabular-nums ${theme.rank}`}>
          #{fmt(index + 1)}
        </span>
      </div>

      {/* Name */}
      <h3 className={`mt-5 text-3xl font-black leading-[1.05] tracking-tight ${theme.title}`}>
        {hubName}
      </h3>
      <p className={`mt-1.5 text-sm ${theme.subtitle}`}>{t("Major bus interchange")}</p>

      <span className={`mt-4 inline-flex w-fit items-center rounded-full px-3 py-1 text-sm font-bold tabular-nums ${theme.chip}`}>
        {fmt(hub.n)} {hub.n === 1 ? t("bus") : t("buses")}
      </span>

      {/* Sample services as "line" badges */}
      <ul className="mt-5 space-y-2">
        {samples.map((name, i) => (
          <li key={name} className={`flex items-center gap-2.5 text-[13px] font-semibold ${theme.row}`}>
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[11px] font-black ${theme.badges[i % theme.badges.length]}`}
              aria-hidden="true"
            >
              {name.trim().charAt(0).toUpperCase()}
            </span>
            <span className="truncate" title={name}>{name}</span>
          </li>
        ))}
        {remaining > 0 && (
          <li className={`pl-[34px] text-xs font-bold ${theme.more}`}>
            {t("hubs.more").replace("{n}", fmt(remaining))}
          </li>
        )}
      </ul>

      {/* Footer */}
      <div className="mt-auto flex items-center justify-between pt-6">
        <span className={`text-sm font-bold ${theme.cta}`}>{t("Explore buses")}</span>
        <span
          className={`flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none ${theme.ctaBtn}`}
          aria-hidden="true"
        >
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      {/* Transit-line stripe; thickens on hover */}
      <div
        className="absolute inset-x-0 bottom-0 flex h-1.5 transition-[height] duration-300 group-hover:h-2.5 motion-reduce:transition-none"
        aria-hidden="true"
      >
        {STRIPE.map((c) => (
          <span key={c} className={`flex-1 ${c}`} />
        ))}
      </div>
    </Link>
  );
};

export default HubCard;