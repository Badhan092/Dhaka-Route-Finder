import React from 'react';
import Link from 'next/link';
import {LayoutGroup, motion, useReducedMotion} from 'framer-motion';

import {getNavClassName} from '@/lib/ui';
import {NAV_ITEMS} from '@/data/layout';

const DesktopNav = ({pathname, t}) => {
    const reduceMotion = useReducedMotion();

    return (
        <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 text-sm font-medium sm:gap-2 md:flex"
        >
            <LayoutGroup id="main-nav">
                {NAV_ITEMS.map(({
                                    label,
                                    href,
                                    icon: Icon,
                                    isActive,
                                    hideLabelOnMobile
                                }) => {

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
                            {active && (
                                <motion.span
                                    layoutId="nav-pill"
                                    aria-hidden="true"
                                    className="absolute inset-0 rounded-md bg-emerald-500 shadow-md shadow-emerald-500/30"
                                    transition={
                                        reduceMotion
                                            ? {duration: 0}
                                            : {type: 'spring', stiffness: 400, damping: 30}
                                    }
                                />
                            )}

                            {/* content sits above the pill */}
                            <span className="relative z-10 inline-flex items-center gap-1.5">
                                {Icon && <Icon className="h-4 w-4 shrink-0" aria-hidden="true"/>}
                                <span className={hideLabelOnMobile ? 'hidden sm:inline' : ''}>
                                    {t(label)}
                                </span>
                            </span>
                        </Link>
                    );
                })}
            </LayoutGroup>
        </nav>
    );
};

export default DesktopNav;