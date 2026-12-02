import {Info, Plus} from "lucide-react";
import {FAQ} from "@/data/faq";
import {useLanguage} from "@/context/LanguageContext";

import SectionHead from "@/components/Layouts/SectionHead";

const FaqItem = ({question, answer}) => (
    <details
        className="
            group bg-white rounded-xl
            border border-slate-200/80 shadow-sm
            open:border-emerald-300 open:shadow-lg open:shadow-emerald-900/5
            transition-all"
    >
        <summary
            className="
                flex items-center justify-between gap-4
                cursor-pointer list-none px-5 py-4
                font-semibold text-slate-900
                rounded-xl
                focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600
                [&::-webkit-details-marker]:hidden"
        >
            <span>{question}</span>
            <span
                className="
                    inline-flex items-center justify-center
                    w-8 h-8 shrink-0 rounded-full
                    bg-emerald-50 text-emerald-700
                    group-open:bg-emerald-600 group-open:text-white
                    transition-colors"
            >
                <Plus
                    className="w-4 h-4 transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
                    aria-hidden="true"
                />
            </span>
        </summary>
        <p className="px-5 pb-5 -mt-1 text-sm leading-relaxed text-slate-600">{answer}</p>
    </details>
);

const Faq = () => {
    const {t} = useLanguage();

    return (
        <section aria-labelledby="faq" className="relative my-16">
            <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-8 lg:gap-12">
                <div>
                    <SectionHead
                        id="faq"
                        eyebrow={t("faq.badge")}
                        title={t("faq.title")}
                        subtitle={t("faq.subtitle")}
                    />
                    <div
                        role="note"
                        className="flex gap-3 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900"
                    >
                        <Info className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true"/>
                        <p className="text-sm leading-relaxed">{t("faq.disclaimer")}</p>
                    </div>
                </div>

                <div className="space-y-3">
                    {FAQ.map(({id, q, a}) => (
                        <FaqItem key={id} question={t(q)} answer={t(a)}/>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Faq;