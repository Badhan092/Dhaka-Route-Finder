import {useCallback, useEffect, useState} from "react";
import {getSaved, toggleSaved} from "@/lib/storage";

import PageHeader from "@/components/saved/PageHeader";
import EmptyState from "@/components/saved/EmptyState";
import SavedItem from "@/components/saved/SavedItem";

const SavedPage = () => {

    const [items, setItems] = useState([]);

    /** ---------------------------------------
     * Load saved items from local storage
     * --------------------------------------- **/
    useEffect(() => {
        setItems(getSaved());
    }, []);

    /** ----------------------
     * Remove saved item
     * ----------------------- **/
    const handleRemove = useCallback((item) => {
        toggleSaved(item);
        setItems(getSaved());
    }, []);

    return (

        <div className="relative w-full">
            <PageHeader count={items.length}/>

            {items.length > 0 ? (
                <section
                    aria-label="Your saved routes and buses"
                    className="grid grid-cols-1 gap-3 sm:grid-cols-2"
                >
                    {items.map((item) => (
                        <SavedItem
                            key={item.id}
                            item={item}
                            onRemove={handleRemove}
                        />
                    ))}
                </section>
            ) : (
                <EmptyState/>
            )}
        </div>

    );
};

export default SavedPage;
