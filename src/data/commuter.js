import {Clock, Wallet, MapPinned, Bookmark, Footprints, MessageCircle,} from "lucide-react";

export const DEFAULT_TIPS = [
    {
        icon: Clock,
        tone: "amber",
        tag: "Timing",
        title: "Leave before the rush",
        text: "Mornings and evenings are the busiest. Leave 20–30 minutes earlier and you will usually find a seat.",
    },
    {
        icon: MapPinned,
        tone: "teal",
        tag: "Route",
        title: "Check the stop list first",
        text: "Stop names are often spelled differently. Open the route page and confirm your stop is really on it.",
    },
    {
        icon: Wallet,
        tone: "sky",
        tag: "Fare",
        title: "Keep small change ready",
        text: "Fares depend on distance. Small notes make paying quick and avoid arguments over change.",
    },
    {
        icon: MessageCircle,
        tone: "rose",
        tag: "Onboard",
        title: "Tell the helper your stop",
        text: "Say your stop name when you board. The helper can call it out before you arrive.",
    },
    {
        icon: Bookmark,
        tone: "amber",
        tag: "Shortcut",
        title: "Save the routes you use",
        text: "Tap Save on a bus you ride often, so your daily routes are one tap away.",
    },
    {
        icon: Footprints,
        tone: "teal",
        tag: "Boarding",
        title: "Board where it stops",
        text: "Wait at the marked stop and step back from the road. Buses rarely stop for you in between.",
    },
];