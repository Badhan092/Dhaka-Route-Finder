import React from "react";
import {cx} from "@/utils/cx";


const GhostNumeral = ({theme, children}) => (
    <span
        aria-hidden="true"
        className={cx(
            "pointer-events-none absolute -bottom-8 -right-3 -z-10 select-none",
            "text-[9.5rem] font-black leading-none tracking-tighter",
            theme.ghost
        )}
    >
    {children}
  </span>
);


export default GhostNumeral;