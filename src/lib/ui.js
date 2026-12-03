//dynamic class names with spaces; falsy values are ignored.
export const cx = (...classes) => classes.filter(Boolean).join(" ");


//Base Button
export const baseButton = "inline-flex items-center rounded-md px-5 py-2.5 text-sm transition-colors motion-reduce:transition-none";

//Nav Base
export const navBase = "flex h-12 w-12 items-center justify-center rounded-full transition-colors " + "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 " + "disabled:cursor-not-allowed disabled:opacity-35";

//Focus Ring
export const focusRing = "focus-visible:outline-none " + "focus-visible:ring-2 " + "focus-visible:ring-emerald-400 " + "focus-visible:ring-offset-2 " + "focus-visible:ring-offset-slate-950";

//Dashed Track
export const dashedTrack = "[background-image:repeating-linear-gradient(90deg,rgba(255,255,255,0.28)_0_6px,transparent_6px_12px)]";

//Align
export const align = {
    first: "items-start",
    middle: "items-center",
    last: "items-end"
};

//Dot
export const dot = {
    end: "h-3.5 w-3.5 rounded-full bg-emerald-400 ring-4 ring-emerald-400/20",
    middle: "h-3.5 w-3.5 rounded-full bg-slate-950 ring-2 ring-slate-500 transition-colors group-hover:ring-emerald-400 motion-reduce:transition-none",
};

//Nav Variants
export const navVariants = {
    outline: "border border-slate-300 bg-white text-slate-800 hover:border-teal-700 hover:text-teal-700",
    solid: "bg-teal-700 text-white hover:bg-teal-800",
};