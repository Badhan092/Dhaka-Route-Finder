import {Bookmark, Layers, MapPinned,} from "lucide-react";


//HowItWorks

const HUBS = ["Paltan", "Shahbag", "Mirpur 10", "Farmgate", "Airport"];

const SERVICE_CHIPS = ["semi_sitting", "general", "ac_service", "local_service", "circular"];

export const TONES = {
    amber: {
        card: "border-amber-100 bg-gradient-to-br from-amber-50 to-white hover:shadow-amber-900/10",
        icon: "bg-amber-500 shadow-amber-500/30",
    },
    sky: {
        card: "border-sky-100 bg-gradient-to-br from-sky-50 to-white hover:shadow-sky-900/10",
        icon: "bg-sky-600 shadow-sky-600/30",
    },
    violet: {
        card: "border-violet-100 bg-gradient-to-br from-violet-50 to-white hover:shadow-violet-900/10",
        icon: "bg-violet-600 shadow-violet-600/30",
        chip: "bg-white text-violet-700 ring-violet-100",
    },
    emerald: {
        card: "border-emerald-100 bg-white hover:shadow-emerald-900/10",
        icon: "bg-emerald-600 shadow-emerald-600/30",
        chip: "bg-emerald-50 text-emerald-700 ring-emerald-100",
    },
    rose: {
        card: "border-rose-100 bg-gradient-to-br from-rose-50 to-white hover:shadow-rose-900/10",
        icon: "bg-rose-500 shadow-rose-500/30",
        chip: "bg-white text-rose-600 ring-rose-100",
    },
};

export const WIDE_CARDS = [
    {
        id: "types",
        tone: "violet",
        icon: Layers,
        titleKey: "why_types_title",
        descKey: "why_types_desc",
        chips: SERVICE_CHIPS,
        translateChips: true,
    },
    {
        id: "hubs",
        tone: "emerald",
        icon: MapPinned,
        titleKey: "why_hubs_title",
        descKey: "why_hubs_desc",
        chips: HUBS,
        translateChips: false,
    },
    {
        id: "save",
        tone: "rose",
        icon: Bookmark,
        titleKey: "why_save_title",
        descKey: "why_save_desc",
        chips: ["why_save_chip"],
        translateChips: true,
        chipIcon: Bookmark,
    },
];

export const GRID_BACKGROUND_STYLE = {
    backgroundImage: "linear-gradient(to right,#e2e8f0 1px,transparent 1px),linear-gradient(to bottom,#e2e8f0 1px,transparent 1px)",
    backgroundSize: "44px 44px",
    maskImage: "radial-gradient(ellipse at center, black 40%, transparent 75%)",
    WebkitMaskImage: "radial-gradient(ellipse at center, black 40%, transparent 75%)",
};










//HubStops Card
export const HUB_STRIPE_COLORS = ["bg-amber-400", "bg-teal-500", "bg-sky-500", "bg-rose-400"];

export const HUB_CARD_BASE =
    "group relative isolate flex h-full min-h-[320px] flex-col overflow-hidden rounded-[16px] border p-6 pb-8 " +
    "transition-all duration-300 hover:-translate-y-1 hover:shadow-xl motion-reduce:hover:translate-y-0 " +
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2";

export const HUB_THEMES = {
    featured: {
        card: "border-teal-900 bg-teal-800 text-white hover:shadow-teal-950/30",
        ghost: "text-teal-700/70",
        markerLine: "text-amber-400",
        markerFill: "fill-teal-800",
        markerRing: "stroke-white",
        rank: "bg-white/10 text-teal-50",
        title: "text-white",
        subtitle: "text-teal-100/80",
        chip: "bg-amber-400 text-amber-950",
        row: "text-teal-50",
        more: "text-amber-300",
        cta: "text-white",
        ctaBtn: "bg-amber-400 text-amber-950",
        badges: [
            "bg-amber-400 text-amber-950",
            "bg-white text-teal-900",
            "bg-sky-300 text-sky-950",
            "bg-rose-300 text-rose-950",
        ],
    },
    default: {
        card: "border-slate-200 bg-white text-slate-900 hover:border-teal-300 hover:shadow-teal-950/10",
        ghost: "text-slate-100",
        markerLine: "text-teal-600",
        markerFill: "fill-white",
        markerRing: "stroke-slate-900",
        rank: "bg-slate-100 text-slate-600",
        title: "text-slate-900",
        subtitle: "text-slate-500",
        chip: "bg-teal-50 text-teal-800",
        row: "text-slate-700",
        more: "text-teal-700",
        cta: "text-slate-900",
        ctaBtn: "bg-teal-700 text-white",
        badges: [
            "bg-amber-100 text-amber-900",
            "bg-teal-100 text-teal-900",
            "bg-sky-100 text-sky-900",
            "bg-rose-100 text-rose-900",
        ],
    },
};