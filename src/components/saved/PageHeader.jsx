import React from "react";
import {Bookmark,} from "lucide-react";

const PageHeader = ({count}) => (

    <div className="mb-6 flex items-center justify-between gap-3">

        <div className="flex items-center gap-2">
            <Bookmark className="h-6 w-6 text-emerald-600"/>
            <h1 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                Saved Routes & Buses
            </h1>
        </div>

        {count > 0 && (
            <span
                className="shrink-0 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                {count} {count === 1 ? "Saved" : "Saved"}
            </span>
        )}
    </div>
);

export default PageHeader;