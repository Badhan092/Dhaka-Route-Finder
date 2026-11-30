import React from "react";
import {HUB_STRIPE_COLORS} from "@/data/styles";
import {cx} from "@/utils/cx";

const TransitStripe = () => (
    <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 flex h-1.5 transition-[height] duration-300 group-hover:h-2.5 motion-reduce:transition-none"
    >
        {HUB_STRIPE_COLORS.map((color) => (
            <span key={color} className={cx("flex-1", color)}/>
        ))}
    </div>
);

export default TransitStripe;