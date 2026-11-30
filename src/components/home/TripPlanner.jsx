import {useState} from "react";

import {useLanguage} from "@/context/LanguageContext";
import {ArrowRight, CircleDot, Flag, Navigation, Search,} from "lucide-react";

import BackgroundImage from "@/components/ui/BackgroundImage";
import GlowBlobs from "@/components/ui/GlowBlobs";
import RoutePattern from "@/components/ui/RoutePattern";
import LocationField from "@/components/trips/LocationField";
import SwapButton from "@/components/ui/SwapButton";

import PopularTrips from "@/components/trips/PopularTrips";
import TripHeader from "@/components/trips/TripHeader";


const ROUTES_PATH = "/routes";
const STOPS_LIST_ID = "trip-stops";


/** -------------------------------
 * Shared class names
 * --------------------------------- **/
const styles = {
    section: [
        "relative isolate my-14 overflow-hidden",
        "rounded-[16px] border border-[#B9D5E8]/60",
        "bg-gradient-to-br from-[#183653] via-[#245477] to-[#4789A5]",
        "shadow-[0_18px_45px_-18px_rgba(30,64,100,0.30)]",
        "sm:mt-12 sm:rounded-[30px]",
    ].join(" "),


    label: [
        "mb-2 flex items-center gap-2",
        "text-[10px] font-extrabold uppercase tracking-[0.13em] text-white/85",
    ].join(" "),

    submitButton: [
        "group flex h-[54px] w-full items-center justify-center gap-2.5",
        "rounded-xl px-6",
        "bg-gradient-to-r from-emerald-400 to-teal-400",
        "text-sm font-extrabold text-[#103B46]",
        "shadow-[0_8px_20px_rgba(20,184,166,0.20)]",
        "transition-all duration-300",
        "hover:-translate-y-0.5 hover:from-emerald-300 hover:to-teal-300",
        "disabled:translate-y-0 disabled:cursor-not-allowed",
        "disabled:from-slate-300 disabled:to-slate-300",
        "disabled:text-slate-500 disabled:shadow-none",
    ].join(" "),


};

const TripPlanner = ({stops = [], commutes = []}) => {


    const {t} = useLanguage();

    const [from, setFrom] = useState("");
    const [to, setTo] = useState("");

    const isReady = Boolean(from.trim() && to.trim());

    const swapLocations = () => {
        setFrom(to);
        setTo(from);
    };

    return (
        <section
            aria-labelledby="trip"
            className={styles.section}
        >
            <BackgroundImage/>
            <GlowBlobs/>
            <RoutePattern/>

            <div className="relative z-10 p-5 sm:p-8 lg:p-9">
                <TripHeader
                    title={t("trip.title")}
                    description={t("trip.description")}
                    statusLabel={t("trip.directRoutes")}
                />

                <form
                    action={ROUTES_PATH}
                    method="GET"
                    className="grid grid-cols-1 items-end gap-3 md:grid-cols-[minmax(0,1fr)_48px_minmax(0,1fr)_auto]"
                >
                    <LocationField
                        id="trip-from"
                        name="from"
                        label="From"
                        labelBn="যেখান থেকে"
                        icon={CircleDot}
                        labelIconClass="text-emerald-300"
                        inputIconClass="text-emerald-500"
                        placeholder="e.g. Mirpur 10"
                        value={from}
                        onChange={setFrom}
                    />

                    <SwapButton onClick={swapLocations}/>

                    <LocationField
                        id="trip-to"
                        name="to"
                        label="To"
                        labelBn="যেখানে যাবেন"
                        icon={Flag}
                        labelIconClass="text-sky-200"
                        inputIconClass="text-sky-600"
                        placeholder="e.g. Motijheel"
                        value={to}
                        onChange={setTo}
                    />

                    <button
                        type="submit"
                        disabled={!isReady}
                        className={styles.submitButton}
                    >
                        <Search size={18}/>
                        {t("trip.findBuses")}
                        <ArrowRight
                            size={16}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                    </button>
                </form>

                <datalist id={STOPS_LIST_ID}>
                    {stops.map(({key, name}) => (
                        <option key={key} value={name}/>
                    ))}
                </datalist>

                {commutes.length > 0 && (
                    <PopularTrips
                        commutes={commutes}
                        title={t("trip.popularTrips")}
                        t={t}
                    />
                )}
            </div>
        </section>
    );
};

export default TripPlanner;