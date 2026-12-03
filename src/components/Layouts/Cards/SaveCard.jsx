import React from "react";
import {Bookmark} from "lucide-react";

import GlassCard from "@/components/Layouts/Cards/GlassCard";

const SavedCard = (props) => (
    <GlassCard {...props}>
        <span
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-300/15 text-emerald-300">
            <Bookmark className="h-5 w-5" fill="currentColor" aria-hidden="true"/>
        </span>
        <span className="flex-1 space-y-2.5">
            <span className="block h-2.5 w-2/3 rounded-full bg-white/30"/>
            <span className="block h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <span className="block h-full w-3/5 rounded-full bg-emerald-300/70"/>
            </span>
        </span>
    </GlassCard>
);


export default SavedCard;