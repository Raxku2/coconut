// src/config/seo.js

export const SITE_URL = "https://kanigroup.top";

// Helper: serves crisp, fast ImageKit versions without losing visual quality
export function ikOptimize(url, params = "w-1200,f-auto,q-85") {
    if (!url || url.endsWith(".svg")) return url;
    return `${url}?tr=${params}`;
}

export const BRAND_ENTITY = {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "KANI Group",
    alternateName: ["KANI", "Maison KANI", "Maison KANI Group"],
    url: SITE_URL,
    logo: `${SITE_URL}/apple-touch-icon.png`,
    description:
        "KANI Group is a modern luxury maison uniting five independent houses across white-glove courier logistics, haute apparel, vanguard software engineering, bespoke IoT hardware, and contemporary decorative art.",
    email: "care@kanigroup.top",
    foundingDate: "2026",
    address: {
        "@type": "PostalAddress",
        addressLocality: "Kalna",
        addressRegion: "West Bengal",
        postalCode: "712512",
        addressCountry: "IN",
    },
    // Replace with your real official profile URLs as you launch them
    sameAs: [
        "https://www.linkedin.com/company/kanigroup.top",
        "https://www.instagram.com/kanigroup.top",
        "https://www.facebook.com/kanigroup.top",
    ],
    subOrganization: [
        {
            "@type": "Organization",
            name: "KANI Parcel",
            url: "https://parcel.kanigroup.top",
            description:
                "White-glove express courier and priority parcel custody for discerning brands and patrons.",
        },
        {
            "@type": "Organization",
            name: "MACHA",
            url: "https://macha.kanigroup.top",
            description:
                "Luxury apparel and collector-grade editorial merchandise maison defined by heavyweight textiles and quiet minimalism.",
        },
        {
            "@type": "Organization",
            name: "KANI Code Studio",
            url: "https://code.kanigroup.top",
            description:
                "Bespoke full-stack software architecture, cloud systems, and an elite coding mentorship atelier.",
        },
        {
            "@type": "Organization",
            name: "KANI Tech",
            url: "https://tech.kanigroup.top",
            description:
                "Hand-assembled IoT hardware, custom embedded electronics, and engineered smart systems.",
        },
        {
            "@type": "Organization",
            name: "KANI Art Studio",
            url: "https://art.kanigroup.top",
            description:
                "Avant-garde decorative works, sculptural accents, and contemporary art for refined interiors.",
        },
    ],
};

export const SEO_PAGES = {
    home: {
        title: "KANI Group — The Architecture of Haute Maestría",
        description:
            "Discover KANI Group, a modern maison uniting KANI Parcel, MACHA luxury apparel, KANI Code Studio, KANI Tech IoT hardware, and KANI Art Studio.",
        path: "/",
        image: ikOptimize(
            "https://ik.imagekit.io/kani/KANI/assets/site-thumbnail.png",
            "w-1200,h-630,c-at_max,f-jpg,q-85"
        ),
    },
    about: {
        title: "About Maison KANI — Philosophy, Craft & Five Houses | KANI Group",
        description:
            "Inside Maison KANI Group: our founding ethos, standards of precision, and the five independent houses redefining logistics, apparel, software, IoT, and art.",
        path: "/about",
        image: ikOptimize(
            "https://ik.imagekit.io/kani/KANI/assets/site-thumbnail.png",
            "w-1200,h-630,c-at_max,f-jpg,q-85"
        ),
    },
    privacy: {
        title: "Privacy & Discretion Charter | KANI Group",
        description:
            "How KANI Group protects client discretion, personal data, and digital privacy across kanigroup.top and all five houses.",
        path: "/privacypol",
    },
    terms: {
        title: "Terms & Conditions — La Charte KANI | KANI Group",
        description:
            "Official terms of engagement, intellectual property standards, and governance across KANI Group and its divisions.",
        path: "/t&c",
    },
    refund: {
        title: "Returns, Refunds & Cancellation Charter | KANI Group",
        description:
            "Transparent return, refund, and cancellation standards for physical goods, bespoke commissions, and services at KANI Group.",
        path: "/refundpol",
    },
    notFound: {
        title: "404 — Page Not Found | KANI Group",
        description: "The requested page does not exist within Maison KANI Group.",
        path: "/404",
        noindex: true,
    },
};