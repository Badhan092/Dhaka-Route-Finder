import {useState} from "react";

import {useLanguage} from "@/context/LanguageContext";
import {ArrowRight, CircleDot, Flag, Search,} from "lucide-react";
import {TripPlanner_STYLES} from "@/data/styles";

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
            className={TripPlanner_STYLES.section}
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
                        className={TripPlanner_STYLES.submitButton}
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
                        t={t}
                        title={t("trip.popularTrips")}
                        commutes={commutes}
                    />
                )}
            </div>
        </section>
    );
};

export default TripPlanner;