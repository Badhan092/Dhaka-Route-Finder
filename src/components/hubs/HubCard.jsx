"use client";

import Link from "next/link";

import {HUB_CARD_BASE, HUB_THEMES} from "@/data/styles";

import {cx} from "@/lib/ui";
import {useLanguage} from "@/context/LanguageContext";
import {convertToBanglaNumber} from "@/utils/convertToBanglaNumber";

import InterchangeMark from "@/components/ui/InterchangeMark";
import GhostNumeral from "@/components/ui/GhostNumeral";
import SampleList from "@/components/ui/SampleList";

import CardFooter from "@/components/Layouts/Cards/CardFooter";
import TransitStripe from "@/components/hubs/TransitStripe";


const MAX_SAMPLES = 3;

const HubCard = ({hub, index}) => {

    const {t, language} = useLanguage();

    const formatNumber = (n) => (language === "bn" ? convertToBanglaNumber(n) : n);
    const fillTemplate = (template, values) => Object.entries(values).reduce((text, [key, value]) => text.replaceAll(`{${key}}`, value), template);
    const getTheme = (index) => (index === 0 ? HUB_THEMES.featured : HUB_THEMES.default);

    const theme = getTheme(index);
    const samples = (hub.sample ?? []).slice(0, MAX_SAMPLES);
    const hubName = t(hub.name);
    const count = formatNumber(hub.n);
    const ariaLabel = fillTemplate(t("hubs.ariaLabel"), {n: count, name: hubName});


    return (

        <Link
            href={{pathname: "/buses", query: {stop: hub.name}}}
            aria-label={ariaLabel}
            className={cx(HUB_CARD_BASE, theme.card)}
        >
            <GhostNumeral theme={theme}>{count}</GhostNumeral>

            <div className="flex items-center justify-between">
                <InterchangeMark theme={theme}/>
                <span className={cx("rounded-md px-2 py-1 text-xs font-bold tabular-nums", theme.rank)}>
                    #{formatNumber(index + 1)}
                </span>
            </div>

            <h3 className={cx("mt-5 text-3xl font-black leading-[1.05] tracking-tight", theme.title)}>{hubName}</h3>
            <p className={cx("mt-1.5 text-sm", theme.subtitle)}>{t("Major bus interchange")}</p>
            <span className={cx("mt-4 inline-flex w-fit items-center rounded-full px-3 py-1 text-sm font-bold tabular-nums", theme.chip)}>
                {count} {hub.n === 1 ? t("bus") : t("buses")}
            </span>

            <SampleList samples={samples} theme={theme}/>
            <CardFooter label={t("Explore buses")} theme={theme}/>
            <TransitStripe/>

        </Link>
    );
};

export default HubCard;