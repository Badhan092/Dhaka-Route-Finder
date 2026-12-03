import React, {useEffect, useState} from "react";
import RouteCard from "@/components/Layouts/Cards/RouteCard";
import SaveCard from "@/components/Layouts/Cards/SaveCard";
import LiveCard from "@/components/Layouts/Cards/LiveCard";

const SWAP_INTERVAL = 3000;

const CARDS = [
    {id: "route", Card: RouteCard, delay: "1s"},
    {id: "saved", Card: SaveCard, delay: "0.5s"},
    {id: "live", Card: LiveCard, delay: "0s"},
];

/** --------------------------------
 * Positions from back to front
 * ---------------------------------- **/
const SLOTS = [
    "z-10 inset-x-0 top-0 translate-x-5 rotate-[4deg] opacity-60 scale-95",
    "z-20 inset-x-0 top-16 -translate-x-3 -rotate-[3deg] opacity-90",
    "z-30 inset-x-2 top-32",
];

const FRONT_SLOT = SLOTS.length - 1;

/** Decorative stack of glass cards that swap places one by one, forever. */
const CtaCardStack = () => {
    const [tick, setTick] = useState(0);

    useEffect(() => {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduceMotion) return;

        const timer = setInterval(() => setTick((t) => (t + 1) % CARDS.length), SWAP_INTERVAL);
        return () => clearInterval(timer);
    }, []);

    return (
        <div aria-hidden="true" className="relative mx-auto h-64 w-full max-w-sm">
            {CARDS.map(({id, Card, delay}, i) => {
                const slot = (i + tick) % CARDS.length;
                return (
                    <Card
                        key={id}
                        delay={delay}
                        className={SLOTS[slot]}
                        active={slot === FRONT_SLOT}
                    />
                );
            })}
        </div>
    );
};

export default CtaCardStack;