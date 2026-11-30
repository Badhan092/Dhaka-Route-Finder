import { Search, GitCompare, Bookmark, MapPinned, Layers, Banknote } from "lucide-react";

export const STEP_TONES = {
    emerald: { card: "bg-emerald-50 border-emerald-200", icon: "bg-emerald-600 text-white", chip: "bg-emerald-100 text-emerald-800", glow: "bg-emerald-300/40" },
    sky:     { card: "bg-sky-50 border-sky-200",         icon: "bg-sky-600 text-white",     chip: "bg-sky-100 text-sky-800",         glow: "bg-sky-300/40" },
    amber:   { card: "bg-amber-50 border-amber-200",     icon: "bg-amber-500 text-white",   chip: "bg-amber-100 text-amber-800",     glow: "bg-amber-300/40" },
    rose:    { card: "bg-rose-50 border-rose-200",       icon: "bg-rose-500 text-white",    chip: "bg-rose-100 text-rose-800",       glow: "bg-rose-300/40" },
    teal:    { card: "bg-teal-50 border-teal-200",       icon: "bg-teal-600 text-white",    chip: "bg-teal-100 text-teal-800",       glow: "bg-teal-300/40" },
    violet:  { card: "bg-violet-50 border-violet-200",   icon: "bg-violet-600 text-white",  chip: "bg-violet-100 text-violet-800",   glow: "bg-violet-300/40" },
};

export const STEPS = [
    { id: "search",   icon: Search,     tone: "emerald", href: "#trip-planner",  chips: ["step_search_chip1", "step_search_chip2", "step_search_chip3"] },
    { id: "compare",  icon: GitCompare, tone: "sky",     href: "#all-buses",     chips: ["step_compare_chip1", "step_compare_chip2", "step_compare_chip3"] },
    { id: "hubs",     icon: MapPinned,  tone: "amber",   href: "#hubs",          chips: ["step_hubs_chip1", "step_hubs_chip2", "step_hubs_chip3", "step_hubs_chip4"] },
    { id: "services", icon: Layers,     tone: "rose",    href: "#service-types", chips: ["step_services_chip1", "step_services_chip2", "step_services_chip3"] },
    { id: "fare",     icon: Banknote,   tone: "teal",    href: "#all-buses",     chips: ["step_fare_chip1", "step_fare_chip2", "step_fare_chip3"] },
    { id: "save",     icon: Bookmark,   tone: "violet",  href: "/saved",         chips: ["step_save_chip1", "step_save_chip2", "step_save_chip3"] },
];