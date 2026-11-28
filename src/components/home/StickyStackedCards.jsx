import { useEffect, useRef } from "react";
import Link from "next/link";
import {  Search,GitCompare,Bookmark,ArrowRight, MapPinned,Layers,Banknote,} from "lucide-react";

import { useLanguage } from "@/context/LanguageContext";
import { convertToBanglaNumber } from "@/utils/convertToBanglaNumber";

import SectionHead from "@/components/Layouts/SectionHead";



const STICKY_TOP = 96; 
const STACK_GAP = 16;

const TONES = {
  emerald: {
    card: "bg-emerald-50 border-emerald-200",
    icon: "bg-emerald-600 text-white",
    chip: "bg-emerald-100 text-emerald-800",
    glow: "bg-emerald-300/40",
  },
  sky: {
    card: "bg-sky-50 border-sky-200",
    icon: "bg-sky-600 text-white",
    chip: "bg-sky-100 text-sky-800",
    glow: "bg-sky-300/40",
  },
  amber: {
    card: "bg-amber-50 border-amber-200",
    icon: "bg-amber-500 text-white",
    chip: "bg-amber-100 text-amber-800",
    glow: "bg-amber-300/40",
  },
  rose: {
    card: "bg-rose-50 border-rose-200",
    icon: "bg-rose-500 text-white",
    chip: "bg-rose-100 text-rose-800",
    glow: "bg-rose-300/40",
  },
  teal: {
    card: "bg-teal-50 border-teal-200",
    icon: "bg-teal-600 text-white",
    chip: "bg-teal-100 text-teal-800",
    glow: "bg-teal-300/40",
  },
  violet: {
    card: "bg-violet-50 border-violet-200",
    icon: "bg-violet-600 text-white",
    chip: "bg-violet-100 text-violet-800",
    glow: "bg-violet-300/40",
  },
};

const STEPS = [
  {
    id: "search",
    icon: Search,
    tone: "emerald",
    href: "#trip-planner",
    chips: ["step_search_chip1", "step_search_chip2", "step_search_chip3"],
  },
  {
    id: "compare",
    icon: GitCompare,
    tone: "sky",
    href: "#all-buses",
    chips: ["step_compare_chip1", "step_compare_chip2", "step_compare_chip3"],
  },
  {
    id: "hubs",
    icon: MapPinned,
    tone: "amber",
    href: "#hubs",
    chips: [
      "step_hubs_chip1",
      "step_hubs_chip2",
      "step_hubs_chip3",
      "step_hubs_chip4",
    ],
  },
  {
    id: "services",
    icon: Layers,
    tone: "rose",
    href: "#service-types",
    chips: ["step_services_chip1", "step_services_chip2", "step_services_chip3"],
  },
  {
    id: "fare",
    icon: Banknote,
    tone: "teal",
    href: "#all-buses",
    chips: ["step_fare_chip1", "step_fare_chip2", "step_fare_chip3"],
  },
  {
    id: "save",
    icon: Bookmark,
    tone: "violet",
    href: "/saved",
    chips: ["step_save_chip1", "step_save_chip2", "step_save_chip3"],
  },
];


const StickyStackedCards = ({ steps = STEPS }) => {
  
  const wrapRefs = useRef([]);
  const innerRefs = useRef([]);

  const { t, language } = useLanguage();
  const isBn = language === "bn";
  const fmt = (n) => (isBn ? convertToBanglaNumber(n) : n);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;

    const update = () => {
      raf = 0;
      const count = wrapRefs.current.length;

      for (let i = 0; i < count - 1; i++) {
        const next = wrapRefs.current[i + 1];
        const inner = innerRefs.current[i];
        if (!next || !inner) continue;

        const stickyLine = STICKY_TOP + (i + 1) * STACK_GAP;
        const gap = next.getBoundingClientRect().top - stickyLine;

        // 0 = next card far away, 1 = next card fully covering this one
        const progress = Math.min(1, Math.max(0, 1 - gap / (inner.offsetHeight || 1)));

        inner.style.transform = `scale(${1 - progress * 0.06})`;
        inner.style.filter = `brightness(${1 - progress * 0.06})`;
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [steps.length]);

  return (
    <section className="relative my-14">
      <SectionHead
        id="how-to-use"
        eyebrow={t("convenient_badge")}
        title={t("convenient_title")}
        subtitle={t("convenient_des")}
      />

      <div className="relative">
        {steps.map((step, i) => {
          const Icon = step.icon;
          const tone = TONES[step.tone];
          const number = fmt(String(i + 1).padStart(2, "0"));

          return (
            <div
              key={step.id}
              ref={(el) => (wrapRefs.current[i] = el)}
              className="sticky mb-6 last:mb-0"
              style={{ top: STICKY_TOP + i * STACK_GAP, zIndex: i + 1 }}
            >
              <article
                ref={(el) => (innerRefs.current[i] = el)}
                className={`relative origin-top overflow-hidden rounded-3xl border p-6 shadow-[0_10px_40px_-12px_rgba(15,23,42,0.18)] will-change-transform sm:p-10 ${tone.card}`}
              >
                {/* decorative glow */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full blur-3xl ${tone.glow}`}
                />

                {/* big number */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-6 top-4 select-none text-7xl font-black text-slate-900/5 sm:text-9xl"
                >
                  {number}
                </span>

                <div className="relative grid gap-8 md:grid-cols-[auto_1fr] md:items-center">
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl shadow-lg sm:h-20 sm:w-20 ${tone.icon}`}
                  >
                    <Icon className="h-8 w-8 sm:h-10 sm:w-10" strokeWidth={2} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-slate-500">
                      {t("step_label")} {number}
                    </p>

                    <h3 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
                      {t(`step_${step.id}_title`)}
                    </h3>

                    <p className="mt-3 max-w-xl leading-relaxed text-slate-600">
                      {t(`step_${step.id}_text`)}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {step.chips.map((key) => (
                        <span
                          key={key}
                          className={`rounded-full px-3 py-1 text-xs font-medium ${tone.chip}`}
                        >
                          {t(key)}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={step.href}
                      className="group mt-6 inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700"
                    >
                      {t(`step_${step.id}_cta`)}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default StickyStackedCards;