import React from "react";
import {ArrowUpRight, MapPinned,} from "lucide-react";


const RouteStopsCard = ({t}) => {


    const ROUTE_STOPS = ["Mirpur 10", "Kazipara", "Farmgate", "Shahbag", "Motijheel"];
    const lastIndex = ROUTE_STOPS.length - 1;

    const cx = (...classes) => classes.filter(Boolean).join(" ");

    return (
        <article
            className="
            group
            relative
            overflow-hidden
            rounded-3xl
            bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900 p-6
            text-white
            shadow-xl
            shadow-emerald-900/20
            sm:p-8
            md:col-span-2
            md:row-span-2"
        >
            <div
                aria-hidden="true"
                className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-emerald-400/20 blur-3xl"
            />

            <div className="relative flex h-full flex-col">
                <div className="flex items-center justify-between">
                    <span
                        className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/20 backdrop-blur">
                        <MapPinned
                            className="h-5 w-5"
                            aria-hidden="true"/>
                    </span>
                    <ArrowUpRight
                        aria-hidden="true"
                        className="h-5 w-5 text-white/40 transition group-hover:text-white"
                    />
                </div>

                <h3 className="mt-6 text-xl font-bold sm:text-2xl">{t("why_stops_title")}</h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-emerald-100/80">
                    {t("why_stops_desc")}
                </p>

                <ol className="relative mt-8 space-y-4 pl-6">
                    <span
                        aria-hidden="true"
                        className="
                        absolute
                        bottom-2
                        left-[7px]
                        top-2
                        w-px
                        bg-gradient-to-b
                        from-emerald-300
                        via-emerald-400/50
                        to-emerald-300/10"
                    />
                    {ROUTE_STOPS.map((stop, i) => {
                        const isEndpoint = i === 0 || i === lastIndex;
                        return (
                            <li key={stop} className="relative flex items-center gap-3">
                                <span
                                    aria-hidden="true"
                                    className={cx(
                                        "absolute -left-6 h-3.5 w-3.5 rounded-full border-2 border-emerald-900",
                                        isEndpoint ? "bg-amber-300 ring-4 ring-amber-300/20" : "bg-emerald-300"
                                    )}
                                />
                                <span className="text-sm font-medium text-white/90">{stop}</span>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </article>
    );
};


export default RouteStopsCard;