//dynamic class names with spaces; falsy values are ignored.
export const cx = (...classes) => classes.filter(Boolean).join(" ");

//Padding
export const pad = (n) => String(n).padStart(2, "0");

//Dash
const Dash = "repeating-linear-gradient(90deg, black 0 6px, transparent 6px 12px)";


//Header Navigation Menu
export const getNavClassName = (isActive) => {

    const base = 'inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm transition-colors';
    const state = isActive
        ? 'bg-emerald-50 font-bold text-emerald-700'
        : 'text-slate-600 hover:bg-slate-50 hover:text-emerald-600';

    return `${base} ${state}`;
};


//Base Button
export const baseButton = "inline-flex items-center rounded-md px-5 py-2.5 text-sm transition-colors motion-reduce:transition-none";

//Nav Base
export const navBase = "flex h-12 w-12 items-center justify-center rounded-full transition-colors " + "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 " + "disabled:cursor-not-allowed disabled:opacity-35";

//Focus Ring
export const focusRing = "focus-visible:outline-none " + "focus-visible:ring-2 " + "focus-visible:ring-emerald-400 " + "focus-visible:ring-offset-2 " + "focus-visible:ring-offset-slate-950";


//Dash Track
export const dashedTrack = {
    backgroundImage: "repeating-linear-gradient(90deg, rgba(255,255,255,0.45) 0 6px, transparent 6px 12px)",
};

//Dash Glow
export const dashedGlow = {
    backgroundImage: "linear-gradient(to right, rgba(52,211,153,0), rgba(52,211,153,0.9), rgba(52,211,153,0))",
    WebkitMaskImage: Dash,
    maskImage: Dash,
};

//DashMask
export const dashMaskStyle = {
    WebkitMaskImage: "repeating-linear-gradient(90deg, #000 0 6px, transparent 6px 12px)",
    maskImage: "repeating-linear-gradient(90deg, #000 0 6px, transparent 6px 12px)",
};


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