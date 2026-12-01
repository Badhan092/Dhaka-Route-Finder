import React from "react";
import {cx} from "@/utils/cx"

const ProgressBar = ({fill, className = "w-full"}) => (
    <div
        className={cx("h-1.5 overflow-hidden rounded-full bg-slate-200", className)}
        aria-hidden="true"
    >
        <div
            className="h-full rounded-full bg-teal-700 transition-[width] duration-300 motion-reduce:transition-none"
            style={{width: `${fill}%`}}
        />
    </div>
);

export default ProgressBar;