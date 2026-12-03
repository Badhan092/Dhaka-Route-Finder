import React from "react";
import {useLanguage} from "@/context/LanguageContext";
import {convertToBanglaNumber} from "@/utils/convertToBanglaNumber";

import {STAT_ITEMS} from "@/data/stats";

import StatsHeader from "@/components/stats/StatsHeader";
import StatCard from "@/components/stats/StatCard";


const StatsStrip = ({
                        busesCount = 0,
                        stopsCount = 0,
                        typesCount = 0,
                        longestStops = 0,
                    }) => {

    const {t, language} = useLanguage();
    const isBn = language === "bn";
    const fmt = (n) => (isBn ? convertToBanglaNumber(n) : n);

    /** -----------------------------------------
     * item's `valueKey` (see data/stats.js)
     * ---------------------------------------- **/
    const values = {busesCount, stopsCount, typesCount, longestStops};

    return (
        <section
            aria-label="Dhaka bus network statistics"
            className="my-14 sm:mt-16"
        >

            <StatsHeader t={t}/>

            <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
                {STAT_ITEMS.map((item, index) => (
                    <StatCard
                        key={item.id}
                        t={t}
                        fmt={fmt}
                        item={item}
                        index={index}
                        value={values[item.valueKey]}
                    />
                ))}
            </div>
        </section>
    );
};

export default StatsStrip;