import React from "react";
import {useLanguage} from "@/context/LanguageContext";
import FooterBackdrop from "@/components/Layouts/Footer/FooterBackdrop";
import FooterIntro from "@/components/Layouts/Footer/FooterIntro";
import FooterRouteLine from "@/components/Layouts/Footer/FooterRouteLine";
import FooterLinkColumns from "@/components/Layouts/Footer/FooterLinkColumns";
import FooterDisclaimer from "@/components/Layouts/Footer/FooterDisclaimer";
import FooterBottom from "@/components/Layouts/Footer/FooterBottom";


const Footer = () => {

    const year = new Date().getFullYear();
    const {t} = useLanguage();

    return (
        <footer className="relative mt-20 overflow-hidden bg-slate-950 text-slate-400">
            <FooterBackdrop/>

            <div className="relative mx-auto max-w-7xl px-4 pt-20 sm:px-6">
                <FooterIntro t={t}/>
                <FooterRouteLine t={t}/>
                <FooterLinkColumns t={t}/>
                <FooterDisclaimer t={t}/>
                <FooterBottom t={t} year={year}/>
            </div>
        </footer>
    );
}
export default Footer;