import React from "react";
import {STAT_THEMES} from "@/data/styles";
import {ArrowUpRight} from "lucide-react";

const StatCard = ({item, index, value, t, fmt}) => {


    const {Icon, label, description, color} = item;
    const theme = STAT_THEMES[color];

    return (

        <div
            className={`
            group 
            relative 
            isolate 
            overflow-hidden 
            rounded-[16px] border p-4 
            shadow-[0_3px_15px_rgba(15,23,42,0.035)] 
            transition-all 
            duration-300 
            ease-out 
            hover:-translate-y-1 
            hover:shadow-[0_16px_35px_-15px_rgba(15,23,42,0.15)] 
            sm:p-6
            ${theme.card}`}
        >
            <div
                aria-hidden="true"
                className={`
                pointer-events-none absolute 
                -right-10 -top-12 
                h-36 w-36 
                rounded-full 
                blur-3xl 
                transition-all 
                duration-500 
                group-hover:scale-150 
                ${theme.glow}`
                }
            />

            {/* Top row */}
            <div className="relative flex items-center justify-between">
                <div
                    className={`
                    flex items-center justify-center 
                    h-11 w-11 
                    rounded-[8px] 
                    shadow-md 
                    transition-all 
                    duration-300 
                    group-hover:-rotate-6 
                    group-hover:scale-110 
                    ${theme.icon}`}
                >
                    <Icon size={21} strokeWidth={2.2}/>
                </div>

                <span
                    className={`
                    flex items-center justify-center
                    h-8 w-8  
                    rounded-full border border-white 
                    backdrop-blur-[2px] 
                    transition-all 
                    duration-300 
                    group-hover:-translate-y-0.5 
                    group-hover:translate-x-0.5 
                    ${theme.tag}`}
                >
                    <ArrowUpRight size={16}/>
                </span>
            </div>

            {/* Content */}
            <div className="relative mt-7 sm:mt-9">

                <p
                    className={`
                    text-[36px] 
                    font-black 
                    leading-none tracking-[-0.07em] 
                    tabular-nums 
                    sm:text-[44px] 
                    ${theme.number}`}
                >
                    {fmt(Number(value || 0).toLocaleString("en-US"))}
                </p>

                <h3
                    className={`
                    mt-3 
                    text-[12px] 
                    font-extrabold 
                    sm:text-sm 
                    ${theme.label}`}
                >
                    {t(label)}
                </h3>

                <p
                    className={`
                    mt-1.5 
                    text-[10px] 
                    font-medium 
                    leading-relaxed 
                    sm:text-xs 
                    ${theme.description}`}
                >
                    {t(description)}
                </p>
            </div>

            {/* Bottom accent */}
            <div className="relative mt-5 h-1 overflow-hidden rounded-full bg-white/80">
                <div className={`h-full w-1/3 rounded-full transition-all duration-500 group-hover:w-full ${theme.accent}`}/>
            </div>

            {/* Index */}
            <span className="absolute bottom-5 right-5 text-[10px] font-black tracking-widest opacity-20">
                {fmt(String(index + 1).padStart(2, "0"))}
            </span>
        </div>
    );
};


export default StatCard;