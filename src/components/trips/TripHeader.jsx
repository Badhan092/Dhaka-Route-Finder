import React from "react";
import {Navigation} from "lucide-react";

const TripHeader = ({title, description, statusLabel}) => (

    <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

        <div className="flex items-center gap-3.5">
            <div
                className="
                flex shrink-0 items-center justify-center
                h-12 w-12
                rounded-2xl border border-white/25
                bg-white/15
                text-white
                shadow-lg
                shadow-slate-950/10
                backdrop-blur-md">
                <Navigation size={22} strokeWidth={2.2}/>
            </div>

            <div>
                <h2 id="trip" className="text-xl font-black tracking-tight text-white sm:text-2xl">
                    {title}
                    <span className="text-sky-200">.</span>
                </h2>
                <p className="mt-1 text-[11px] leading-relaxed text-sky-100/80 sm:text-sm">
                    {description}
                </p>
            </div>
        </div>

        <div
            className="hidden items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 backdrop-blur-md sm:flex">
            <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_0_3px_rgba(110,231,183,0.15)]"/>
            <span className="text-[10px] font-bold text-white/90">{statusLabel}</span>
        </div>
    </div>
);


export default TripHeader;