import React from "react";


const GlassCard = ({className = "", active = false, delay = "0s", children}) => (
    <div className={`absolute ${className}`}>
        <div
            className={`cta-float flex items-center gap-4 rounded-2xl border p-4 backdrop-blur-xl ${
                active
                    ? "border-emerald-300/40 bg-white/10 shadow-[0_20px_60px_-15px_rgba(52,211,153,0.45)]"
                    : "border-white/10 bg-white/5"
            }`}
            style={{animationDelay: delay}}
        >
            {children}
        </div>
    </div>
);

export default GlassCard;