import React from 'react';
import {cx} from '@/utils/cx'

const UsageBar = ({width, barClass}) => (
    <div
        aria-hidden="true"
        className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100"
    >
        <div
            className={cx("h-full rounded-full", barClass)}
            style={{width: `${width}%`}}
        />
    </div>
);

export default UsageBar;