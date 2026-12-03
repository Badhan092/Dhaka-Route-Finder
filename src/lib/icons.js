//Arrow Icon
export const ArrowIcon = ({className = ""}) => {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className={className}
        >
            <path d="M7 17 17 7M8 7h9v9"/>
        </svg>
    );
}


//Bus Icon
export const BusIcon = ({className = ""}) => {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className={className}
        >
            <rect x="4" y="3" width="16" height="15" rx="3"/>
            <path d="M4 11h16M8 18v2.5M16 18v2.5"/>
        </svg>
    );
}