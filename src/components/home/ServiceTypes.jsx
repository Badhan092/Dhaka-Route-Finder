import { useRouter } from "next/router";
import { SERVICE_THEMES } from "@/data/styles";
import { useLanguage } from "@/context/LanguageContext";
import { convertToBanglaNumber } from "@/utils/convertToBanglaNumber";

import SectionHead from "@/components/Layouts/SectionHead";
import ServiceCard from "@/components/services/ServiceCard"


const BUSES_PATH = "/buses";

const ServiceTypes = ({ types }) => {

    const router = useRouter();
    const { t, language } = useLanguage();
    const formatNumber = (n) => (language === "bn" ? convertToBanglaNumber(n) : n);

    const max = Math.max(...types.map((type) => type.n), 1);

    const handleSelect = (filter) => router.push({ pathname: BUSES_PATH, query: { type: filter } });

    return (
        <section aria-labelledby="types" className="my-14">
            <SectionHead
                id="types"
                eyebrow={t("Explore")}
                title={t("Browse by service type")}
                subtitle={t(
                    "Bars compare each type with the largest one. A bus can list more than one type, so counts overlap."
                )}
            />

            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
                {types.map((type, i) => (
                    <ServiceCard
                        key={type.label}
                        type={type}
                        theme={SERVICE_THEMES[i % SERVICE_THEMES.length]}
                        max={max}
                        t={t}
                        formatNumber={formatNumber}
                        onSelect={handleSelect}
                    />
                ))}
            </div>
        </section>
    );
};

export default ServiceTypes;