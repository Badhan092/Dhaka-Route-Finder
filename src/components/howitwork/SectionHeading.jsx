import React from "react";
import {Sparkles,} from "lucide-react";

const SectionHeading = ({t}) => (
    <div className="mb-9 max-w-2xl">
        <div
            className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700 shadow-sm">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true"/>
            {t("why-us.badge")}
        </div>

        <h2
            id="why"
            className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl"
        >
            {t("why-us.title")}{" "}
            <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
                {t("why-us.highlight")}
            </span>
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {t("why-us.subtitle")}
        </p>
    </div>
);

export default SectionHeading;