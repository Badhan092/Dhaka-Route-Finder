import React from "react";
import {cx} from "@/utils/cx"
import {TONES} from "@/data/styles";


const BentoCard = ({tone, className, children}) => {

    return (
        <div className={cx(
            "relative overflow-hidden rounded-3xl border p-6 shadow-sm",
            "transition duration-300 hover:-translate-y-1 hover:shadow-xl",
            "motion-reduce:transition-none motion-reduce:hover:translate-y-0",
            TONES[tone].card,
            className
        )}
        >
            {children}
        </div>
    )
};

export default BentoCard;