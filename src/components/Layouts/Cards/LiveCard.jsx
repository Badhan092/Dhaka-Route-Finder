import React from "react";
import GlassCard from "@/components/Layouts/Cards/GlassCard";


const LiveCard = (props) => (
    <GlassCard {...props} active>
        <span className="relative inline-flex h-12 w-12 shrink-0 items-center justify-center">
            <svg viewBox="0 0 48 48" className="absolute inset-0 -rotate-90" fill="none">
                <circle cx="24" cy="24" r="20" stroke="rgba(255,255,255,0.15)" strokeWidth="4"/>
                <circle cx="24" cy="24" r="20" stroke="#6ee7b7" strokeWidth="4" strokeLinecap="round"
                        strokeDasharray="125.6" strokeDashoffset="38"/>
            </svg>
            <span className="relative text-sm font-bold text-emerald-200">4</span>
        </span>
        <span className="flex-1 space-y-2">
            <span className="block h-2.5 w-4/5 rounded-full bg-white/40"/>
            <span className="block h-2 w-1/3 rounded-full bg-white/15"/>
        </span>
        <span className="relative flex h-2.5 w-2.5">
            <span
                className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300/70"/>
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-300"/>
        </span>
    </GlassCard>
);


export default LiveCard;