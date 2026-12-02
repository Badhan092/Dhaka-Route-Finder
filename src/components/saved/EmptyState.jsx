import React from "react";
import Link from "next/link";
import {Bookmark, Search} from "lucide-react";

const EmptyState = () => (

    <div className="rounded-xl border border-slate-200 bg-white px-6 py-10 text-center shadow-sm sm:px-8 mt-5">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50">
            <Bookmark className="h-7 w-7 text-emerald-600"/>
        </div>

        <h2 className="mb-1 font-bold text-slate-800">
            Nothing saved yet
        </h2>

        <p className="mx-auto mb-5 max-w-sm text-xs leading-relaxed text-slate-500">
            Click the "Save" button on any bus or route result to bookmark it here for quick access.
        </p>

        <Link
            href="/"
            className="
            inline-flex items-center justify-center gap-2
            rounded
            bg-emerald-600
            px-5 py-3
            text-sm
            font-semibold
            text-white
            shadow-sm
            transition-colors
            hover:bg-emerald-700
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-emerald-500
            focus-visible:ring-offset-2"
        >
            <Search className="h-5 w-5"/>
            Search Buses
        </Link>
    </div>
);

export default EmptyState;