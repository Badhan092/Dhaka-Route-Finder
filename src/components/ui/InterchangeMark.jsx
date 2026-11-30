import React from "react";
import {cx} from "@/utils/cx";

const InterchangeMark = ({theme}) => (
    <svg viewBox="0 0 56 28" aria-hidden="true" className="h-7 w-14">
        <line
            x1="0"
            y1="14"
            x2="56"
            y2="14"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
            className={theme.markerLine}
        />
        <circle
            cx="28"
            cy="14"
            r="9"
            strokeWidth="4"
            className={cx(theme.markerFill, theme.markerRing)}
        />
    </svg>
);

export default InterchangeMark;