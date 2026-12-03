import React from "react";

import {Languages,} from "lucide-react";
import { TONES,} from "@/data/styles";

import BentoCard from "@/components/Layouts/Cards/BentoCard";
import IconBadge from "@/components/ui/IconBadge";


const LanguageCard = ({t}) => (
    <BentoCard tone="sky">
        <IconBadge icon={Languages} className={TONES.sky.icon}/>
        <div
            aria-hidden="true"
            className="mt-5 inline-flex rounded-full bg-white p-1 text-xs font-bold shadow-sm ring-1 ring-sky-100"
        >
            <span className="rounded-full bg-sky-600 px-3 py-1 text-white">বাংলা</span>
            <span className="px-3 py-1 text-slate-500">EN</span>
        </div>
        <h3 className="mt-3 text-sm font-bold text-slate-900">{t("why_lang_title")}</h3>
        <p className="mt-1 text-xs leading-relaxed text-slate-500">{t("why_lang_desc")}</p>
    </BentoCard>
);


export default LanguageCard;