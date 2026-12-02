import { Search, GitCompare, Bookmark, MapPinned, Layers, Banknote } from "lucide-react";

export const STEPS = [
    { id: "search",   icon: Search,     tone: "emerald", href: "#trip-planner",  chips: ["step_search_chip1", "step_search_chip2", "step_search_chip3"] },
    { id: "compare",  icon: GitCompare, tone: "sky",     href: "#all-buses",     chips: ["step_compare_chip1", "step_compare_chip2", "step_compare_chip3"] },
    { id: "hubs",     icon: MapPinned,  tone: "amber",   href: "#hubs",          chips: ["step_hubs_chip1", "step_hubs_chip2", "step_hubs_chip3", "step_hubs_chip4"] },
    { id: "services", icon: Layers,     tone: "rose",    href: "#service-types", chips: ["step_services_chip1", "step_services_chip2", "step_services_chip3"] },
    { id: "fare",     icon: Banknote,   tone: "teal",    href: "#all-buses",     chips: ["step_fare_chip1", "step_fare_chip2", "step_fare_chip3"] },
    { id: "save",     icon: Bookmark,   tone: "violet",  href: "/saved",         chips: ["step_save_chip1", "step_save_chip2", "step_save_chip3"] },
];


export const POINTS = ["No account needed", "Saved in this browser", "Open a trip in one tap",]