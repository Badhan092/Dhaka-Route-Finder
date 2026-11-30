import React from "react";


const CardText = ({title, description}) => (
    <>
        <h3 className="text-sm font-bold text-slate-900">
            {title}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-slate-500">
            {description}
        </p>
    </>
);

export default CardText;