import {Bookmark, Compass, Home, Search,} from 'lucide-react';


//Header
export const NAV_ITEMS = [
    {
        label: 'Home',
        href: '/',
        mobileIcon: Home, // desktop keeps the original (no icon)
        hint: 'Start here',
        isActive: (pathname) => pathname === '/',
    },
    {
        label: 'Find a Bus',
        href: '/routes',
        icon: Search,
        hint: 'Search by route or stop',
        isActive: (pathname) => ['/routes', '/search'].includes(pathname),
        hideLabelOnMobile: true,
    },
    {
        label: 'Directory',
        href: '/buses',
        icon: Compass,
        hint: 'Browse every bus',
        isActive: (pathname) => pathname.startsWith('/buses'),
    },
    {
        label: 'Saved',
        href: '/saved',
        icon: Bookmark,
        hint: 'Your favourite routes',
        isActive: (pathname) =>
            pathname === '/saved' || pathname.startsWith('/saved/'),
    },
];


//Footer
export const Footer_Columns = [
    {
        title: "footer.menu.one",
        links: [
            {label: "footer.label.one", href: "/"},
            {label: "footer.label.two", href: "/routes"},
            {label: "footer.label.three", href: "/fares"},
            {label: "footer.label.four", href: "/stops"},
        ],
    },
    {
        title: "footer.menu.two",
        links: [
            {label: "footer.label.five", href: "/how-it-works"},
            {label: "footer.label.six", href: "/data"},
            {label: "footer.label.seven", href: "/faq"},
            {label: "footer.label.eight", href: "/report"},
        ],
    },
    {
        title: "footer.menu.three",
        links: [
            {label: "footer.label.nine", href: "/area/mirpur"},
            {label: "footer.label.ten", href: "/area/uttara"},
            {label: "footer.label.eleven", href: "/area/motijheel"},
            {label: "footer.label.twelve", href: "/area/gulshan"},
        ],
    },
    {
        title: "footer.menu.four",
        links: [
            {label: "footer.label.thirteen", href: "/about"},
            {label: "footer.label.fourteen", href: "/contact"},
            {label: "footer.label.fifteen", href: "/privacy"},
            {label: "footer.label.sixteen", href: "/terms"},
        ],
    },
];


//Stops
export const Footer_Stops = [
    {label: "Uttara", href: "/area/uttara"},
    {label: "Mirpur", href: "/area/mirpur"},
    {label: "Farmgate", href: "/area/farmgate"},
    {label: "Shahbagh", href: "/area/shahbagh"},
    {label: "Motijheel", href: "/area/motijheel"},
];


//CtaPoints
export const POINTS = [
    "cta.point.one",
    "cta.point.two",
    "cta.point.three",
]