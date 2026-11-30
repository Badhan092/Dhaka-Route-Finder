import React from "react";
import {cx} from '@/utils/cx'

const IconBadge = ({icon: Icon, className}) => (
    <span
        className={cx("flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white shadow-lg",
            className
        )}
    >
    <Icon className="h-5 w-5" aria-hidden="true"/>
  </span>
);

export default IconBadge;