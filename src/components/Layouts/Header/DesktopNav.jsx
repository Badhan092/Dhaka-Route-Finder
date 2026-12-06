import React from 'react';
import Link from 'next/link';
import {getNavClassName} from '@/lib/ui';
import {NAV_ITEMS} from '@/data/layout';


const DesktopNav = ({pathname, t}) => (
    <nav
        aria-label="Main navigation"
        className="hidden items-center gap-1 text-sm font-medium sm:gap-2 md:flex"
    >
        {NAV_ITEMS.map(({label, href, icon: Icon, isActive, hideLabelOnMobile}) => {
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
                    {Icon && <Icon className="h-4 w-4 shrink-0" aria-hidden="true"/>}
                    <span className={hideLabelOnMobile ? 'hidden sm:inline' : ''}>
                        {t(label)}
                    </span>
                </Link>
            );
        })}
    </nav>
);

export default DesktopNav;