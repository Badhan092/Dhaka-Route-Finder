import React from "react";
import GlassCard from "@/components/Layouts/Cards/GlassCard";

const RouteCard = (props) => (
    <GlassCard {...props}>
        <span
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-base font-bold text-emerald-200">
            24
        </span>
        <span className="flex flex-1 items-center">
            {[0, 1, 2, 3].map((i) => (
                <React.Fragment key={i}>
                    <span
                        className={`h-2.5 w-2.5 shrink-0 rounded-full ${i < 3 ? "bg-white/40" : "bg-emerald-300"}`}/>
                    {i < 3 && <span className="h-px flex-1 bg-white/20"/>}
                </React.Fragment>
            ))}
        </span>
    </GlassCard>
);


export default RouteCard;