import React from "react";
import {cx} from '@/utils/cx'

const Chip = ({children, icon: Icon, className}) => (
    <span
        className={cx("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold ring-1", className)}>
        {Icon && <Icon className="h-3.5 w-3.5" aria-hidden="true"/>}
        {children}
    </span>
);

export default Chip;