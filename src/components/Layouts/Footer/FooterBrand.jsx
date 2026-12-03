import React from "react";
import {BusIcon} from "@/lib/icons"
import {cx, focusRing} from "@/lib/ui";


const FooterBrand = () => {
    return (
        <a href="/" className={cx("inline-flex items-center gap-3 rounded-lg", focusRing)}>
            <span
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-400 shadow-lg shadow-emerald-500/20">
                <BusIcon className="h-5 w-5 text-slate-950"/>
            </span>
            <span className="leading-tight">
                <span className="block text-base font-semibold text-white">Dhaka Bus Finder</span>
                <span className="block text-sm text-slate-500">ঢাকা বাস ফাইন্ডার</span>
            </span>
        </a>
    );
}


export default FooterBrand;