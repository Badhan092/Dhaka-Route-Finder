import React from "react";

import {Banknote} from "lucide-react";
import {TONES} from "@/data/styles";

import IconBadge from "@/components/ui/IconBadge";
import BentoCard from "@/components/Layouts/Cards/BentoCard";

const FareCard = ({t}) => {

    return (
        <BentoCard tone="amber">
            <IconBadge icon={Banknote} className={TONES.amber.icon}/>
            <p className="mt-5 text-3xl font-black tracking-tight text-slate-900">৳10 – ৳45</p>
            <h3 className="mt-1 text-sm font-bold text-slate-900">{t("why_fare_title")}</h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">{t("why_fare_desc")}</p>
        </BentoCard>
    );
};

export default FareCard;