import React from "react";
import Link from "next/link";
import {MoveRight, Sparkles,} from "lucide-react";


const styles = {
    tripChip: [
        "group inline-flex items-center gap-2",
        "rounded-full border border-white/20 bg-white/10 px-3.5 py-2",
        "text-[11px] font-medium text-white/90 backdrop-blur-sm",
        "transition-all duration-200",
        "hover:border-white/50 hover:bg-white/20 hover:text-white",
    ].join(" "),
}

const ROUTES_PATH = "/routes";

const PopularTrips = ({commutes, title, t}) => (

    <div className="mt-7 border-t border-white/20 pt-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-3">
            <div className="flex items-center gap-2">
                <Sparkles size={14} className="text-amber-300"/>
                <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-white/75">
                    {title}
                </span>
            </div>

            <div className="flex flex-1 flex-wrap gap-2">
                {commutes.map(({from, to}) => (
                    <Link
                        key={`${from}-${to}`}
                        href={{
                            pathname: ROUTES_PATH,
                            query: {from: t(from), to: t(to)},
                        }}
                        className={styles.tripChip}
                    >
                        <span>{t(from)}</span>
                        <MoveRight
                            size={13}
                            className="text-sky-200 transition-transform group-hover:translate-x-1"
                        />
                        <span>{t(to)}</span>
                    </Link>
                ))}
            </div>
        </div>
    </div>
);

export default PopularTrips;