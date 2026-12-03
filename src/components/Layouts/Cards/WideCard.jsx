import React from "react";
import {TONES,} from "@/data/styles";

import Chip from "@/components/ui/Chip";
import IconBadge from "@/components/ui/IconBadge"
import CardText from "@/components/ui/CardText";
import BentoCard from "@/components/Layouts/Cards/BentoCard";


const WideCard = ({card, t}) => {

    const {tone, icon, titleKey, descKey, chips, translateChips, chipIcon} = card;

    return (
        <BentoCard tone={tone} className="md:col-span-2">
            <div className="flex items-start gap-4">
                <IconBadge icon={icon} className={TONES[tone].icon}/>
                <div>
                    <CardText title={t(titleKey)} description={t(descKey)}/>
                </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
                {chips.map((chip) => (
                    <Chip key={chip} icon={chipIcon} className={TONES[tone].chip}>
                        {translateChips ? t(chip) : chip}
                    </Chip>
                ))}
            </div>
        </BentoCard>
    );
};

export default WideCard;