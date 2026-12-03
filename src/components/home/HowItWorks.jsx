import React from "react";
import {useLanguage} from "@/context/LanguageContext";

import {GRID_BACKGROUND_STYLE, WIDE_CARDS} from "@/data/styles";

import RouteStopsCard from "@/components/Layouts/Cards/RouteStopsCard";
import FareCard from "@/components/Layouts/Cards/FareCard";
import LanguageCard from "@/components/Layouts/Cards/LanguageCard";
import WideCard from "@/components/Layouts/Cards/WideCard";

import SectionHeading from "@/components/howitwork/SectionHeading";
import FooterNote from "@/components/howitwork/FooterNote";


const HowItWorks = () => {

    const {t} = useLanguage();

    return (
        <section
            aria-labelledby="why"
            className="relative isolate overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-8 lg:p-12"
        >
            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 opacity-[0.4]"
                style={GRID_BACKGROUND_STYLE}
            />
            <SectionHeading t={t}/>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-4 md:gap-5">
                <RouteStopsCard t={t}/>
                <FareCard t={t}/>
                <LanguageCard t={t}/>
                {WIDE_CARDS.map((card) => (
                    <WideCard
                        t={t}
                        key={card.id}
                        card={card}
                    />
                ))}
            </div>

            <FooterNote t={t}/>
        </section>
    );
};

export default HowItWorks;