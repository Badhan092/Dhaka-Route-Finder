import React from "react";

const RoutePattern = () => (
    <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 z-0 hidden h-full w-[38%] opacity-[0.40] lg:block"
    >
        <svg
            viewBox="0 0 420 360"
            fill="none"
            className="h-full w-full"
            preserveAspectRatio="xMidYMid slice"
        >
            <path
                d="M420 -30H300C250 -30 250 45 250 90V120C250 155 220 175 185 175H140C95 175 95 220 95 260V390"
                stroke="#BAE6FD"
                strokeWidth="2"
                strokeDasharray="7 9"
            />
            <path
                d="M450 60H360C320 60 320 105 320 140V180C320 220 280 240 240 240H210"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeDasharray="7 9"
            />

            <circle cx="250" cy="90" r="7" fill="#BAE6FD"/>
            <circle cx="95" cy="260" r="7" fill="#BAE6FD"/>
            <circle cx="320" cy="140" r="7" fill="#FFFFFF"/>

            <circle cx="250" cy="90" r="14" stroke="#BAE6FD"/>
            <circle cx="95" cy="260" r="14" stroke="#BAE6FD"/>
        </svg>
    </div>
);


export default RoutePattern;