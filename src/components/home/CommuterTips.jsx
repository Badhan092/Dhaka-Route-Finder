import React from "react";
import {Swiper, SwiperSlide} from "swiper/react";
import {A11y} from "swiper/modules";
import {ArrowLeft, ArrowRight} from "lucide-react";

import {DEFAULT_TIPS} from "@/data/commuter";

import {useSliderState} from "@/utils/useSliderState";
import {useLanguage} from "@/context/LanguageContext";
import {convertToBanglaNumber} from "@/utils/convertToBanglaNumber";

import ProgressBar from "@/components/ui/ProgressBar";
import Counter from "@/components/ui/Counter";
import NavButton from "@/components/ui/NavButton";

import TipCard from "@/components/commuter/TipCard";
import CommuterHeading from "@/components/commuter/CommuterHeading";

import "swiper/css";


/** --------------------------------------------------
 * Fractional values keep the next card half-visible
 * ---------------------------------------------------- **/

const SLIDES_PER_VIEW = {
    base: 3.5,
    breakpoints: {
        300: {slidesPerView: 2.5},
        640: {slidesPerView: 2.5},
        1024: {slidesPerView: 3.5},
    },
};


const CommuterTips = ({tips = DEFAULT_TIPS,}) => {

    const {t, language} = useLanguage();

    const isBn = language === "bn";
    const fmt = (n) => (isBn ? convertToBanglaNumber(n) : n);

    const total = tips.length;
    const slider = useSliderState(total);

    if (total === 0) return null;

    return (
        <section className="relative my-14">

            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <CommuterHeading
                    t={t}
                    title={t("commuter.tips.title")}
                    description={t('commuter.tips.description')}
                />

                <div className="flex items-center gap-4">
                    <Counter fmt={fmt} current={slider.current} total={total}/>
                    <ProgressBar fill={slider.fill} className="w-16 sm:w-28"/>
                    <div className="flex gap-2.5">
                        <NavButton
                            t={t}
                            variant="outline"
                            label="Previous tip"
                            icon={ArrowLeft}
                            onClick={slider.slidePrev}
                            disabled={slider.isStart}
                        />
                        <NavButton
                            variant="solid"
                            label="Next tip"
                            icon={ArrowRight}
                            onClick={slider.slideNext}
                            disabled={slider.isEnd}
                        />
                    </div>
                </div>
            </div>

            {/* Slider cards */}
            <Swiper
                modules={[A11y]}
                className="mt-8 w-full"
                grabCursor
                spaceBetween={16}
                slidesPerView={SLIDES_PER_VIEW.base}
                breakpoints={SLIDES_PER_VIEW.breakpoints}
                {...slider.handlers}
            >
                {tips.map((tip, i) => (
                    <SwiperSlide key={tip.title} className="!h-auto">
                        <TipCard t={t} tip={tip} fmt={fmt} index={i}/>
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
};

export default CommuterTips;