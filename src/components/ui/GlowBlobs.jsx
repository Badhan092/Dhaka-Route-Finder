import React from "react";

const GlowBlobs = () => (
    <>
        <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-28 -top-36 z-0 h-[380px] w-[380px] rounded-full bg-sky-300/20 blur-[90px]"
        />
        <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 -left-20 z-0 h-[350px] w-[350px] rounded-full bg-cyan-200/15 blur-[90px]"
        />
    </>
);

export default GlowBlobs;