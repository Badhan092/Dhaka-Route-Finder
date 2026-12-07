import {createContext, useContext, useEffect, useMemo, useRef, useState,} from "react";

const STORAGE_KEY = "dhaka-bus-finder-language";
const DEFAULT_LANGUAGE = "en";
const SUPPORTED_LANGUAGES = ["en", "bn"];

const translations = {

    en: {

        //Navigation
        "mobile.drawer.header": "Where to?",
        "mobile.drawer.footer": "Know your route before you leave.",

        //Header:
        "Dhaka Bus Finder": "Dhaka Bus Finder",
        "Home": "Home",
        "Explore": "Explore",
        "Directory": "Directory",
        "Saved": "Saved",
        "Find a Bus": "Find a Bus",
        "hero.badge": "Dhaka City Transit • Dhaka Bus Directory",
        "hero.titleBefore": "Navigate",
        "hero.titleHighlight": "Dhaka",
        "hero.titleAfter": "with Ease",
        "hero.description": "From Mirpur to Motijheel, Uttara to Sadarghat, find reliable routes, counters, and stoppages across all local, semi-sitting, and AC services.",

        //Stats:
        "stats.badge": "Network intelligence",
        "stats.title": "Dhaka at a glance",
        "stats.details": "Discover the numbers behind Dhaka's connected bus network.",
        "stats.overview": "Dataset overview",

        //Trip Planner:
        "trip.title": "Plan your trip",
        "trip.description": "Find the right bus. Discover your route.",
        "trip.directRoutes": "Direct routes",
        "trip.findBuses": "Find buses",
        "trip.popularTrips": "Popular trips",

        //How It Works:
        "simple_convenient": "Simple & convenient",
        "your_journey": "Your journey",
        "simplified": "simplified",
        "finding_right_bus": "Finding the right bus in Dhaka doesn't have to be complicated.",
        "three_easy_steps": "Three easy steps",
        "less_confusion": "Less confusion.",
        "more_confident_journeys": "More confident journeys.",
        "made_for_dhaka_commuters": "Made for Dhaka commuters",

        // BusSearchForm
        "All buses": "All buses",
        "buses.browseAll": "Browse all {n} buses, A–Z.",
        "search.busPlaceholder": "e.g. Alif, Bikash, Achim...",
        "search.stopPlaceholder": "e.g. Farmgate, Mirpur 10...",

        // BusCard translations
        "busCard.stops": "{n} Stops",
        "busCard.via": "Via {stops}",
        "View Route": "View Route",


        //Step
        "step.badge": "Easy & Convenient",
        "step.title": "Your Journey, Simplified",
        "step.des": "Finding the right bus in Dhaka doesn't have to be complicated",
        "step.label": "Step",

        //Step One
        "step_search_title": "Search your route",
        "step_search_text": "Enter where you're starting and where you want to go. We'll match the right buses from Dhaka's bus network.",
        "step_search_cta": "Find route",
        "step_search_chip1": "Mirpur 10",
        "step_search_chip2": "Motijheel",
        "step_search_chip3": "Direct bus",

        //Step Two
        "step_compare_title": "Compare your options",
        "step_compare_text": "See bus services, stops and routes side by side, then pick the most convenient option for your trip.",
        "step_compare_cta": "View all buses",
        "step_compare_chip1": "Semi-sitting",
        "step_compare_chip2": "AC",
        "step_compare_chip3": "General",

        //Step Three
        "step_hubs_title": "Start from a hub stop",
        "step_hubs_text": "See at a glance which buses stop at major interchanges like Paltan, Shahbag, Mirpur 10 and Farmgate.",
        "step_hubs_cta": "View hubs",
        "step_hubs_chip1": "Paltan",
        "step_hubs_chip2": "Shahbag",
        "step_hubs_chip3": "Farmgate",
        "step_hubs_chip4": "Airport",

        //Step Four
        "step_services_title": "Choose by service type",
        "step_services_text": "Filter by semi-sitting, general, AC, local or circular, and find the bus that suits you.",
        "step_services_cta": "View services",
        "step_services_chip1": "AC service",
        "step_services_chip2": "Local",
        "step_services_chip3": "Circular",

        //Step Five
        "step_fare_title": "Know the estimated fare",
        "step_fare_text": "Check the BRTA-based approximate fare on every bus, so you know the cost before you travel.",
        "step_fare_cta": "View fares",
        "step_fare_chip1": "৳10 – ৳45",
        "step_fare_chip2": "BRTA rate",
        "step_fare_chip3": "Transparent fare",

        //Step Six
        "step_save_title": "Save & travel",
        "step_save_text": "Save your favourite buses so you can find them quickly next time and travel with confidence.",
        "step_save_cta": "Saved buses",
        "step_save_chip1": "Save",
        "step_save_chip2": "Quick access",
        "step_save_chip3": "Free",


        //Commuter Tips
        "commuter.tips.badge": "Commuter tips",
        "commuter.tips.title": "Ride smarter in Dhaka",
        "commuter.tips.description": "Short tips from everyday commuters. Drag or swipe to read them all.",

        "commuter.one.tag": "Timing",
        "commuter.one.title": "Leave before the rush",
        "commuter.one.text": "Mornings and evenings get crowded. Leave 20–30 minutes early to secure a comfortable seat.",

        "commuter.two.tag": "Route",
        "commuter.two.title": "Check the stop list first",
        "commuter.two.text": "Stop names vary. Check the route page to confirm your destination before boarding.",

        "commuter.three.tag": "Fare",
        "commuter.three.title": "Keep small change ready",
        "commuter.three.text": "Fares depend on distance. Small notes make paying quick and avoid arguments over change.",

        "commuter.four.tag": "Onboard",
        "commuter.four.title": "Tell the helper your stop",
        "commuter.four.text": "Say your stop name when you board. The helper can call it out before you arrive.",

        "commuter.five.tag": "Shortcut",
        "commuter.five.title": "Save the routes you use",
        "commuter.five.text": "Tap Save on a bus you ride often, so your daily routes are one tap away.",

        "commuter.six.tag": "Boarding",
        "commuter.six.title": "Board where it stops",
        "commuter.six.text": "Wait at the marked stop and step back from the road. Buses rarely stop in between.",


        //How It Works
        "why-us.badge": "Why Dhaka Bus Finder",
        "why-us.title": "Everything you need to",
        "why-us.highlight": "ride with confidence",
        "why-us.subtitle": "More than a route list: stops, fares, services and hubs in one place.",

        "why_stops_title": "Every stop, in order",
        "why_stops_desc": "See the full stop-by-stop path of any bus before you leave home.",
        "why_fare_title": "Estimated fare",
        "why_fare_desc": "BRTA-based approximate fares so you know the cost upfront.",
        "why_lang_title": "Bangla & English",
        "why_lang_desc": "Switch language anytime. Stop names work in both.",
        "why_types_title": "Five service types",
        "why_types_desc": "Compare buses by the kind of service that suits you.",
        "why_hubs_title": "Major interchange hubs",
        "why_hubs_desc": "Spot the busiest junctions and which buses meet there.",
        "why_save_title": "Save your regular buses",
        "why_save_desc": "Bookmark the routes you use daily for one-tap access.",
        "why_save_chip": "Saved on your device",
        "semi_sitting": "Semi-sitting",
        "general": "General",
        "ac_service": "AC",
        "local_service": "Local",
        "circular": "Circular",


        //CTA
        "cta.badge": "Saved routes",
        "cta.title": "Ride the same routes every day?",
        "cta.details": "Save your regular trips and open them again in one tap.",
        "cta.button.one": "Open saved routes",
        "cta.button.two": "Browse all buses",
        "cta.point.one": "No account needed",
        "cta.point.two": "Saved in this browser",
        "cta.point.three": "Open a trip in one tap",


        //FAQ:
        "faq.badge": "FAQ",
        "faq.title": "Good to know",
        "faq.subtitle": "What the data does and doesn’t cover.",
        "faq.disclaimer": "Route data comes from a community-compiled spreadsheet and may be out of date. Check locally before you travel.",

        "faq.one.q": "How do I find a bus between two stops?",
        "faq.one.a": "Choose your starting stop and your destination, then search. Direct buses and journeys that need a change are shown separately.",

        "faq.two.q": "What if there is no direct bus?",
        "faq.two.a": "Journeys that need a change of bus are shown separately, with the transfer stop where you switch. Check locally that both buses actually serve that stop.",

        "faq.three.q": "What if there is no direct bus?",
        "faq.three.a": "Journeys that need a change of bus are shown separately, with the transfer stop where you switch. Check locally that both buses actually serve that stop.",

        "faq.four.q": "Does each bus run in both directions?",
        "faq.four.a": "The route data lists every bus with a two-way arrow and has no one-way information, so routes are treated as running both ways. Check locally if a service is one-way.",

        "faq.five.q": "How reliable are the fares?",
        "faq.five.a": "The route spreadsheet has no fares. Any fare shown is approximate and unverified, so confirm with the conductor.",

        "faq.six.q": "Are schedules and travel times included?",
        "faq.six.a": "No. The data has stop sequences only, so there are no timetables, operating hours or travel-time estimates.",

        "faq.seven.q": "Why can’t I find my stop?",
        "faq.seven.a": "Only stops that appear in the route data can be searched. Try a nearby or better-known stop, or check the spelling.",


        //Footer
        "footer.title.before": "Every route, stop and fare",
        "footer.title.after": "across the city.",
        "footer.details": "The metropolitan commuter transit guide for getting around Dhaka without the guesswork.",
        "footer.disclaimer": "Data is sourced from Dhaka City transit records. Fares and stop sequences reflect BRTA and local\n" + "operator routes, and may change.",
        "footer.copyright": "Built for Dhaka commuters.",
        "footer.button.one": "Find a bus",
        "footer.button.two": "Browse all routes",
        "footer.report.text": "Spotted a wrong fare or missing stop?",
        "footer.report.link": "Report an issue",


        "footer.menu.one": "Explore",
        "footer.menu.two": "Resources",
        "footer.menu.three": "Popular areas",
        "footer.menu.four": "Company",

        "footer.label.one": "Find a bus",
        "footer.label.two": "All routes",
        "footer.label.three": "Fare calculator",
        "footer.label.four": "Stops near me",

        "footer.label.five": "How it works",
        "footer.label.six": "Data sources",
        "footer.label.seven": "FAQ",
        "footer.label.eight": "Report an issue",

        "footer.label.nine": "Mirpur",
        "footer.label.ten": "Uttara",
        "footer.label.eleven": "Motijheel",
        "footer.label.twelve": "Gulshan",

        "footer.label.thirteen": "About",
        "footer.label.fourteen": "Contact",
        "footer.label.fifteen": "Privacy",
        "footer.label.sixteen": "Terms",


    },
    bn: {

        //Navigation
        "mobile.drawer.footer": "যাত্রার আগে জেনে নিন আপনার পথ।",
        "mobile.drawer.header": "কোথায় যাবেন? ",

        //Header:
        "Dhaka Bus Finder": "ঢাকা বাস ফাইন্ডার",
        "Home": "হোম",
        "Explore": "ঘুরে দেখুন",
        "Directory": "বাসের তালিকা",
        "Saved": "সংরক্ষিত",
        "Find a Bus": "বাস খুঁজুন",

        //Hero:
        "hero.badge": "ঢাকা সিটি ট্রানজিট • ঢাকা বাস ডিরেক্টরি",
        "hero.titleBefore": " ",
        "hero.titleHighlight": "ঢাকার পথ",
        "hero.titleAfter": "এখন হাতের মুঠোয়",
        "hero.description": "সঠিক বাস, কাছের কাউন্টার আর পথের প্রতিটি স্টপেজ খুঁজে নিন, লোকাল থেকে এসি, পুরো শহর জুড়ে।",
        "All DMP Corridors": "সকল ডিএমপি করিডোর",
        "Verified Stoppages": "যাচাইকৃত বাস স্টপেজ",
        "Showing": "দেখানো হচ্ছে",

        //Homepage:
        "stats.badge": "নেটওয়ার্ক ইন্টেলিজেন্স",
        "stats.title": "ঢাকা এক দৃষ্টিতে",
        "stats.details": "ঢাকার সংযুক্ত বাস নেটওয়ার্কের পিছনের সংখ্যা খুঁজুন।",
        "stats.overview": "ডেটাসেট ওভারভিউ",

        //Stats Strip:
        "Bus routes": "বাস রুট",
        "Routes across Dhaka": "ঢাকার মধ্যে রুট",
        "Distinct stops": "ভিন্ন স্টপ",
        "Connected locations": "সংযুক্ত স্থান",
        "Service types": "সার্ভিসের ধরন",
        "Different bus categories": "বিভিন্ন বাসের ধরন",
        "Longest route": "সবচেয়ে দীর্ঘ রুট",
        "Stops on a single route": "একটি রুটে স্টপ",

        //Trip Planner:
        "trip.title": "আপনার যাত্রা পরিকল্পনা করুন",
        "trip.description": "সঠিক বাস খুঁজুন। আপনার রুট আবিষ্কার করুন।",
        "trip.directRoutes": "সরাসরি রুট",
        "trip.findBuses": "বাস খুঁজুন",
        "trip.popularTrips": "পপুলার যাত্রা",

        //Steps:
        "step.badge": "সহজ ও সুবিধাজনক",
        "step.label": "ধাপ",
        "step.title": "আপনার যাত্রা,সহজীকৃত",
        "step.des": "ঢাকায় সঠিক বাস খুঁজে বের করা জটিল হতে হবে না।",

        //Step One
        "step_search_title": "আপনার রুট খুঁজুন",
        "step_search_text": "আপনি কোথা থেকে কোথায় যেতে চান তা লিখুন। আমরা ঢাকার বাস নেটওয়ার্ক থেকে মিলিয়ে সঠিক বাস বের করব।",
        "step_search_cta": "রুট খুঁজুন",
        "step_search_chip1": "মিরপুর ১০",
        "step_search_chip2": "মতিঝিল",
        "step_search_chip3": "সরাসরি বাস",

        //Step Two
        "step_compare_title": "বিকল্পগুলো তুলনা করুন",
        "step_compare_text": "বাস সার্ভিস, স্টপ ও রুট পাশাপাশি দেখুন। আপনার যাত্রার জন্য সবচেয়ে সুবিধাজনক বিকল্পটি বেছে নিন।",
        "step_compare_cta": "সব বাস দেখুন",
        "step_compare_chip1": "সেমি-সিটিং",
        "step_compare_chip2": "এসি",
        "step_compare_chip3": "সাধারণ",

        //Step Three
        "step_hubs_title": "হাব স্টপ থেকে শুরু করুন",
        "step_hubs_text": "পল্টন, শাহবাগ, মিরপুর ১০, ফার্মগেটের মতো প্রধান ইন্টারচেঞ্জে কোন কোন বাস থামে তা এক নজরে দেখুন।",
        "step_hubs_cta": "হাব দেখুন",
        "step_hubs_chip1": "পল্টন",
        "step_hubs_chip2": "শাহবাগ",
        "step_hubs_chip3": "ফার্মগেট",
        "step_hubs_chip4": "এয়ারপোর্ট",

        //Step Three
        "step_services_title": "সার্ভিস ধরন অনুযায়ী বেছে নিন",
        "step_services_text": "সেমি-সিটিং, সাধারণ, এসি, লোকাল বা সার্কুলার, পছন্দ অনুযায়ী ফিল্টার করে আপনার মতো বাস খুঁজে নিন।",
        "step_services_cta": "সার্ভিস দেখুন",
        "step_services_chip1": "এসি সার্ভিস",
        "step_services_chip2": "লোকাল",
        "step_services_chip3": "সার্কুলার",

        //Step Four
        "step_fare_title": "আনুমানিক ভাড়া জানুন",
        "step_fare_text": "প্রতিটি বাসে বিআরটিএ নির্ধারিত আনুমানিক ভাড়া দেখুন, যাতে যাত্রার আগেই খরচের ধারণা পান।",
        "step_fare_cta": "ভাড়া দেখুন",
        "step_fare_chip1": "৳১০ – ৳৪৫",
        "step_fare_chip2": "বিআরটিএ রেট",
        "step_fare_chip3": "স্বচ্ছ ভাড়া",

        //Step Five
        "step_save_title": "সংরক্ষণ করুন এবং ভ্রমণ করুন",
        "step_save_text": "পছন্দের বাস সংরক্ষণ করুন, যাতে পরের বার দ্রুত খুঁজে পান এবং নিশ্চিন্তে যাত্রা করতে পারেন।",
        "step_save_cta": "সংরক্ষিত বাস",
        "step_save_chip1": "সংরক্ষণ",
        "step_save_chip2": "দ্রুত অ্যাক্সেস",
        "step_save_chip3": "ফ্রি",

        //How It Works:
        "why-us.badge": "কেন ঢাকা বাস ফাইন্ডার",
        "why-us.title": "আত্মবিশ্বাসে চলার জন্য",
        "why-us.highlight": "যা যা দরকার",
        "why-us.subtitle": "শুধু রুটের তালিকা নয়: স্টপ, ভাড়া, সার্ভিস ও হাব, সব এক জায়গায়।",

        "why_stops_title": "প্রতিটি স্টপ, ক্রমানুসারে",
        "why_stops_desc": "বাড়ি থেকে বের হওয়ার আগেই যেকোনো বাসের পূর্ণ স্টপ-তালিকা দেখে নিন।",
        "why_fare_title": "আনুমানিক ভাড়া",
        "why_fare_desc": "বিআরটিএ ভিত্তিক আনুমানিক ভাড়া, যাতে আগেই খরচ জানতে পারেন।",
        "why_lang_title": "বাংলা ও ইংরেজি",
        "why_lang_desc": "যেকোনো সময় ভাষা বদলান। স্টপের নাম দুই ভাষাতেই চলে।",
        "why_types_title": "পাঁচ ধরনের সার্ভিস",
        "why_types_desc": "পছন্দের সার্ভিস অনুযায়ী বাস তুলনা করুন।",
        "why_hubs_title": "প্রধান ইন্টারচেঞ্জ হাব",
        "why_hubs_desc": "ব্যস্ততম জংশন এবং সেখানে কোন কোন বাস মিলিত হয় তা দেখুন।",
        "why_save_title": "নিয়মিত বাস সংরক্ষণ করুন",
        "why_save_desc": "প্রতিদিনের রুট বুকমার্ক করে এক ট্যাপেই খুলুন।",
        "why_save_chip": "আপনার ডিভাইসে সংরক্ষিত",
        "semi_sitting": "সেমি-সিটিং",
        "general": "সাধারণ",
        "ac_service": "এসি",
        "local_service": "লোকাল",
        "circular": "সার্কুলার",
        "less_confusion": "কম বিভ্রান্তি,",
        "more_confident_journeys": "বেশি আত্মবিশ্বাসী যাত্রা।",
        "made_for_dhaka_commuters": "ঢাকার যাত্রীদের জন্য তৈরি",


        //Service Types:
        "Semi-Sitting": "সেমি-সিটিং",
        "Regular": "সাধারণ",
        "AC services": "এসি সার্ভিস",
        "Local service": "লোকাল সার্ভিস",
        "Circular": "সার্কুলার",
        "bus": "বাস",
        "buses": "বাস",
        "Browse by service type": "সার্ভিসের ধরন অনুযায়ী খুঁজুন",
        "Bars compare each type with the largest one. A bus can list more than one type, so counts overlap.": "বারগুলো প্রতিটি ধরনকে সবচেয়ে বড় ধরনের সঙ্গে তুলনা করে। একটি বাস একাধিক ধরনের হতে পারে, তাই সংখ্যাগুলো একে অপরের সঙ্গে মিলে যেতে পারে।",

        //Hub Stops:
        "Dhaka transit network": "ঢাকার ট্রানজিট নেটওয়ার্ক",
        "Where the city connects.": "যেখানে শহর এক হয়।",
        "Explore Dhaka's busiest interchange points and discover the bus services connecting different parts of the city.": "ঢাকার সবচেয়ে ব্যস্ত ইন্টারচেঞ্জ পয়েন্টগুলো দেখুন এবং শহরের বিভিন্ন অংশকে যুক্ত করা বাস সার্ভিস খুঁজে নিন।",
        "Explore all routes": "সব রুট দেখুন",
        "Transit hub": "ট্রানজিট হাব",
        "Major bus interchange": "প্রধান বাস ইন্টারচেঞ্জ",
        "Serving this location": "এই স্থানে চলাচলকারী",
        "Available services": "উপলব্ধ সার্ভিস",
        "Explore buses": "বাস দেখুন",
        "hubs.ariaLabel": "{name} এ চলাচলকারী {n}টি বাস দেখুন",
        "hubs.more": "আরও {n}টি",

        //Commuter Tips
        "commuter.tips.badge": "যাত্রীদের পরামর্শ",
        "commuter.tips.title": "স্মার্ট যাত্রায়, সহজ ঢাকা",
        "commuter.tips.description": "নিত্যদিনের যাত্রীদের কাছ থেকে কিছু দরকারি টিপস। সবগুলো পড়তে ড্র্যাগ বা সোয়াইপ করুন।",

        "commuter.one.tag": "সময় নির্বাচন",
        "commuter.one.title": "যানজটের আগেই বের হন",
        "commuter.one.text": "সকাল-সন্ধ্যায় ভিড় বেশি থাকে। তাই ২০–৩০ মিনিট আগে বের হলে সহজেই বসার আসন পেতে পারেন।",

        "commuter.two.tag": "রুট",
        "commuter.two.title": "পূর্বেই বাসের স্টপেজ দেখুন",
        "commuter.two.text": "স্টপেজের নাম ভিন্ন হতে পারে। তাই বাসের রুট তালিকা দেখে গন্তব্যের স্টপেজ নিশ্চিত করুন।",

        "commuter.three.tag": "ভাড়া",
        "commuter.three.title": "খুচরা টাকা সঙ্গে রাখুন",
        "commuter.three.text": "দূরত্ব অনুযায়ী বাসভাড়া নির্ধারিত হয়। তাই ভাংতি ঝামেলা এড়াতে ছোট নোট বা খুচরা টাকা রাখুন।",

        "commuter.four.tag": "বাসে উঠুন",
        "commuter.four.title": "গন্তব্যের নাম জানান",
        "commuter.four.text": "বাসে ওঠার সময় আপনার গন্তব্য জানান, হেলপার আপনাকে সঠিক সময়ে নামতে সাহায্য করবেন।",

        "commuter.five.tag": "শর্টকাট",
        "commuter.five.title": "প্রয়োজনীয় রুট সংরক্ষণ",
        "commuter.five.text": "নিয়মিত যাতায়াতের বাসে সেভ করুন, যাতে প্রতিদিনের রুট এক ট্যাপেই খুঁজে পান।",

        "commuter.six.tag": "বাসে ওঠা",
        "commuter.six.title": "নির্ধারিত স্টপেজে বাসে উঠুন",
        "commuter.six.text": "নির্ধারিত স্টপেজে অপেক্ষা করুন এবং রাস্তা থেকে দূরে থাকুন। বাস সাধারণত মাঝপথে থামে না।",


        //Bus Search Form:
        "All buses": "সব বাস",
        "buses.browseAll": "সব বাস দেখুন, বর্ণানুক্রমে।",
        "Search Bus Name": "বাসের নাম খুঁজুন",
        "Serves Area / Stop": "এলাকা / স্টপেজ",
        "Service Type": "সার্ভিসের ধরন",
        "All service types": "সব ধরনের সার্ভিস",
        "search.busPlaceholder": "যেমন: আলিফ, বিকাশ, আছিম...",
        "search.stopPlaceholder": "যেমন: ফার্মগেট, মিরপুর ১০...",
        "Filter": "ফিল্টার",
        "Clear": "মুছে ফেলুন",

        //Bus Card:
        "busCard.stops": "{n}টি স্টপ",
        "busCard.via": "{stops} হয়ে",
        "View Route": "রুট দেখুন",

        //Pagination:
        "Previous": "আগের",
        "Next": "পরের",
        "Page {currentPage} of {totalPages}": "{totalPages} পৃষ্ঠার মধ্যে {currentPage}",
        "Bus directory pagination": "বাসের তালিকার পৃষ্ঠা নেভিগেশন",

        //Bus Route:
        "Counter": "কাউন্টার",
        "Route": "রুট",
        "Stops": "স্টপ",
        "Stop": "স্টপ",
        "Stoppage": "স্টপেজ",
        "Stoppages": "স্টপেজ",
        "Route map": "রুট মানচিত্র",
        "Route map of {bus}": "{bus} এর রুট মানচিত্র",
        "Timing": "সময়",
        "Fare": "ভাড়া",
        "Onboard": "বাসে উঠুন",
        "Shortcut": "শর্টকাট",
        "Boarding": "যাত্রা শুরু করা",


        //Faq:
        "faq.badge": "সাধারণ জিজ্ঞাসা",
        "faq.title": "জেনে রাখা ভালো",
        "faq.subtitle": "রুট আছে, সময়সূচি নেই: বাকিটা জেনে নিন।",
        "faq.disclaimer": "রুটের তথ্য কমিউনিটির সংকলিত একটি স্প্রেডশিট থেকে নেওয়া এবং পুরোনো হতে পারে। যাত্রার আগে স্থানীয়ভাবে যাচাই করে নিন।",

        "faq.one.q": "দুটি স্টপেজের মধ্যে বাস কীভাবে খুঁজব?",
        "faq.one.a": "আপনার শুরুর স্টপেজ ও গন্তব্য বেছে নিয়ে সার্চ করুন। সরাসরি বাস এবং বাস বদলাতে হয় এমন যাত্রাপথ আলাদাভাবে দেখানো হয়।",

        "faq.two.q": "সরাসরি বাস না থাকলে কী করব?",
        "faq.two.a": "বাস বদলাতে হয় এমন যাত্রাপথ আলাদাভাবে দেখানো হয়, সঙ্গে কোন স্টপেজে বাস বদলাতে হবে তা-ও জানানো হয়। দুটি বাসই ওই স্টপেজে থামে কি না, স্থানীয়ভাবে যাচাই করে নিন।",

        "faq.three.q": "প্রতিটি বাস কি দুই দিকেই চলে?",
        "faq.three.a": "রুটের ডেটায় প্রতিটি বাসকে দ্বিমুখী তীর দিয়ে দেখানো হয়েছে এবং একমুখী রুটের কোনো তথ্য নেই। তাই ধরে নেওয়া হয়েছে সব রুট দুই দিকেই চলে। কোনো সার্ভিস একমুখী হলে স্থানীয়ভাবে যাচাই করুন।",

        "faq.four.q": "ভাড়ার তথ্য কতটা নির্ভরযোগ্য?",
        "faq.four.a": "রুটের স্প্রেডশিটে কোনো ভাড়ার তথ্য নেই। দেখানো ভাড়া আনুমানিক ও যাচাই করা নয়, তাই কনডাক্টরের কাছ থেকে নিশ্চিত হয়ে নিন।",

        "faq.five.q": "সময়সূচি ও যাত্রার সময় কি দেওয়া আছে?",
        "faq.five.a": "না। ডেটায় শুধু স্টপেজের ক্রম আছে, তাই কোনো সময়সূচি, চলাচলের সময় বা যাত্রার সময়ের আনুমানিক হিসাব নেই।",

        "faq.six.q": "আমার স্টপেজ খুঁজে পাচ্ছি না কেন?",
        "faq.six.a": "রুটের ডেটায় যে স্টপেজগুলো আছে, শুধু সেগুলোই সার্চ করা যায়। কাছের বা বেশি পরিচিত কোনো স্টপেজ চেষ্টা করুন, অথবা বানান মিলিয়ে দেখুন।",

        "faq.seven.q": "রুটের তথ্য কতটা হালনাগাদ?",
        "faq.seven.a": "তথ্যটি কমিউনিটির সংকলিত স্প্রেডশিট থেকে নেওয়া, তাই সর্বশেষ আপডেটের পর রুট বদলে যেতে, নতুন যোগ হতে বা বন্ধ হয়ে যেতে পারে। যাত্রার আগে সবসময় স্থানীয়ভাবে যাচাই করে নিন।",


        //CTA Band:
        "cta.badge": "সংরক্ষিত রুট",
        "cta.title": "প্রতিদিন একই রুটে যাতায়াত করেন?",
        "cta.details": "আপনার নিয়মিত ট্রিপগুলো সংরক্ষণ করুন এবং এক ট্যাপেই আবার খুলুন।",
        "cta.button.one": "সংরক্ষিত রুট খুলুন",
        "cta.button.two": "সব বাস দেখুন",
        "cta.point.one" : "অ্যাকাউন্টের প্রয়োজন নেই",
        "cta.point.two" : "এই ব্রাউজারে সংরক্ষিত",
        "cta.point.three" : "এক ট্যাপেই ট্রিপ খুলুন",


        //Footer
        "footer.title.before": "বাসের রুট থেকে ভাড়া",
        "footer.title.after": "সব হাতের মুঠোয়!",
        "footer.details": "ঢাকায় সহজে ও নির্ভুলভাবে যাতায়াতের জন্য আপনার নির্ভরযোগ্য গণপরিবহন নির্দেশিকা।",
        "footer.disclaimer": "তথ্যগুলো ঢাকা শহরের গণপরিবহন রেকর্ড থেকে সংগ্রহ করা হয়েছে। ভাড়া ও স্টপেজের ক্রম বিআরটিএ এবং স্থানীয় বাস অপারেটরদের রুট অনুযায়ী নির্ধারিত, যা সময়ের সঙ্গে পরিবর্তিত হতে পারে।",
        "footer.copyright": "ঢাকার যাত্রীদের কথা মাথায় রেখে তৈরি।",
        "footer.button.one": "বাস খুঁজুন",
        "footer.button.two": "সকল রুট দেখুন ",
        "footer.report.text": "ভাড়ার ভুল তথ্য বা কোনো স্টপেজ বাদ পড়েছে?",
        "footer.report.link": "সমস্যাটি জানান",

        "footer.menu.one": "অনুসন্ধান",
        "footer.menu.two": "তথ্যসূত্র",
        "footer.menu.three": "জনপ্রিয় এলাকা",
        "footer.menu.four": "আমাদের সম্পর্কে",

        "footer.label.one": "বাস খুঁজুন",
        "footer.label.two": "সকল বাস রুট",
        "footer.label.three": "ভাড়া হিসাব করুন",
        "footer.label.four": "কাছাকাছি বাস স্টপেজ",

        "footer.label.five": "যেভাবে কাজ করে",
        "footer.label.six": "তথ্যের উৎস",
        "footer.label.seven": "সাধারণ জিজ্ঞাসা",
        "footer.label.eight": "সমস্যা জানান",

        "footer.label.nine": "মিরপুর",
        "footer.label.ten": "উত্তরা",
        "footer.label.eleven": "মতিঝিল",
        "footer.label.twelve": "গুলশান",

        "footer.label.thirteen": "পরিচিতি",
        "footer.label.fourteen": "যোগাযোগ",
        "footer.label.fifteen": "গোপনীয়তা নীতি",
        "footer.label.sixteen": "ব্যবহারের শর্তাবলি",


        // Dhaka Locations:
        "Azimpur": "আজিমপুর",
        "Airport": "এয়ারপোর্ট",
        "Banani": "বনানী",
        "Dhanmondi": "ধানমন্ডি",
        "Dhanmondi 1": "ধানমন্ডি ১",
        "Dhanmondi 2": "ধানমন্ডি ২",
        "Dhanmondi 3": "ধানমন্ডি ৩",
        "Dhanmondi 4": "ধানমন্ডি ৪",
        "Dhanmondi 5": "ধানমন্ডি ৫",
        "Dhanmondi 6": "ধানমন্ডি ৬",
        "Dhanmondi 7": "ধানমন্ডি ৭",
        "Dhanmondi 8": "ধানমন্ডি ৮",
        "Dhanmondi 9": "ধানমন্ডি ৯",
        "Farmgate": "ফার্মগেট",
        "Gabtoli": "গাবতলী",
        "Gulshan": "গুলশান",
        "Gulshan 1": "গুলশান ১",
        "Gulshan 2": "গুলশান ২",
        "Gulshan 3": "গুলশান ৩",
        "Gulshan 4": "গুলশান ৪",
        "Gulshan 5": "গুলশান ৫",
        "Gulshan 6": "গুলশান ৬",
        "Gulshan 7": "গুলশান ৭",
        "Gulshan 8": "গুলশান ৮",
        "Gulshan 9": "গুলশান ৯",
        "Gulistan": "গুলিস্তান",
        "Jatrabari": "যাত্রাবাড়ী",
        "Kazipara": "কাজীপাড়া",
        "Khilkhet": "খিলক্ষেত",
        "Khilgaon": "খিলগাঁও",
        "Kawran Bazar": "কাওরান বাজার",
        "kalshi": "কালশী",
        "Kakoli": "কাকলী",
        "Kuril Bishwa Road": "কুড়িল বিশ্ব রোড",
        "Mohakhali": "মহাখালী",
        "Mohammadpur": "মোহাম্মদপুর",
        "Mirpur": "মিরপুর",
        "Mirpur 10": "মিরপুর ১০",
        "Mirpur 11": "মিরপুর ১১",
        "Mirpur 12": "মিরপুর ১২",
        "Mirpur 13": "মিরপুর ১৩",
        "Mirpur 14": "মিরপুর ১৪",
        "Mirpur 15": "মিরপুর ১৫",
        "Mirpur 1": "মিরপুর ১",
        "Mirpur 2": "মিরপুর ২",
        "Mirpur 3": "মিরপুর ৩",
        "Mirpur 4": "মিরপুর ৪",
        "Mirpur 5": "মিরপুর ৫",
        "Mirpur 6": "মিরপুর ৬",
        "Mirpur 7": "মিরপুর ৭",
        "Mirpur 8": "মিরপুর ৮",
        "Mirpur 9": "মিরপুর ৯",
        "Motijheel": "মতিঝিল",
        "Pallabi": "পল্লবী",
        "Paltan": "পল্টন",
        "Rampura": "রামপুরা",
        "Shyamoli": "শ্যামলী",
        "Shahbagh": "শাহবাগ",
        "Sadarghat": "সদরঘাট",
        "Savar": "সাভার",
        "Shantinagar": "শান্তিনগর",
        "Tejgaon": "তেজগাঁও",
        "Uttara": "উত্তরা",


        //Bus Names

    },
};

// --------------------------------------------------
// Translation utilities
// --------------------------------------------------

const isSupportedLanguage = (language) =>
    SUPPORTED_LANGUAGES.includes(language);

const getStoredLanguage = () => {
    if (typeof window === "undefined") return DEFAULT_LANGUAGE;

    try {
        const savedLanguage = window.localStorage.getItem(STORAGE_KEY);

        return isSupportedLanguage(savedLanguage)
            ? savedLanguage
            : DEFAULT_LANGUAGE;
    } catch {
        return DEFAULT_LANGUAGE;
    }
};

const interpolate = (text, params) => {
    if (!params) return text;

    return text.replace(/\{(\w+)\}/g, (match, key) => {
        return params[key] ?? match;
    });
};

const translateText = (value, dictionary) => {
    if (!value || !value.trim()) return value;

    const trimmedValue = value.trim();
    const translatedValue = dictionary[trimmedValue];

    if (!translatedValue) return value;

    const start = value.indexOf(trimmedValue);

    return (
        value.slice(0, start) +
        translatedValue +
        value.slice(start + trimmedValue.length)
    );
};

// --------------------------------------------------
// DOM translation utilities
// --------------------------------------------------

const SKIPPED_TAGS = new Set([
    "SCRIPT",
    "STYLE",
    "NOSCRIPT",
    "TEXTAREA",
]);

const TRANSLATABLE_ATTRIBUTES = [
    "placeholder",
    "title",
    "aria-label",
    "alt",
];

const translateDOM = (
    root,
    dictionary,
    textRecords,
    attributeRecords
) => {
    if (!root) return;

    const translateTextNode = (node) => {
        const currentValue = node.nodeValue || "";

        let record = textRecords.get(node);

        if (!record) {
            record = {
                original: currentValue,
                rendered: currentValue,
            };

            textRecords.set(node, record);
        } else if (currentValue !== record.rendered) {
            // React or another script updated the original text.
            record.original = currentValue;
        }

        const nextValue = translateText(
            record.original,
            dictionary
        );

        if (nextValue !== currentValue) {
            record.rendered = nextValue;
            node.nodeValue = nextValue;
        } else {
            record.rendered = currentValue;
        }
    };

    const translateAttributes = (element) => {
        let records = attributeRecords.get(element);

        if (!records) {
            records = new Map();
            attributeRecords.set(element, records);
        }

        TRANSLATABLE_ATTRIBUTES.forEach((attribute) => {
            if (!element.hasAttribute(attribute)) return;

            const currentValue = element.getAttribute(attribute) || "";

            let record = records.get(attribute);

            if (!record) {
                record = {
                    original: currentValue,
                    rendered: currentValue,
                };

                records.set(attribute, record);
            } else if (currentValue !== record.rendered) {
                record.original = currentValue;
            }

            const nextValue = translateText(
                record.original,
                dictionary
            );

            if (nextValue !== currentValue) {
                record.rendered = nextValue;
                element.setAttribute(attribute, nextValue);
            } else {
                record.rendered = currentValue;
            }
        });
    };

    const translateNode = (node) => {
        if (!node) return;

        if (node.nodeType === Node.TEXT_NODE) {
            translateTextNode(node);
            return;
        }

        if (node.nodeType !== Node.ELEMENT_NODE) return;

        const element = node;

        if (SKIPPED_TAGS.has(element.tagName)) return;

        translateAttributes(element);

        Array.from(element.childNodes).forEach(translateNode);
    };

    translateNode(root);
};

// --------------------------------------------------
// Language Context
// --------------------------------------------------

const LanguageContext = createContext(null);

export function LanguageProvider({children}) {

    const [language, setLanguage] = useState(DEFAULT_LANGUAGE);
    const [ready, setReady] = useState(false);

    // Keep original DOM content between language changes.
    const textRecordsRef = useRef(new WeakMap());
    const attributeRecordsRef = useRef(new WeakMap());

    // Initialize saved language.
    useEffect(() => {
        setLanguage(getStoredLanguage());
        setReady(true);
    }, []);

    // Persist language and update document metadata.
    useEffect(() => {
        if (!ready || typeof window === "undefined") return;

        try {
            window.localStorage.setItem(STORAGE_KEY, language);
        } catch {
            // Storage may be unavailable.
        }

        document.documentElement.lang = language;
    }, [language, ready]);

    // Automatically translate the entire application.
    useEffect(() => {

        if (!ready || typeof document === "undefined") return;

        const root = document.getElementById("__next") || document.body;
        const dictionary = translations[language] || {};
        const textRecords = textRecordsRef.current;
        const attributeRecords = attributeRecordsRef.current;

        // Translate existing content.
        translateDOM(
            root,
            dictionary,
            textRecords,
            attributeRecords
        );

        // Observe dynamically rendered React content.
        const observer = new MutationObserver((records) => {
            records.forEach((record) => {
                if (record.type === "characterData") {
                    translateDOM(
                        record.target,
                        dictionary,
                        textRecords,
                        attributeRecords
                    );

                    return;
                }

                if (record.type === "attributes") {
                    translateDOM(
                        record.target,
                        dictionary,
                        textRecords,
                        attributeRecords
                    );

                    return;
                }

                if (record.type === "childList") {
                    record.addedNodes.forEach((node) => {
                        translateDOM(
                            node,
                            dictionary,
                            textRecords,
                            attributeRecords
                        );
                    });
                }
            });
        });

        observer.observe(root, {
            childList: true,
            subtree: true,
            characterData: true,
            attributes: true,
            attributeFilter: TRANSLATABLE_ATTRIBUTES,
        });

        return () => observer.disconnect();
    }, [language, ready]);

    // Translation function.
    const t = (key, params) => {

        const translatedValue = translations[language]?.[key] ?? key;
        return interpolate(translatedValue, params);

    };

    // Toggle between English and Bangla.
    const toggleLanguage = () => {
        setLanguage((currentLanguage) =>
            currentLanguage === "en" ? "bn" : "en"
        );
    };

    const value = useMemo(() => ({
            language,
            setLanguage,
            toggleLanguage,
            t,
            ready,
        }),
        [language, ready]);

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
}

// --------------------------------------------------
// Custom Hook
// --------------------------------------------------

export function useLanguage() {
    const context = useContext(LanguageContext);

    if (!context) {
        throw new Error(
            "useLanguage must be used inside LanguageProvider"
        );
    }

    return context;
}
