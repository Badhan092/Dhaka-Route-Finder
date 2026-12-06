import React from "react";
import Link from 'next/link';



const DrawerItem = ({item, index, open, pathname, onClose, t}) => {

    const {label, href, icon, mobileIcon, hint, isActive} = item;
    const active = isActive(pathname);
    const Icon = mobileIcon || icon;

    return (
        <li
            className={`relative transition-all duration-500 ease-out ${open ? 'translate-x-0 opacity-100' : 'translate-x-6 opacity-0'}`}
            style={{transitionDelay: open ? `${180 + index * 70}ms` : '0ms'}}
        >
            <Link
                href={href}
                onClick={onClose}
                aria-current={active ? 'page' : undefined}
                className="group flex items-center gap-4 py-3 focus:outline-none"
            >
                <span
                    aria-hidden="true"
                    className={`
                    relative 
                    z-10 
                    flex shrink-0 items-center justify-center
                    h-8 w-8  
                    rounded-full 
                    border-2 
                    transition-all 
                    duration-300 
                    ${active
                        ? 'border-emerald-500 bg-emerald-500 text-white shadow-lg shadow-emerald-500/30'
                        : 'border-slate-300 bg-white text-slate-500 group-hover:border-emerald-400 group-hover:text-emerald-600'
                    }`}
                >
                    {Icon && <Icon className="h-4 w-4"/>}
                </span>

                {/* Stop label */}
                <span
                    className={`
                    flex-1 
                    rounded-2xl 
                    px-4 py-3 
                    transition-colors 
                    group-focus-visible:ring-2 
                    group-focus-visible:ring-emerald-500 
                    ${active
                        ? 'bg-emerald-50'
                        : 'group-hover:bg-slate-50 group-active:bg-slate-100'
                    }`}
                >
                    <span
                        className={`block  text-lg leading-tight  ${active ? 'font-bold text-emerald-700' : 'font-semibold text-slate-800'}`}>
                        {t(label)}
                    </span>
                    <span className="mt-0.5 block text-sm text-slate-500">{t(hint)}</span>
                </span>
            </Link>
        </li>
    );
};

export default DrawerItem;