import React from "react";
import Link from 'next/link';
import {Bus} from 'lucide-react';

const Brand = ({t, language}) => (

    <Link
        href="/"
        aria-label={t('Dhaka Bus Finder')}
        className="flex shrink-0 items-center gap-2.5"
    >
        <img
            src="/images/logos/icon.png"
            alt={t('Dhaka Bus Finder Logo')}
            className="w-[43px] h-[43px] sm:w-[52px] sm:h-[52px] object-contain"
        />

        <div>
            <span className="block text-sm font-extrabold leading-tight sm:text-[18px]">
                {t('Dhaka Bus Finder')}
            </span>

            <span className="block text-[11px] sm:text-[13px] font-semibold leading-tight text-emerald-700">
                {language === 'bn' ? 'প্রতিটি রুট | প্রতিটি স্টপেজ' : 'Every Route | Every Stop'}
            </span>
        </div>
    </Link>
);

export default Brand;