import React from 'react'

/* ---------- Hamburger button: three lines that morph into an X ---------- */
const HamburgerButton = React.forwardRef(function HamburgerButton({ open, onClick, label },ref,) {
  const line ='absolute left-0 h-0.5 rounded-full bg-slate-700 transition-all duration-300 ease-out';

  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-expanded={open}
      aria-controls="mobile-menu"
      className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition-colors hover:border-emerald-200 hover:bg-emerald-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 active:scale-95 md:hidden"
    >
      <span className="relative block h-3.5 w-5" aria-hidden="true">
        <span
          className={`${line} w-5 ${
            open ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-0'
          }`}
        />
        {/* shorter middle line = a little personality */}
        <span
          className={`${line} top-1/2 -translate-y-1/2 ${
            open ? 'w-0 opacity-0' : 'w-3.5 opacity-100'
          }`}
        />
        <span
          className={`${line} ${
            open
              ? 'top-1/2 w-5 -translate-y-1/2 -rotate-45'
              : 'bottom-0 w-5'
          }`}
        />
      </span>
    </button>
  );
});

export default HamburgerButton;