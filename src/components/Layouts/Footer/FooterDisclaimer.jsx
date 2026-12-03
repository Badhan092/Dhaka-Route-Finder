import React from "react";

const FooterDisclaimer = ({t}) => {
    return (
        <div
            className="mt-12 flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 sm:items-center sm:px-6">
            <span className="relative mt-1.5 flex h-2.5 w-2.5 shrink-0 sm:mt-0">
                <span
                    className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70 motion-reduce:animate-none"/>
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400"/>
            </span>
            <p className="text-sm leading-relaxed">
                {t("footer.disclaimer")}
            </p>
        </div>
    );
}

export default FooterDisclaimer;