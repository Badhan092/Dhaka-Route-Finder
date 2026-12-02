import {useCallback, useState} from "react";
import {useRouter} from "next/router";
import {ArrowLeftRight, Search} from "lucide-react";

import LocationAutocomplete from "./LocationAutocomplete";
import {pushRecent} from "@/lib/storage";

const SEARCH_FIELDS = [
    {
        key: "from",
        label: "Starting Location (যেখান থেকে)",
        placeholder: "e.g. Mirpur 10, Farmgate...",
    },
    {
        key: "to",
        label: "Destination (যেখানে যাবেন)",
        placeholder: "e.g. Motijheel, Airport...",
    },
];

const HeroSearch = ({allStops = []}) => {

    const router = useRouter();
    const [from, setFrom] = useState("");
    const [to, setTo] = useState("");

    const isSearchDisabled = !from.trim() || !to.trim();

    /** -----------------------------------
     * Swap starting point and destination
     * ------------------------------------ **/
    const handleSwap = useCallback(() => {
        setFrom(to);
        setTo(from);
    }, [from, to]);

    /** -----------------------
     * Submit route search
     * ------------------------ **/
    const handleSearch = useCallback((event) => {

            event.preventDefault();

            const startLocation = from.trim();
            const destination = to.trim();

            if (!startLocation || !destination) return;

            pushRecent({from: startLocation, to: destination,});

            const query = new URLSearchParams({
                from: startLocation,
                to: destination,
            });

            router.push(`/routes?${query.toString()}`);
        },
        [from, to, router]
    );

    return (

        <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-md shadow-slate-200/50 sm:p-8">
            <form
                onSubmit={handleSearch}
                className="flex flex-col items-center gap-4 lg:flex-row"
            >
                {/* Starting Location */}
                <div className="w-full flex-1">
                    <LocationAutocomplete
                        label={SEARCH_FIELDS[0].label}
                        placeholder={SEARCH_FIELDS[0].placeholder}
                        value={from}
                        onChange={setFrom}
                        stops={allStops}
                    />
                </div>

                {/* Swap Locations */}
                <button
                    type="button"
                    onClick={handleSwap}
                    title="Swap Locations"
                    aria-label="Swap starting location and destination"
                    className="
                    mt-4
                    flex shrink-0 items-center justify-center
                    rounded-full border border-slate-200 p-2.5
                    text-slate-500
                    shadow-sm
                    transition-colors
                    hover:bg-slate-100
                    hover:text-emerald-600
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-emerald-500 lg:mt-5"
                >
                    <ArrowLeftRight className="h-4 w-4"/>
                </button>

                {/* Destination */}
                <div className="w-full flex-1">
                    <LocationAutocomplete
                        label={SEARCH_FIELDS[1].label}
                        placeholder={SEARCH_FIELDS[1].placeholder}
                        value={to}
                        onChange={setTo}
                        stops={allStops}
                    />
                </div>

                {/* Search Button */}
                <button
                    type="submit"
                    disabled={isSearchDisabled}
                    className="
                    mt-3
                    flex items-center justify-center gap-2
                    w-full
                    rounded-xl
                    bg-emerald-600
                    px-7 py-3
                    text-sm font-semibold
                    text-white
                    shadow-md
                    shadow-emerald-700/10
                    transition-all
                    hover:bg-emerald-700
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-emerald-500
                    focus-visible:ring-offset-2
                    disabled:cursor-not-allowed
                    disabled:bg-slate-200
                    disabled:text-slate-400
                    lg:mt-3
                    lg:w-auto"
                >
                    <Search className="h-4 w-4"/>
                    <span>Find Buses</span>
                </button>
            </form>
        </div>
    );
};

export default HeroSearch;
