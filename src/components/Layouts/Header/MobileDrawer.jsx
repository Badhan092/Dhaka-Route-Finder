import React, {useEffect, useRef} from 'react';
import {X} from 'lucide-react';
import {NAV_ITEMS} from '@/data/layout';

import DrawerItem from "@/components/Layouts/Header/DrawerItem";


const MobileDrawer = ({open, onClose, pathname, t}) => {

    const closeRef = useRef(null);

    /** -----------------------------------------------
     * Escape closes, body scroll is locked while open
     * ------------------------------------------------ **/

    useEffect(() => {
        if (!open) return undefined;

        const onKeyDown = (e) => e.key === 'Escape' && onClose();
        document.addEventListener('keydown', onKeyDown);

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        closeRef.current?.focus();

        return () => {
            document.removeEventListener('keydown', onKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, [open, onClose]);

    return (
        <div
            aria-hidden={!open}
            className={`fixed  inset-0  z-[100]  md:hidden 
            ${open
                ? 'visible pointer-events-auto'
                : 'invisible pointer-events-none transition-[visibility] delay-500'
            }`}

        >
            {/* Backdrop */}
            <div
                onClick={onClose}
                className={`
                absolute inset-0 
                bg-slate-900/40 
                backdrop-blur-sm 
                transition-opacity 
                duration-300 
                ${open ? 'opacity-100' : 'opacity-0'}`}
            />

            {/* Panel */}
            <aside
                id="mobile-menu"
                role="dialog"
                aria-modal="true"
                aria-label={t('Menu')}
                className={`
                absolute inset-y-0 right-0 
                flex flex-col
                w-[86%] max-w-sm  
                overflow-hidden 
                rounded-l-[28px] 
                bg-white 
                shadow-2xl 
                transition-transform 
                duration-500 
                ease-[cubic-bezier(0.22,1,0.36,1)] 
                ${open ? 'translate-x-0' : 'translate-x-full'}`}
            >
                {/* Soft emerald glow */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-emerald-100/70 blur-3xl"
                />

                {/* Top bar */}
                <div className="relative flex items-center justify-between px-6 pb-2 pt-5">
                    <p className="text-base font-bold text-slate-900">{t('Where to?')}</p>
                    <button
                        ref={closeRef}
                        type="button"
                        onClick={onClose}
                        aria-label={t('Close menu')}
                        className="
                        inline-flex items-center justify-center
                        w-10 h-10
                        rounded-md
                        bg-emerald-500
                        text-white
                        transition
                        hover:bg-emerald-50
                        hover: border
                        hover: border-emerald-500
                        hover:text-emerald-700
                        focus:outline-none
                        focus-visible:ring-2
                        focus-visible:ring-emerald-500
                        active:scale-95"
                    >
                        <X className="h-5 w-5" aria-hidden="true"/>
                    </button>
                </div>

                {/* Route line with stops */}
                <nav
                    aria-label="Mobile navigation"
                    className="relative flex-1 overflow-y-auto px-6 pb-8 pt-6"
                >
                    <ol className="relative">
                        <span
                            aria-hidden="true"
                            className={`
                            absolute bottom-6 left-[15px] top-6 
                            w-0.5 
                            origin-top 
                            rounded-full 
                            bg-gradient-to-b from-emerald-500 via-emerald-300 to-slate-200 
                            transition-transform 
                            duration-700 ease-out ${open ? 'scale-y-100' : 'scale-y-0'}`}
                        />

                        {NAV_ITEMS.map((item, i) => (
                            <DrawerItem
                                key={item.href}
                                item={item}
                                index={i}
                                open={open}
                                pathname={pathname}
                                onClose={onClose}
                                t={t}
                            />
                        ))}
                    </ol>
                </nav>

                {/* Footer */}
                <div className="relative border-t border-slate-100 px-6 py-5 text-sm text-slate-500">
                    {t('Know your route before you leave.')}
                </div>
            </aside>
        </div>
    );
};

export default MobileDrawer;