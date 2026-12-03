'use client';

import React, {useEffect, useRef, useState} from 'react';
import Link from 'next/link';
import {X} from 'lucide-react';
import {NAV_ITEMS} from '@/data/layout';
import {createPortal} from 'react-dom';




const getNavClassName = (isActive) => {

    const baseClasses = 'inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm transition-colors';
    const stateClasses = isActive ? 'bg-emerald-50 font-bold text-emerald-700' : 'text-slate-600 hover:bg-slate-50 hover:text-emerald-600';

    return `${baseClasses} ${stateClasses}`;
};

/* ---------- Hamburger button: three lines that morph into an X ---------- */
const HamburgerButton = React.forwardRef(function HamburgerButton({open, onClick, label}, ref,) {

    const line = 'absolute left-0 h-0.5 rounded-full bg-slate-700 transition-all duration-300 ease-out';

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

/* ---------- Mobile drawer: the menu is drawn as a bus route ---------- */
const MobileDrawer = ({open, onClose, pathname, t}) => {

    const closeRef = useRef(null);

    // Close with Escape, lock body scroll while open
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
            className={`fixed inset-0 z-[100] md:hidden ${
                open ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
            aria-hidden={!open}
        >
            {/* Backdrop */}
            <div
                onClick={onClose}
                className={`absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity duration-300 ${
                    open ? 'opacity-100' : 'opacity-0'
                }`}
            />

            {/* Panel */}
            <aside
                id="mobile-menu"
                role="dialog"
                aria-modal="true"
                aria-label={t('Menu')}
                className={`absolute inset-y-0 right-0 flex w-[86%] max-w-sm flex-col overflow-hidden rounded-l-[28px] bg-white shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    open ? 'translate-x-0' : 'translate-x-full'
                }`}
            >
                {/* Soft emerald glow in the corner */}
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
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 active:scale-95"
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
                        {/* The line itself */}
                        <span
                            aria-hidden="true"
                            className={`absolute bottom-6 left-[15px] top-6 w-0.5 origin-top rounded-full bg-gradient-to-b from-emerald-500 via-emerald-300 to-slate-200 transition-transform duration-700 ease-out ${
                                open ? 'scale-y-100' : 'scale-y-0'
                            }`}
                        />

                        {NAV_ITEMS.map(
                            ({label, href, icon, mobileIcon, hint, isActive}, i) => {
                                const active = isActive(pathname);
                                const Icon = mobileIcon || icon;

                                return (
                                    <li
                                        key={href}
                                        className={`relative transition-all duration-500 ease-out ${
                                            open
                                                ? 'translate-x-0 opacity-100'
                                                : 'translate-x-6 opacity-0'
                                        }`}
                                        style={{transitionDelay: open ? `${180 + i * 70}ms` : '0ms'}}
                                    >
                                        <Link
                                            href={href}
                                            onClick={onClose}
                                            aria-current={active ? 'page' : undefined}
                                            className="group flex items-center gap-4 py-3 focus:outline-none"
                                        >
                                            {/* Stop marker */}
                                            <span
                                                aria-hidden="true"
                                                className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                                                    active
                                                        ? 'border-emerald-500 bg-emerald-500 text-white shadow-lg shadow-emerald-500/30'
                                                        : 'border-slate-300 bg-white text-slate-500 group-hover:border-emerald-400 group-hover:text-emerald-600'
                                                }`}
                                            >
                        {Icon && <Icon className="h-4 w-4"/>}
                      </span>

                                            {/* Stop label */}
                                            <span
                                                className={`flex-1 rounded-2xl px-4 py-3 transition-colors group-focus-visible:ring-2 group-focus-visible:ring-emerald-500 ${
                                                    active
                                                        ? 'bg-emerald-50'
                                                        : 'group-hover:bg-slate-50 group-active:bg-slate-100'
                                                }`}
                                            >
                        <span
                            className={`block text-lg leading-tight ${
                                active
                                    ? 'font-bold text-emerald-700'
                                    : 'font-semibold text-slate-800'
                            }`}
                        >
                          {t(label)}
                        </span>
                        <span className="mt-0.5 block text-sm text-slate-500">
                          {t(hint)}
                        </span>
                      </span>
                                        </Link>
                                    </li>
                                );
                            },
                        )}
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

const Navigation = ({pathname, t}) => {


    const [open, setOpen] = useState(false);
    const [mounted, setMounted] = useState(false);
    const toggleRef = useRef(null);

    /** ------------------------------------------
     * Portal needs the DOM (avoids SSR mismatch)
     * ------------------------------------------- **/
    useEffect(() => setMounted(true), []);

    /** -----------------------------------
     * Close whenever the route changes
     * ------------------------------------ **/
    useEffect(() => {
        setOpen(false);
    }, [pathname]);


    const close = () => {
        setOpen(false);
        toggleRef.current?.focus();
    };

    return (
        <>
            {/* Desktop / tablet: your original nav, unchanged */}
            <nav
                aria-label="Main navigation"
                className="hidden items-center gap-1 text-sm font-medium sm:gap-2 md:flex"
            >
                {NAV_ITEMS.map(
                    ({label, href, icon: Icon, isActive, hideLabelOnMobile}) => {
                        const active = isActive(pathname);

                        return (
                            <Link
                                key={href}
                                href={href}
                                aria-current={active ? 'page' : undefined}
                                aria-label={t(label)}
                                title={t(label)}
                                className={getNavClassName(active)}
                            >
                                {Icon && (
                                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true"/>
                                )}

                                <span className={hideLabelOnMobile ? 'hidden sm:inline' : ''}>
                                    {t(label)}
                                </span>
                            </Link>
                        );
                    },
                )}
            </nav>

            {/* Mobile */}
            <HamburgerButton
                ref={toggleRef}
                open={open}
                onClick={() => setOpen((v) => !v)}
                label={open ? t('Close menu') : t('Open menu')}
            />

            {/* Rendered in a portal so a sticky/blurred header can't clip it */}
            {mounted && createPortal(
                <MobileDrawer
                    open={open}
                    onClose={close}
                    pathname={pathname}
                    t={t}
                />,
                document.body,
            )}
        </>
    );
};

export default Navigation;