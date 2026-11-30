import { BusFront, MapPin, Layers3, Route } from "lucide-react";

export const STAT_ITEMS = [
    { id: "buses",   Icon: BusFront, valueKey: "busesCount",   label: "Bus routes",     description: "Routes across Dhaka",      color: "emerald" },
    { id: "stops",   Icon: MapPin,   valueKey: "stopsCount",   label: "Distinct stops", description: "Connected locations",      color: "blue" },
    { id: "types",   Icon: Layers3,  valueKey: "typesCount",   label: "Service types",  description: "Different bus categories", color: "violet" },
    { id: "longest", Icon: Route,    valueKey: "longestStops", label: "Longest route",  description: "Stops on a single route",  color: "orange" },
];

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