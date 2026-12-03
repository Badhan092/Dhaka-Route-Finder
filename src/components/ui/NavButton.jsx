import React from "react";
import {cx, navBase,navVariants } from "@/lib/ui";

const NavButton = ({ variant, label, icon: Icon, ...props }) => (
    <button
        type="button"
        aria-label={label}
        className={cx(navBase, navVariants[variant])}
        {...props}
    >
        <Icon className="h-5 w-5" aria-hidden="true" />
    </button>
);


export default NavButton;