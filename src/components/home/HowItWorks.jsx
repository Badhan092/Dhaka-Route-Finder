import React from "react";
import {useLanguage} from "@/context/LanguageContext";

import {GRID_BACKGROUND_STYLE, WIDE_CARDS} from "@/data/styles";

import RouteStopsCard from "@/components/cards/RouteStopsCard";
import FareCard from "@/components/cards/FareCard";
import LanguageCard from "@/components/cards/LanguageCard";
import WideCard from "@/components/cards/WideCard";

import SectionHeading from "@/components/howitwork/SectionHeading";
import FooterNote from "@/components/howitwork/FooterNote";


const HowItWorks = () => {

    const {t} = useLanguage();

    return (
        <section
            aria-labelledby="why"
            className="
            relative
            isolate
            overflow-hidden
            rounded-2xl
            border
            border-slate-200
            bg-slate-50
            px-5 py-9 sm:px-8 sm:py-12 lg:px-12 lg:py-14"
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
                    <WideCard key={card.id} card={card} t={t}/>
                ))}
            </div>

            <FooterNote t={t}/>
        </section>
    );
};

export default HowItWorks;