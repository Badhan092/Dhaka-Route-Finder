import React from 'react';
import {ArrowUpRight} from "lucide-react";
import {cx} from '@/utils/cx'

const CardFooter = ({label, theme}) => {
    return (
        <div className="mt-auto flex items-center justify-between pt-6">
            <span className={cx("text-sm font-bold", theme.cta)}>{label}</span>
            <span
                aria-hidden="true"
                className={cx(
                    "flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-300",
                    "group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none",
                    theme.ctaBtn
                )}
            >
                <ArrowUpRight className="h-4 w-4"/>
            </span>
        </div>
    );
};

export default CardFooter;