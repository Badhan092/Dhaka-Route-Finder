import { useEffect, useRef } from "react";

/**
 * Scales down each sticky card as the next one slides over it.
 * Returns refs to attach to each wrapper (sticky) and inner (scaled) element.
 */

export function useStackedScale({ count, stickyTop, stackGap, maxShrink = 0.06 }) {

    const wrapRefs = useRef([]);
    const innerRefs = useRef([]);

    useEffect(() => {

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        let raf = 0;

        const update = () => {
            raf = 0;

            for (let i = 0; i < count - 1; i++) {
                const next = wrapRefs.current[i + 1];
                const inner = innerRefs.current[i];
                if (!next || !inner) continue;

                const stickyLine = stickyTop + (i + 1) * stackGap;
                const distance = next.getBoundingClientRect().top - stickyLine;

                // 0 = next card far away, 1 = next card fully covering this one
                const progress = Math.min(1, Math.max(0, 1 - distance / (inner.offsetHeight || 1)));
                const shrink = progress * maxShrink;

                inner.style.transform = `scale(${1 - shrink})`;
                inner.style.filter = `brightness(${1 - shrink})`;
            }
        };

        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(update);
        };

        update();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);

        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            if (raf) cancelAnimationFrame(raf);
        };
    }, [count, stickyTop, stackGap, maxShrink]);

    return { wrapRefs, innerRefs };
}