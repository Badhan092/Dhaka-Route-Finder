import React from "react";

const FooterBottom = ({t, year}) => {
    return (
        <>
            <div
                className="mt-8 flex flex-col items-start justify-between gap-3 text-xs text-slate-500 sm:flex-row sm:items-center">
                <p>© {year} Dhaka Bus Finder. All rights reserved.</p>
                <p>{t("footer.copyright")}</p>
            </div>

            {/* Oversized wordmark, fading into the page edge */}
            <div aria-hidden="true" className="pointer-events-none mt-6 select-none overflow-hidden">
                <p
                    className="
                    translate-y-[10%]
                    bg-gradient-to-b from-white/25 to-transparent
                    bg-clip-text
                    text-center
                    text-[clamp(3rem,12vw,10rem)]
                    font-black
                    leading-none
                    tracking-tighter
                    text-transparent"
                >
                    {t("Bus Finder")}
                </p>
            </div>
        </>
    );
}

export default FooterBottom;