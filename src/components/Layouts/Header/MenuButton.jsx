import React from 'react';

const LINE = 'absolute top-1/2 h-0.5 rounded-full bg-white transition-all duration-300 ease-out';

/**
 * Mobile menu button.
 * Filled emerald tile with two asymmetric lines (long on top, short below).
 * Hover stretches the short line; opening morphs the tile into a circle
 * and the lines into an X.
 */
const MenuButton = React.forwardRef(function MenuButton({open, onClick, label}, ref,) {
    return (
        <button
            ref={ref}
            type="button"
            onClick={onClick}
            aria-label={label}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className={`
            group 
            relative 
            inline-flex shrink-0 items-center justify-center 
            w-[35px] h-[35px]  
            bg-gradient-to-br from-emerald-500 to-emerald-600 
            transition-all 
            duration-300 
            hover:shadow-lg 
            hover:shadow-emerald-500/40 
            focus:outline-none 
            focus-visible:ring-2 
            focus-visible:ring-emerald-500 
            focus-visible:ring-offset-2 
            active:scale-90 
            md:hidden ${open ? 'rounded-full' : 'rounded-md'}`}
        >
            <span className="relative block h-5 w-5" aria-hidden="true">
                {/* Top line */}
                <span
                    className={`${LINE} left-0 w-5`}
                    style={{transform: open ? 'translateY(-50%) rotate(45deg)' : 'translateY(calc(-50% - 4px))',}}
                />

                {/* Bottom line (shorter, right-aligned until hover/open) */}
                <span
                    className={`${LINE} ${open ? 'left-0 w-5' : 'left-2 w-3 group-hover:left-0 group-hover:w-5'}`}
                    style={{transform: open ? 'translateY(-50%) rotate(-45deg)' : 'translateY(calc(-50% + 4px))',}}
                />
            </span>
        </button>
    );
});

export default MenuButton;