import React from "react";
import {Bookmark, Check, Compass} from "lucide-react";

import {useLanguage} from "@/context/LanguageContext";
import {handleMouseMove} from "@/utils/handleMouseMove";
import {POINTS} from "@/data/layout";

import CtaBackdrop from "@/components/cta/CtaBackdrop";
import CtaButton from "@/components/cta/CtaButton";
import CtaCardStack from "@/components/cta/CtaCardStack";

const ACTIONS = [
    {id: "saved", href: "/saved", labelKey: "cta.button.one", icon: Bookmark, variant: "primary", arrow: true},
    {id: "browse", href: "/#all-buses", labelKey: "cta.button.two", icon: Compass, variant: "secondary"},
];


const CtaBand = () => {

    const {t} = useLanguage();

    return (
        <section
            aria-labelledby="cta"
            onMouseMove={handleMouseMove}
            className="
            group
            relative
            isolate
            overflow-hidden
            mt-20
            rounded-[1.2rem]
            border border-white/10 bg-[#04130e] text-white
            p-8 sm:p-12 lg:p-16"
        >
            <CtaBackdrop/>

            <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-10">
                {/* Left: copy + actions */}
                <div>
                    <span
                        className="
                        inline-flex items-center gap-2
                        rounded-full
                        border
                        border-emerald-300/25
                        bg-emerald-300/10
                        py-1 pl-2.5 pr-3.5
                        text-sm
                        font-medium
                        text-emerald-200
                        backdrop-blur"
                    >
                        <Bookmark className="h-3.5 w-3.5" aria-hidden="true"/>
                        {t("cta.badge")}
                    </span>

                    <h2
                        id="cta"
                        className=
                            "pt-6
                            max-w-2xl
                            bg-gradient-to-b
                            from-white
                            to-emerald-100/70
                            bg-clip-text
                            text-2xl
                            font-semibold
                            leading-[1.1]
                            tracking-tight
                            text-transparent
                            text-balance
                            sm:text-3xl
                            lg:text-4xl"
                    >
                        {t("cta.title")}
                    </h2>

                    <p className="pt-3 max-w-xl text-md leading-relaxed text-emerald-50/70">
                        {t("cta.details")}
                    </p>

                    <ul className="pt-6 flex flex-wrap gap-2.5">
                        {POINTS.map((point) => (
                            <li key={point}
                                className="
                                inline-flex items-center gap-2
                                rounded-full
                                border
                                border-white/10
                                bg-white/5
                                py-1.5
                                pl-2
                                pr-4
                                text-sm
                                text-emerald-50/90
                                backdrop-blur">

                                <span
                                    className="
                                    inline-flex items-center justify-center
                                    h-5 w-5
                                    rounded-full
                                    bg-emerald-300/20
                                    text-emerald-300"
                                >
                                    <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true"/>
                                </span>
                                {t(point)}
                            </li>
                        ))}
                    </ul>

                    <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                        {ACTIONS.map(({id, labelKey, ...props}) => (
                            <CtaButton key={id} {...props}>
                                {t(labelKey)}
                            </CtaButton>
                        ))}
                    </div>
                </div>

                <CtaCardStack/>
            </div>
        </section>
    );
};

export default CtaBand;