import {Bookmark, Layers, MapPinned, Armchair, Bus, Repeat, Route, Snowflake} from "lucide-react";


//Stat Themes
export const STAT_THEMES = {
    emerald: {
        card: "bg-gradient-to-br from-[#ECFDF5] via-[#F0FDF9] to-white border-emerald-100",
        icon: "bg-emerald-500 text-white shadow-emerald-200",
        number: "text-emerald-950",
        label: "text-emerald-950",
        description: "text-emerald-800/60",
        accent: "bg-emerald-500",
        glow: "bg-emerald-400/20",
        tag: "text-emerald-700 bg-emerald-100/80",
    },
    blue: {
        card: "bg-gradient-to-br from-[#EFF6FF] via-[#F5FAFF] to-white border-blue-100",
        icon: "bg-blue-500 text-white shadow-blue-200",
        number: "text-blue-950",
        label: "text-blue-950",
        description: "text-blue-800/60",
        accent: "bg-blue-500",
        glow: "bg-blue-400/20",
        tag: "text-blue-700 bg-blue-100/80",
    },
    violet: {
        card: "bg-gradient-to-br from-[#F5F3FF] via-[#FAF8FF] to-white border-violet-100",
        icon: "bg-violet-500 text-white shadow-violet-200",
        number: "text-violet-950",
        label: "text-violet-950",
        description: "text-violet-800/60",
        accent: "bg-violet-500",
        glow: "bg-violet-400/20",
        tag: "text-violet-700 bg-violet-100/80",
    },
    orange: {
        card: "bg-gradient-to-br from-[#FFF7ED] via-[#FFFAF5] to-white border-orange-100",
        icon: "bg-orange-500 text-white shadow-orange-200",
        number: "text-orange-950",
        label: "text-orange-950",
        description: "text-orange-800/60",
        accent: "bg-orange-500",
        glow: "bg-orange-400/20",
        tag: "text-orange-700 bg-orange-100/80",
    },
};


//Steps Tones
export const STEP_TONES = {
    emerald: {
        card: "bg-emerald-50 border-emerald-200",
        icon: "bg-emerald-600 text-white",
        chip: "bg-emerald-100 text-emerald-800",
        glow: "bg-emerald-300/40"
    },
    sky: {
        card: "bg-sky-50 border-sky-200",
        icon: "bg-sky-600 text-white",
        chip: "bg-sky-100 text-sky-800",
        glow: "bg-sky-300/40"
    },
    amber: {
        card: "bg-amber-50 border-amber-200",
        icon: "bg-amber-500 text-white",
        chip: "bg-amber-100 text-amber-800",
        glow: "bg-amber-300/40"
    },
    rose: {
        card: "bg-rose-50 border-rose-200",
        icon: "bg-rose-500 text-white",
        chip: "bg-rose-100 text-rose-800",
        glow: "bg-rose-300/40"
    },
    teal: {
        card: "bg-teal-50 border-teal-200",
        icon: "bg-teal-600 text-white",
        chip: "bg-teal-100 text-teal-800",
        glow: "bg-teal-300/40"
    },
    violet: {
        card: "bg-violet-50 border-violet-200",
        icon: "bg-violet-600 text-white",
        chip: "bg-violet-100 text-violet-800",
        glow: "bg-violet-300/40"
    },
};


//Trip Planner
export const TripPlanner_STYLES = {
    section: [
        "relative isolate my-14 overflow-hidden",
        "rounded-[12px] border border-[#B9D5E8]/60",
        "bg-gradient-to-br from-[#183653] via-[#245477] to-[#4789A5]",
        "shadow-[0_18px_45px_-18px_rgba(30,64,100,0.30)]",
        "sm:mt-12 sm:rounded-2xl",
    ].join(" "),


    label: [
        "mb-2 flex items-center gap-2",
        "text-[10px] font-extrabold uppercase tracking-[0.13em] text-white/85",
    ].join(" "),

    submitButton: [
        "group flex h-[54px] w-full items-center justify-center gap-2.5",
        "rounded-xl px-6",
        "bg-gradient-to-r from-emerald-400 to-teal-400",
        "text-sm font-extrabold text-[#103B46]",
        "shadow-[0_8px_20px_rgba(20,184,166,0.20)]",
        "transition-all duration-300",
        "hover:-translate-y-0.5 hover:from-emerald-300 hover:to-teal-300",
        "disabled:translate-y-0 disabled:cursor-not-allowed",
        "disabled:from-slate-300 disabled:to-slate-300",
        "disabled:text-slate-500 disabled:shadow-none",
    ].join(" "),


};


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


//Service Types
export const SERVICE_ICONS = {
    "Semi-Sitting": Armchair,
    "Regular": Bus,
    "AC services": Snowflake,
    "Local service": Route,
    "Circular": Repeat,
};
export const SERVICE_THEMES = [
    {
        chip: "bg-emerald-100 text-emerald-700",
        border: "border-emerald-400",
        bar: "bg-emerald-500",
        hover: "hover:border-emerald-400"
    },
    {
        chip: "bg-sky-100 text-sky-700",
        border: "border-sky-400",
        bar: "bg-sky-500",
        hover: "hover:border-sky-400"
    },
    {
        chip: "bg-violet-100 text-violet-700",
        border: "border-violet-400",
        bar: "bg-violet-500",
        hover: "hover:border-violet-400"
    },
    {
        chip: "bg-amber-100 text-amber-700",
        border: "border-amber-400",
        bar: "bg-amber-500",
        hover: "hover:border-amber-400"
    },
    {
        chip: "bg-rose-100 text-rose-700",
        border: "border-rose-400",
        bar: "bg-rose-500",
        hover: "hover:border-rose-400"
    },
];
export const SERVICE_CARD_BASE = "group relative flex flex-col rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm " + "transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-slate-900/5 " + "motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-5 " + "w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2";


//HubStops Card
export const HUB_CARD_BASE = "group relative isolate flex h-full min-h-[320px] flex-col overflow-hidden rounded-[16px] border p-6 pb-8 " + "transition-all duration-300 hover:-translate-y-1 hover:shadow-xl motion-reduce:hover:translate-y-0 " + "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2";
export const HUB_STRIPE_COLORS = ["bg-amber-400", "bg-teal-500", "bg-sky-500", "bg-rose-400"];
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



//Commuter Tones
export const COMMUTER_TONES = {
    amber: {
        card: "bg-amber-300 text-amber-950",
        mark: "text-amber-950/10",
        tag: "bg-amber-950/10 text-amber-950",
        icon: "bg-amber-950 text-amber-300",
        text: "text-amber-950/80",
    },
    teal: {
        card: "bg-teal-800 text-white",
        mark: "text-white/10",
        tag: "bg-white/15 text-white",
        icon: "bg-white text-teal-800",
        text: "text-teal-50/90",
    },
    sky: {
        card: "bg-sky-200 text-sky-950",
        mark: "text-sky-950/10",
        tag: "bg-sky-950/10 text-sky-950",
        icon: "bg-sky-950 text-sky-200",
        text: "text-sky-950/80",
    },
    rose: {
        card: "bg-rose-200 text-rose-950",
        mark: "text-rose-950/10",
        tag: "bg-rose-950/10 text-rose-950",
        icon: "bg-rose-950 text-rose-200",
        text: "text-rose-950/80",
    },
};