'use client';

import React from 'react';
import {motion, useReducedMotion} from 'framer-motion';

const LanguageSwitcher = ({language, toggleLanguage}) => {

    const isEnglish = language === 'en';
    const reduceMotion = useReducedMotion();

    return (
        <motion.button
            type="button"
            role="switch"
            aria-checked={!isEnglish}
            onClick={toggleLanguage}
            aria-label={isEnglish ? 'Switch to Bangla' : 'Switch to English'}
            whileTap={reduceMotion ? undefined : {scale: 0.95}}
            transition={{type: 'spring', stiffness: 400, damping: 30}}
            className="
                group
                relative
                inline-flex shrink-0 items-center
                h-[35px]
                p-1
                rounded-lg border border-emerald-200
                bg-white
                shadow-sm
                transition-colors
                hover:border-emerald-300
                hover:bg-emerald-100/20
                focus:outline-none
                focus-visible:ring-2
                focus-visible:ring-emerald-500
                focus-visible:ring-offset-2
            "
        >
            {/* Sliding thumb */}
            <motion.span
                aria-hidden="true"
                initial={false}
                animate={{x: isEnglish ? 0 : 40}}
                transition={reduceMotion ? {duration: 0} : {type: 'spring', stiffness: 420, damping: 30, mass: 0.8}}
                className="
                    absolute left-1 top-1
                    h-[25px] w-10
                    rounded-md
                    bg-gradient-to-br from-emerald-500 to-emerald-600
                    shadow-sm
                    shadow-emerald-500/30
                "
            />

            {/* EN */}
            <span
                className={`
                    relative z-10 flex h-8 w-10 items-center justify-center
                    text-xs font-bold tracking-wide transition-colors duration-300
                    ${isEnglish ? 'text-white' : 'text-emerald-700/70'}
                `}>
                EN
            </span>

            {/* বাং */}
            <span
                className={`
                    relative z-10 flex h-8 w-10 items-center justify-center
                    text-xs font-bold transition-colors duration-300
                    ${!isEnglish ? 'text-white' : 'text-emerald-700/70'}
                `}>
                বাং
            </span>
        </motion.button>
    );
};

export default LanguageSwitcher;