import React from "react";
import {ArrowIcon} from "@/lib/icons";
import {cx, focusRing, baseButton} from "@/lib/ui";

import FooterBrand from "@/components/Layouts/Footer/FooterBrand";


const FooterIntro = ({t}) => {

    return (
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div>
                <FooterBrand/>

                <h2 className="mt-8 max-w-2xl text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl">
                    {t('footer.title.before')} <br/>{" "}
                    <span className="bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent">
                    {t('footer.title.after')}
                    </span>
                </h2>
            </div>

            <div className="max-w-sm">
                <p className="text-sm leading-relaxed">
                    {t('footer.details')}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                        href="/buses"
                        className={cx(baseButton, "gap-2 bg-white font-semibold text-slate-950 hover:bg-emerald-300", focusRing)}
                    >
                        {t('footer.button.one')}
                        <ArrowIcon className="h-4 w-4"/>
                    </a>
                    <a
                        href="/routes"
                        className={cx(baseButton, "border border-white/15 font-medium text-slate-200 hover:bg-white/5", focusRing)}
                    >
                        {t('footer.button.two')}
                    </a>
                </div>
            </div>
        </div>
    );
}

export default FooterIntro;