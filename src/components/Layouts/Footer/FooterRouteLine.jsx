import React from "react";

import {ArrowIcon, BusIcon} from "@/lib/icons";
import {cx, dot, align, focusRing, dashedTrack, dashedGlow} from "@/lib/ui";

import {Footer_Stops} from "@/data/layout";


function getPosition(index, total) {
    if (index === 0) return "first";
    if (index === total - 1) return "last";
    return "middle";
}

function Stop({stop, position}) {
    return (
        <li>
            <a
                href={stop.href}
                className={cx("group flex flex-col gap-3 rounded", align[position], focusRing)}
            >
                <span
                    aria-hidden="true"
                    className={position === "middle" ? dot.middle : dot.end}
                />
                <span
                    className="
                    text-[11px]
                    font-medium
                    text-slate-300
                    transition-colors
                    group-hover:text-emerald-300
                    sm:text-sm
                    motion-reduce:transition-none">
                    {stop.label}
                </span>
            </a>
        </li>
    );
}

const FooterRouteLine = ({t}) => {
    return (
        <div className="mt-16">
            <div className="relative">

                {/* Dashed track */}
                <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-[7px] h-px"
                    style={dashedTrack}
                />

                {/* Dashed glow, strongest in the middle */}
                <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-[7px] h-px"
                    style={dashedGlow}
                />

                {/* Moving bus */}
                <div
                    aria-hidden="true"
                    className="
                    dbf-bus
                    pointer-events-none
                    absolute top-[-9px] z-20
                    -ml-4
                    flex items-center justify-center
                    h-8 w-8
                    rounded-full
                    bg-emerald-400
                    text-slate-950
                    shadow-[0_0_28px_rgba(52,211,153,0.65)]"
                >
                    <BusIcon className="h-4 w-4"/>
                </div>

                <ul className="relative z-10 flex justify-between">
                    {Footer_Stops.map((stop, i) => (
                        <Stop
                            key={stop.label}
                            stop={stop}
                            position={getPosition(i, Footer_Stops.length)}
                        />
                    ))}
                </ul>
            </div>

            <p className="mt-10 text-sm">
                {t("footer.report.text")}{" "}
                <a
                    href="/report"
                    className={cx(
                        "" +
                        "inline-flex items-center gap-1 " +
                        "rounded " +
                        "font-medium " +
                        "text-emerald-300 " +
                        "underline " +
                        "decoration-emerald-300/30 " +
                        "underline-offset-4 " +
                        "transition-colors " +
                        "hover:text-emerald-200 " +
                        "hover:decoration-emerald-200 " +
                        "motion-reduce:transition-none",
                        focusRing
                    )}
                >
                    {t("footer.report.link")}
                    <ArrowIcon className="h-3.5 w-3.5"/>
                </a>
            </p>
        </div>
    );
};

export default FooterRouteLine;