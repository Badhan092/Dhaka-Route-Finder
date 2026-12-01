import React from "react";
import {pad} from "@/utils/pad";

const Counter = ({fmt, current, total}) => (

    <div className="flex items-baseline gap-1.5 tabular-nums" aria-live="polite">
        <span className="text-3xl font-black text-slate-900">{fmt(pad(current))}</span>
        <span className="text-sm font-semibold text-slate-400">/ {fmt(pad(total))}</span>
    </div>

);


export default Counter;