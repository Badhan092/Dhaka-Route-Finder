import React from "react";
import {cx, focusRing} from "@/lib/ui";
import {Footer_Columns} from "@/data/layout";

const FooterLinkColumns = ({t}) => {
    return (
        <div
            className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/10 pt-12 sm:flex sm:justify-between">
            {Footer_Columns.map(({title, links}) => (
                <nav
                    key={title}
                    aria-label={title}
                >
                    <h3 className="text-sm font-semibold text-white">{t(title)}</h3>
                    <ul className="mt-4 space-y-3">
                        {links.map(({label, href}) => (
                            <li key={label}>
                                <a
                                    href={href}
                                    className={cx(
                                        "rounded text-sm " +
                                        "text-slate-400 " +
                                        "transition-colors " +
                                        "hover:text-white " +
                                        "motion-reduce:transition-none",
                                        focusRing)}
                                >
                                    {t(label)}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            ))}
        </div>
    );
}


export default FooterLinkColumns;