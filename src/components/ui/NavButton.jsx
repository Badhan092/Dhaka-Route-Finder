import React from "react";
import {cx} from "@/utils/cx";

/** ---------------------
 * Nave Base
 * ----------------------- **/
const NAV_BASE =
    "flex h-12 w-12 items-center justify-center rounded-full transition-colors " +
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 " +
    "disabled:cursor-not-allowed disabled:opacity-35";

/** -----------------------
 * Nave Variants
 * ------------------------- **/
const NAV_VARIANTS = {
    outline: "border border-slate-300 bg-white text-slate-800 hover:border-teal-700 hover:text-teal-700",
    solid: "bg-teal-700 text-white hover:bg-teal-800",
};

const NavButton = ({ variant, label, icon: Icon, ...props }) => (
    <button
        type="button"
        aria-label={label}
        className={cx(NAV_BASE, NAV_VARIANTS[variant])}
        {...props}
    >
        <Icon className="h-5 w-5" aria-hidden="true" />
    </button>
);


export default NavButton;