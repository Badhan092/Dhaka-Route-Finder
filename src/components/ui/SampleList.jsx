import React from "react";

import {cx} from "@/utils/cx";
import {getInitial} from "@/utils/getInitial";

const SampleList = ({samples, theme}) => (

    <ul className="mt-5 space-y-2">
        {samples.map((name, i) => (
            <li
                key={`${name}-${i}`}
                className={cx("flex items-center gap-2.5 text-[13px] font-semibold", theme.row)}
            >
                <span
                    aria-hidden="true"
                    className={cx("flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[11px] font-black", theme.badges[i % theme.badges.length])}>
                    {getInitial(name)}
                </span>
                <span className="truncate" title={name}>{name}</span>
            </li>
        ))}
    </ul>
);

export default SampleList;