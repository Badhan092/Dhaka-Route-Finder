import React from "react";

const LanguageSwitcher = ({language, toggleLanguage}) => {

    const isEnglish = language === 'en';

    return (
        <button
            type="button"
            role="switch"
            aria-checked={!isEnglish}
            onClick={toggleLanguage}
            aria-label={isEnglish ? 'Switch to Bangla' : 'Switch to English'}
            className="
            group
            relative
            inline-flex h-[35px] shrink-0 items-center
            rounded-lg border border-emerald-200 bg-white p-1
            shadow-sm
            transition-colors
            hover:border-emerald-300
            hover:bg-emerald-100/20
            focus:outline-none
            focus-visible:ring-2
            focus-visible:ring-emerald-500
            focus-visible:ring-offset-2
            active:scale-95
      "
        >
            {/* Sliding thumb */}
            <span
                aria-hidden="true"
                className={`
                absolute 
                left-1 top-1 h-[25px] w-10 
                rounded-md
                bg-gradient-to-br from-emerald-500 to-emerald-600
                shadow-sm shadow-emerald-500/30
                transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]
                ${isEnglish ? 'translate-x-0' : 'translate-x-10'}`}
            />

            {/* EN */}
            <span
                className={`
                relative 
                z-10
                h-8 w-10 
                flex items-center justify-center
                text-xs 
                font-bold 
                tracking-wide 
                transition-colors 
                duration-300
                ${isEnglish ? 'text-white' : 'text-emerald-700/70'}`}
            >
                EN
            </span>

            {/* বাং */}
            <span
                className={`
                relative 
                z-10 
                h-8 w-10
                flex items-center justify-center
                text-xs 
                font-bold 
                transition-colors 
                duration-300
                ${!isEnglish ? 'text-white' : 'text-emerald-700/70'}`}
            >
                বাং
      </span>
        </button>
    );
};

export default LanguageSwitcher;