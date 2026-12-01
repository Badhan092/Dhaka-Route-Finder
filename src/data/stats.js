import { BusFront, MapPin, Layers3, Route } from "lucide-react";

export const STAT_ITEMS = [
    { id: "buses",   Icon: BusFront, valueKey: "busesCount",   label: "Bus routes",     description: "Routes across Dhaka",      color: "emerald" },
    { id: "stops",   Icon: MapPin,   valueKey: "stopsCount",   label: "Distinct stops", description: "Connected locations",      color: "blue" },
    { id: "types",   Icon: Layers3,  valueKey: "typesCount",   label: "Service types",  description: "Different bus categories", color: "violet" },
    { id: "longest", Icon: Route,    valueKey: "longestStops", label: "Longest route",  description: "Stops on a single route",  color: "orange" },
];
