import React from "react";
import {cx} from "@/utils/cx";
import {pad} from "@/utils/pad";
import {COMMUTER_TONES} from "@/data/styles";

const TipCard = ({t, fmt, tip, index}) => {

    const {icon: Icon, tone = "teal", tag, title, text} = tip;
    const commuter = COMMUTER_TONES[tone] ?? COMMUTER_TONES.teal;

    return (
        <article
            className={cx("" +
                "group " +
                "relative " +
                "flex flex-col justify-between " +
                "h-full min-h-[340px]  " +
                "overflow-hidden " +
                "rounded-[32px] " +
                "p-6",
                commuter.card)}
        >
            {/* Oversized background icon */}
            <Icon
                aria-hidden="true"
                className={cx("" +
                    "pointer-events-none " +
                    "absolute -bottom-8 -right-8 " +
                    "h-44 w-44 " +
                    "transition-transform duration-500",
                    "group-hover:rotate-12 " +
                    "group-hover:scale-110 " +
                    "motion-reduce:transform-none",
                    commuter.mark
                )}
            />

            <div className="relative flex items-center justify-between">
                {tag ? (
                    <span className={cx("rounded-full px-3 py-1 text-xs font-bold", commuter.tag)}>
                        {t(tag)}
                    </span>
                ) : (
                    <span/>
                )}
                <span className="text-sm font-bold tabular-nums opacity-70" aria-hidden="true">
                    {fmt(pad(index + 1))}
                </span>
            </div>

            <div className="relative">
                <span className={cx("mb-4 flex h-12 w-12 items-center justify-center rounded-2xl", commuter.icon)}>
                    <Icon className="h-5 w-5" aria-hidden="true"/>
                </span>
                <h3 className="text-2xl font-black leading-tight tracking-tight">{t(title)}</h3>
                <p className={cx("mt-2 text-sm leading-relaxed", commuter.text)}>{t(text)}</p>
            </div>
        </article>
    );
};

export default TipCard;