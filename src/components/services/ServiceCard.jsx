import React from "react";
import { ArrowUpRight, Bus } from "lucide-react";

import { SERVICE_ICONS, SERVICE_CARD_BASE } from "@/data/styles";

import { cx } from "@/utils/cx";
import UsageBar from "@/components/ui/UsageBar";

const MIN_BAR_WIDTH = 8;

const getBarWidth = (count, max) => Math.max(MIN_BAR_WIDTH, Math.round((count / max) * 100));

const ServiceCard = ({ type, theme, max, t, formatNumber, onSelect }) => {

    const Icon = SERVICE_ICONS[type.label] ?? Bus;

    return (
        <button
            type="button"
            onClick={() => onSelect(type.filter)}
            className={cx(SERVICE_CARD_BASE, theme.hover)}
        >
            <div className="flex items-start justify-between">
                <span className={cx("inline-flex h-10 w-10 items-center justify-center rounded-md border", theme.chip, theme.border)}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 text-slate-300 transition-colors group-hover:text-slate-700"
                />
            </div>

            <p className="mt-4 font-bold text-slate-900">{t(type.label)}</p>

            <p className="text-sm text-slate-500">
                <span className="text-xl font-extrabold text-slate-900">
                    {formatNumber(type.n)}
                </span>{" "}
                {type.n === 1 ? t("bus") : t("buses")}
            </p>

            <UsageBar width={getBarWidth(type.n, max)} barClass={theme.bar} />
        </button>
    );
};

export default ServiceCard;