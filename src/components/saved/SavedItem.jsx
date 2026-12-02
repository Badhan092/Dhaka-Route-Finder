import React from "react";
import Link from "next/link";
import {Trash2, ArrowRight} from "lucide-react";

const SavedItem = ({item, onRemove}) => (
    <article
        className="
        flex
        items-center
        justify-between
        gap-3
        rounded-xl
        border
        border-slate-200
        bg-white
        p-4
        shadow-sm
        transition-all
        hover:border-emerald-200
        hover:shadow-md"
    >
        {/* Item Information */}
        <div className="min-w-0 flex-1">
            <Link
                href={item.href}
                className="block truncate text-sm font-bold text-slate-900 transition-colors hover:text-emerald-600"
            >
                {item.label}
            </Link>

            <p className="mt-1 text-xs text-slate-400">
                Bookmarked in this browser
            </p>
        </div>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1">
            <Link
                href={item.href}
                aria-label={`Open ${item.label}`}
                title="Open"
                className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-emerald-50 hover:text-emerald-600"
            >
                <ArrowRight className="h-4 w-4"/>
            </Link>

            <button
                type="button"
                onClick={() => onRemove(item)}
                aria-label={`Remove ${item.label} from saved items`}
                title="Remove"
                className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-500"
            >
                <Trash2 className="h-4 w-4"/>
            </button>
        </div>
    </article>
);

export default SavedItem;