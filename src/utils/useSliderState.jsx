import { useRef, useState } from "react";



const clamp01 = (n) => Math.min(1, Math.max(0, n || 0));

export const useSliderState = (total) => {

    const swiperRef = useRef(null);
    const [state, setState] = useState({ progress: 0, isStart: true, isEnd: false });

    const sync = (swiper) =>
        setState({
            progress: clamp01(swiper.progress),
            isStart: swiper.isBeginning,
            isEnd: swiper.isEnd,
        });

    const handleSwiper = (swiper) => {
        swiperRef.current = swiper;
        sync(swiper);
    };

    const step = 1 / total;
    return {
        ...state,
        current: Math.round(state.progress * (total - 1)) + 1,
        fill: (step + state.progress * (1 - step)) * 100,
        slidePrev: () => swiperRef.current?.slidePrev(),
        slideNext: () => swiperRef.current?.slideNext(),
        handlers: {
            onSwiper: handleSwiper,
            onProgress: sync,
            onSlideChange: sync,
            onResize: sync,
        },
    };
};