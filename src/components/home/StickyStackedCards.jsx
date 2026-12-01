"use client";

import {STEPS} from "@/data/steps";
import {STEP_TONES} from "@/data/styles";

import {useLanguage} from "@/context/LanguageContext";
import {convertToBanglaNumber} from "@/utils/convertToBanglaNumber";
import {useStackedScale} from "@/hooks/useStackedScale";

import SectionHead from "@/components/Layouts/SectionHead";
import StepCard from "@/components/steps/StepCard";

const STICKY_TOP = 96;
const STACK_GAP = 16;

const StickyStackedCards = ({steps = STEPS}) => {

    const {t, language} = useLanguage();
    const formatNumber = language === "bn" ? convertToBanglaNumber : (n) => n;

    const {wrapRefs, innerRefs} = useStackedScale({
        count: steps.length,
        stickyTop: STICKY_TOP,
        stackGap: STACK_GAP,
    });

    return (
        <section className="relative my-14">

            <SectionHead
                id="how-to-use"
                eyebrow={t("convenient_badge")}
                title={t("convenient_title")}
                subtitle={t("convenient_des")}
            />

            <div className="relative">
                {steps.map((step, i) => (
                    <div
                        key={step.id}
                        ref={(el) => (wrapRefs.current[i] = el)}
                        className="sticky mb-6 last:mb-0"
                        style={{top: STICKY_TOP + i * STACK_GAP, zIndex: i + 1}}
                    >
                        <StepCard
                            step={step}
                            tone={STEP_TONES[step.tone]}
                            number={formatNumber(String(i + 1).padStart(2, "0"))}
                            t={t}
                            innerRef={(el) => (innerRefs.current[i] = el)}
                        />
                    </div>
                ))}
            </div>
        </section>
    );
};

export default StickyStackedCards;