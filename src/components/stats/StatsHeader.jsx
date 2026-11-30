import React from "react";
import {Activity} from "lucide-react";

const StatsHeader = ({t}) => (

    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
            <div className="mb-2.5 flex items-center gap-2">
                <div className="relative flex h-2.5 w-2.5">
                    <span
                        className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-30"/>
                    <span className="relative h-2.5 w-2.5 rounded-full bg-emerald-500"/>
                </div>
                <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-emerald-700">
                    {t("network_intelligence")}
                </div>
            </div>

            <h2 className="text-2xl font-black tracking-[-0.045em] text-slate-950 sm:text-3xl">
                {t("dhaka_at_a_glance")}
                <span className="text-emerald-500">.</span>
            </h2>

            <p className="mt-1.5 text-xs text-slate-500 sm:text-sm">
                {t("discover_numbers")}
            </p>
        </div>

        <div
            className="hidden items-center gap-2 rounded-full border border-emerald-100 bg-white px-3.5 py-2 shadow-sm sm:flex">
            <Activity size={14} className="text-emerald-600"/>
            <span className="text-[10px] font-bold text-slate-600">
                {t("dataset_overview")}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"/>
        </div>
    </div>
);


export default StatsHeader;