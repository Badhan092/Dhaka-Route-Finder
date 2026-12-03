import React from "react";

const CtaBackdrop = () => (
    <>
        {/* Aurora glow */}
        <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-40 -left-32 -z-10 h-[30rem] w-[30rem] rounded-full bg-emerald-500/30 blur-3xl"
        />
        <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-48 right-0 -z-10 h-[32rem] w-[32rem] rounded-full bg-teal-400/20 blur-3xl"
        />

        {/* Cursor spotlight */}
        <div
            aria-hidden="true"
            className="cta-spotlight pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
    </>
);

export default CtaBackdrop;