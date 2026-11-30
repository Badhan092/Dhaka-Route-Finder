import React from "react";
import {ArrowLeftRight,} from "lucide-react";

const styles = {

    swapButton: [
        "group flex h-[46px] w-[46px] items-center justify-center justify-self-center",
        "rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-md",
        "transition-all duration-300 hover:scale-105 hover:bg-white/25",
        "md:mb-1 md:h-11 md:w-11",
    ].join(" "),
}

const SwapButton = ({onClick}) => (
    <button
        type="button"
        aria-label="Swap locations"
        onClick={onClick}
        className={styles.swapButton}
    >
        <ArrowLeftRight
            size={19}
            className="rotate-90 transition-transform duration-300 group-hover:rotate-[270deg] md:rotate-0 md:group-hover:rotate-180"
        />
    </button>
);


export default SwapButton;