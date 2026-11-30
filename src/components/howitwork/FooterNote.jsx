import React from "react";

const FooterNote = ({t}) => (

    <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
        <p className="text-xs text-slate-600">
            <span className="font-bold text-emerald-700">{t("less_confusion")}</span>{" "}
            {t("more_confident_journeys")}
        </p>
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
            {t("made_for_dhaka_commuters")}
            <span className="text-base" aria-hidden="true">🚌</span>
        </div>
    </div>
);

export default FooterNote;