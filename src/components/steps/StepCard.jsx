import Link from "next/link";
import {ArrowRight} from "lucide-react";

const StepCard = ({step, tone, number, t, innerRef}) => {
    const Icon = step.icon;

    return (
        <div
            ref={innerRef}
            className={`
            relative 
            origin-top 
            overflow-hidden 
            rounded-2xl border 
            p-6 sm:p-10  
            shadow-[0_10px_40px_-12px_rgba(15,23,42,0.18)] 
            will-change-transform 
            ${tone.card}`
            }
        >
            {/* decorative glow */}
            <div
                aria-hidden="true"
                className={`pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full blur-3xl ${tone.glow}`}
            />

            {/* big background number */}
            <span
                aria-hidden="true"
                className="pointer-events-none absolute right-6 top-4 select-none text-7xl font-black text-slate-900/5 sm:text-9xl"
            >
                {number}
            </span>

            <div className="relative grid gap-8 md:grid-cols-[auto_1fr] md:items-center">
                <div
                    className={`
                    flex items-center justify-center 
                    h-16 w-16 sm:h-20 sm:w-20 
                    rounded-2xl 
                    shadow-lg 
                    ${tone.icon}`}
                >
                    <Icon className="h-8 w-8 sm:h-10 sm:w-10" strokeWidth={2}/>
                </div>

                <div>
                    <div
                        className="
                        flex items-center justify-center
                        w-20 h-6 mb-2
                        border-2 border-white rounded-full
                        backdrop-blur
                        bg-[#ffffff78] shadow-sm"
                    >
                        <p className={'text-sm font-semibold text-slate-500 '}>
                            {t("step.label")} {number}
                        </p>
                    </div>

                    <h3 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
                        {t(`step_${step.id}_title`)}
                    </h3>
                    <p className="mt-3 max-w-xl leading-relaxed text-slate-600">
                        {t(`step_${step.id}_text`)}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                        {step.chips.map((key) => (
                            <span
                                key={key}
                                className={`rounded-full px-3 py-1 text-xs font-medium ${tone.chip}`}>
                                {t(key)}
                            </span>
                        ))}
                    </div>

                    <Link
                        href={step.href}
                        className="
                        group
                        mt-6
                        inline-flex items-center gap-2
                        rounded-full
                        bg-slate-900
                        px-5 py-2.5
                        text-sm font-semibold text-white
                        transition
                        hover:bg-slate-700"
                    >
                        {t(`step_${step.id}_cta`)}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1"/>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default StepCard;