import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import BusImage from "./BusImage";
import FareBadge from "../FareBadge";
import SaveButton from "../ui/SaveButton";
import { useLanguage } from "@/context/LanguageContext";
import { convertToBanglaNumber } from "@/utils/convertToBanglaNumber";

const MAX_VIA_STOPS = 3;

/**
 * Ticket-style bus card.
 * - Route rail: origin → via dots → destination. On hover a yellow "bus" dot
 *   drives along the rail (the one memorable moment; disabled for reduced motion).
 * - Perforated stub at the bottom holds fare + actions.
 * - Whole card is clickable via a stretched link; SaveButton sits above it.
 *
 * NOTE: the notch circles use `bg-[#E6F0EC]`. Change it to match the page
 * background behind your grid so the "punched" ticket edges blend in.
 */
const BusCard = ({ bus }) => {
  const { t, language } = useLanguage();

  const isBn = language === "bn";
  const fmt = (n) => (isBn ? convertToBanglaNumber(n) : n);

  const stops = bus.stops || [];
  const firstStop = stops[0];
  const lastStop = stops.length > 1 ? stops[stops.length - 1] : null;
  const middleStops = stops.slice(1, -1);
  const viaStops = middleStops.slice(0, MAX_VIA_STOPS);
  const hasMoreStops = middleStops.length > MAX_VIA_STOPS;

  const title = isBn && bus.bn ? bus.bn : bus.name;
  const subtitle = isBn ? bus.name : bus.bn;

  const href = `/buses/${bus.slug}`;
  const type = bus.type || bus.service_type;

  const viaText = t("busCard.via").replace(
    "{stops}",
    viaStops.map((stop) => t(stop)).join(", ") + (hasMoreStops ? "…" : "")
  );

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_1px_0_rgba(15,23,42,0.04)] transition-shadow duration-300 focus-within:ring-2 focus-within:ring-teal-600 hover:shadow-[0_12px_30px_-12px_rgba(15,23,42,0.25)]">
      {/* ───────── Main body ───────── */}
      <div className="flex flex-1 flex-col p-5">
        {bus.image && (
          <div className="mb-4 overflow-hidden rounded-2xl">
            <BusImage src={bus.image} alt={title} />
          </div>
        )}

        <div className="mb-3 flex items-center justify-between gap-2">
          {type ? (
            <span className="inline-flex items-center gap-1.5 rounded-md bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-900 ring-1 ring-inset ring-amber-300/70">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" aria-hidden="true" />
              {t(type)}
            </span>
          ) : (
            <span />
          )}
          <span className="text-xs font-medium tabular-nums text-slate-500">
            {t("busCard.stops").replace("{n}", fmt(stops.length))}
          </span>
        </div>

        <h3 className="text-xl font-bold leading-snug tracking-tight text-slate-900">
          {/* stretched link: makes the entire card clickable */}
          <Link
            href={href}
            className="outline-none after:absolute after:inset-0 after:content-['']"
          >
            {title}
          </Link>
        </h3>

        {subtitle && (
          <p className="mt-0.5 text-sm text-slate-500">{subtitle}</p>
        )}

        {/* ───────── Route rail ───────── */}
        {firstStop && (
          <div className="mt-5">
            <div className="flex items-start justify-between gap-4">
              <p className="min-w-0 flex-1 truncate text-sm font-semibold text-slate-900">
                {t(firstStop)}
              </p>
              {lastStop && (
                <p className="min-w-0 flex-1 truncate text-right text-sm font-semibold text-slate-900">
                  {t(lastStop)}
                </p>
              )}
            </div>

            {lastStop && (
              <div className="relative my-2.5 h-3" aria-hidden="true">
                {/* track */}
                <div className="absolute inset-x-1.5 top-1/2 -translate-y-1/2 border-t-2 border-dashed border-slate-300" />

                {/* stop dots */}
                <div className="relative flex h-full items-center justify-between">
                  <span className="h-3 w-3 rounded-full border-2 border-slate-900 bg-white" />
                  {viaStops.map((stop, i) => (
                    <span
                      key={`${stop}-${i}`}
                      className="h-1.5 w-1.5 rounded-full bg-slate-400"
                    />
                  ))}
                  <span className="h-3 w-3 rounded-full bg-teal-700 ring-2 ring-teal-700/20" />
                </div>

                {/* the bus */}
                <span className="absolute left-0 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-amber-400 ring-2 ring-white transition-[left] duration-700 ease-out motion-reduce:transition-none group-hover:left-[calc(100%-0.75rem)]" />
              </div>
            )}

            {viaStops.length > 0 && (
              <p className="line-clamp-1 text-xs text-slate-500">{viaText}</p>
            )}
          </div>
        )}
      </div>

      {/* ───────── Perforation ───────── */}
      <div className="relative h-0 border-t-2 border-dashed border-slate-200" aria-hidden="true">
        <span className="absolute -left-3 -top-3 h-6 w-6 rounded-full border border-slate-200 bg-[#E6F0EC]" />
        <span className="absolute -right-3 -top-3 h-6 w-6 rounded-full border border-slate-200 bg-[#E6F0EC]" />
      </div>

      {/* ───────── Stub ───────── */}
      <div className="flex flex-col gap-3 px-5 py-4">
        <FareBadge fareText={bus.fare_text} />

        <div className="relative z-10 flex items-center gap-2">
          <SaveButton item={{ id: bus.slug, label: bus.name, href }} />
          <span
            className="ml-auto flex h-9 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-full bg-teal-700 pl-4 pr-3 text-xs font-semibold text-white transition-colors group-hover:bg-teal-800"
            aria-hidden="true"
          >
            {t("View Route")}
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none" />
          </span>
        </div>
      </div>
    </article>
  );
};

export default BusCard;