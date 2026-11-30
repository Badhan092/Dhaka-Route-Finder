import React from "react";

const styles = {
    input: [
        "h-[54px] w-full rounded-xl",
        "border border-slate-200/80 bg-white pl-11 pr-4",
        "text-sm font-medium text-slate-900 placeholder:text-slate-400",
        "shadow-sm outline-none transition-all duration-200",
        "hover:border-sky-300",
        "focus:border-sky-500 focus:ring-4 focus:ring-sky-400/15",
    ].join(" "),

    label: [
        "mb-2 flex items-center gap-2",
        "text-[10px] font-extrabold uppercase tracking-[0.13em] text-white/85",
    ].join(" "),
}

const STOPS_LIST_ID = "trip-stops";

const LocationField = ({
                           id,
                           name,
                           label,
                           labelBn,
                           icon: Icon,
                           labelIconClass,
                           inputIconClass,
                           placeholder,
                           value,
                           onChange,
                       }) => (

    <div className="min-w-0">

        <label htmlFor={id} className={styles.label}>
            <Icon size={14} className={labelIconClass}/> {label}
            <span className="font-medium tracking-normal text-white/60">· {labelBn} </span>
        </label>

        <div className="relative">
            <Icon
                size={19}
                className={`absolute left-4 top-1/2 -translate-y-1/2 ${inputIconClass}`}
            />
            <input
                id={id}
                name={name}
                required
                list={STOPS_LIST_ID}
                autoComplete="off"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className={styles.input}
            />
        </div>
    </div>
);

export default LocationField;