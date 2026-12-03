import React from "react";
import Link from "next/link";
import {ArrowRight} from "lucide-react";

const BASE = "inline-flex items-center justify-center gap-2.5 rounded-xl px-7 py-4 font-semibold transition-colors cursor-pointer " + "focus-visible:outline-2 focus-visible:outline-offset-2";

const VARIANTS = {
    primary: "group/btn bg-emerald-300 text-emerald-950 shadow-[0_0_50px_-8px_rgba(52,211,153,0.7)] " + "hover:bg-emerald-200 focus-visible:outline-emerald-300",
    secondary: "border border-white/15 bg-white/5 text-white backdrop-blur " + "hover:bg-white/10 hover:border-white/30 focus-visible:outline-white",
};

/** Link styled as a button. `arrow` adds a sliding arrow (primary only). */
const CtaButton = ({href, variant = "primary", icon: Icon, arrow = false, children}) => (
    <Link href={href} className={`${BASE} ${VARIANTS[variant]}`}>
        {Icon &&
            <Icon className="h-4 w-4" aria-hidden="true"/>
        }
        {children}
        {arrow && (
            <ArrowRight
                className="h-4 w-4 transition-transform group-hover/btn:translate-x-1"
                aria-hidden="true"
            />
        )}
    </Link>
);

export default CtaButton;