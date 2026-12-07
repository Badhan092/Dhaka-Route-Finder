import React from "react";
import {Bus, MapPin, Compass} from "lucide-react";
import {useLanguage} from "@/context/LanguageContext";
import {convertToBanglaNumber} from "@/utils/convertToBanglaNumber";

const facts = [
    {Icon: MapPin, tint: "bg-rose-500/10 text-rose-600", label: "All DMP Corridors"},
    {Icon: Compass, tint: "bg-amber-500/15 text-amber-600", label: "Verified Stoppages"},
];

// Bangladesh flag colors
const FLAG_GREEN = "#006a4e";
const FLAG_RED = "#f42a41";

const HeroBanner = ({filteredCount}) => {

    const {t, language} = useLanguage();
    const isBn = language === "bn";
    const fmt = (n) => (isBn ? convertToBanglaNumber(n) : n);

    return (
        <section
            className="
            relative
            isolate
            -mt-4 mb-8
            overflow-hidden
            rounded-xl border border-emerald-900/15
            bg-gradient-to-br from-[#f8f3ea] via-[#f2ece3] to-emerald-50 p-6 text-emerald-950
            sm:p-10 md:min-h-[320px]"
        >

            {/* Dhaka City Outline - Right Center */}
            <img
                src="/images/dhaka-outline.png"
                alt=""
                aria-hidden="true"
                draggable={false}
                className="
                pointer-events-none
                absolute right-0 top-20
                h-auto w-[100%] max-w-[680px]
                -translate-y-[40%]
                select-none
                object-contain
                opacity-50"
            />

            {/* Gradient Overlay */}
            <div
                aria-hidden="true"
                className="
                pointer-events-none
                absolute inset-0 z-[1]
                bg-gradient-to-r from-[#f8f3ea]/95 via-[#f2ece3]/20 to-emerald-50/35"
            />

            {/* Decorative Emerald Glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -left-16 z-[2] h-80 w-80 rounded-full bg-emerald-500/20 blur-3xl"
            />

            {/* Fine dot grid, fades out toward the bus */}
            <div
                aria-hidden="true"
                className="dots pointer-events-none absolute inset-0 z-[2] opacity-60"
            />

            {/* Bus Image - Over Dhaka Outline (animation lives in global CSS: .hb-bus) */}
            <img
                src="/images/brtc-bus.png"
                alt=""
                aria-hidden="true"
                draggable={false}
                className="
                bus-icon
                pointer-events-none
                absolute right-[10%] top-[180px] z-[3] hidden
                h-[195px] w-auto
                -translate-y-[42%]
                select-none
                object-contain
                md:block lg:h-[245px]"
            />

            {/* Content */}
            <div className="relative z-10 max-w-2xl">

                {/* Live chip */}
                <div
                    className="
                    mb-6 px-3.5 py-1.5
                    inline-flex items-center gap-2
                    rounded-full
                    bg-emerald-800
                    text-xs font-medium text-emerald-50"
                >
                    <span className="relative flex h-2 w-2">
                        <span
                            className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-75 motion-reduce:animate-none"/>
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-rose-500"/>
                    </span>
                    {t("hero.badge")}
                </div>

                {/* Headline */}
                <h1 className="text-4xl font-black leading-[1.12] tracking-[-0.03em] sm:text-4xl lg:text-5xl">
                    <span
                        className="bg-clip-text py-[0.12em] text-transparent [-webkit-box-decoration-break:clone] [box-decoration-break:clone]"
                        style={{backgroundImage: `linear-gradient(95deg, ${FLAG_GREEN} 0%, ${FLAG_GREEN} 45%, ${FLAG_RED} 100%)`}}
                    >
                        {t("hero.titleBefore")} {t("hero.titleHighlight")} {t("hero.titleAfter")}
                    </span>
                </h1>

                <p className="mt-5 max-w-lg text-sm leading-relaxed text-slate-700 sm:text-base">
                    {t("hero.description")}
                </p>

                {/* Glass dock */}
                <div className="stat-card">
                    <div className="segment" role="status" aria-live="polite">
                        <span
                            className="flex h-10 w-10 items-center justify-center rounded-md bg-emerald-800 text-emerald-50">
                            <Bus className="h-6 w-6" aria-hidden="true"/>
                        </span>
                        <div className="leading-none">
                            <div className="text-3xl font-black tabular-nums tracking-tight">
                                {fmt(filteredCount)}
                            </div>
                            <div className="mt-1 text-[11px] font-medium text-slate-600">
                                {t("Showing")} {t("buses")}
                            </div>
                        </div>
                    </div>

                    {facts.map(({Icon, tint, label}) => (
                        <div key={label} className="segment text-xs font-semibold text-slate-700">
                            <span className={`flex h-9 w-9 items-center justify-center rounded-sm ${tint}`}>
                                <Icon className="h-5 w-5" aria-hidden="true"/>
                            </span>
                            <span>{t(label)}</span>
                        </div>
                    ))}
                </div>
            </div>

        </section>
    );
};

export default HeroBanner;