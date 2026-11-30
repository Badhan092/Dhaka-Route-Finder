import React from "react";

const BackgroundImage = () => (
    <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
        <img
            src="/images/hero-background.jpg"
            alt=""
            className="h-full w-full object-cover object-left opacity-[0.40] grayscale mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#183653]/75 via-[#245477]/75 to-[#4789A5]/70"/>
    </div>
);

export default BackgroundImage;