import React from "react";
import {BusFront} from "lucide-react";


const CommuterHeading = ({t, title, description}) => (
    <div className="flex max-w-xl flex-col">
        <div
            className="
            inline-flex items-center gap-2
            w-fit
            rounded-full
            bg-teal-50
            px-3 py-1.5
            text-xs font-bold text-teal-800"
        >
            <BusFront className="h-3.5 w-3.5" aria-hidden="true"/>
            {t('commuter.tips.badge')}
        </div>
        <h2 className="mt-4 text-3xl font-black leading-[1.05] tracking-tight text-slate-900 sm:text-4xl">{title}</h2>
        {description && (<p className="mt-3 text-sm leading-relaxed text-slate-600">{description}</p>)}
    </div>
);


export default CommuterHeading;