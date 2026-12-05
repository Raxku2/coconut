import { createStore } from "solid-js"

export const [divisionCards, setDivisionCards] = createStore([
    {
        tag_primary: "LOGISTIQUE PRIVÉE",
        title: "KANI Parcel",
        desc_primary: "Ultra Premium Courier & White Glove Express Transit",
        desc_secondary: "Precision parcel custody and priority courier logistics crafted for brands and patrons who demand punctuality, pristine handling, and absolute certainty from dispatch to doorstep.",
        thumbnal: "https://ik.imagekit.io/kani/KANI/assets/KANI-PARCEL-Thumbnail.png",
        alt: "KANI Parcel — White-glove express courier and priority logistics by KANI Group",
        comment: "WHITE GLOVE DISPATCH PROTOCOL",
        btn_text: "Book Express Transit",
        btn_url: "https://parcel.kanigroup.top",
        card_size: 7,
        disabled: false
    },
    {
        tag_primary: "MAISON DE MODE",
        tag_color: "#4b379d60",
        title: "MACHA",
        desc_primary: "Super Luxury Apparel & Editorial Merch Maison",
        desc_secondary: "Elevated silhouettes, heavyweight textiles, and collector grade merchandise tailored with haute couture discipline. Designed for discerning individuals who wear quiet confidence.",
        thumbnal: "https://ik.imagekit.io/kani/KANI/assets/kani-macha-thumbnail.png",
        alt: "MACHA — Luxury heavyweight apparel and collector merchandise by KANI Group",
        comment: "COLECCIÓN PRIVÉE",
        btn_text: "Explore Collection",
        btn_url: "https://macha.kanigroup.top",
        card_size: 5,
        disabled: false
    },
    {
        tag_primary: "INGÉNIERIE & ACADÉMIE",
        title: "KANI Code Studio",
        desc_primary: "Bleeding Edge IT Services & Elite Coding Atelier",
        desc_secondary: "Bespoke full stack software, modern cloud architecture, and high performance IT systems paired with an elite coding training studio forging the next generation of master developers.",
        thumbnal: "https://ik.imagekit.io/kani/KANI/assets/kani-code-studio-thumbnail.png",
        alt: "KANI Code Studio — Full-stack software architecture and coding atelier by KANI Group",
        comment: "SYSTEMS & CODE MENTORSHIP",
        btn_text: "Commission",
        btn_url: "https://code.kanigroup.top",
        card_size: 6,
        disabled: false
    },
    {
        tag_primary: "MATÉRIEL & IOT",
        title: "KANI Tech",
        desc_primary: "Custom IoT & Precision Electronics",
        desc_secondary: "Hand assembled IoT hardware, electronics, and custom engineered devices built and curated for smart spaces, automation, and discerning technologists.",
        thumbnal: "https://ik.imagekit.io/kani/KANI/assets/KANI-Tech.svg",
        alt: "KANI Tech — Bespoke IoT hardware and precision embedded electronics by KANI Group",
        comment: "",
        btn_text: "EXPLORE HARDWARE",
        btn_url: "https://tech.kanigroup.top",
        card_size: 3,
        disabled: false
    },
    {
        tag_primary: "BEAUX ARTS",
        title: "KANI Art Studio",
        desc_primary: "High Fashion Modern Art & Décor",
        desc_secondary: "An avant garde creative atelier designing, crafting, and curating statement decorative works, sculptural accents, and contemporary art for refined interiors and collectors.",
        thumbnal: "https://ik.imagekit.io/kani/KANI/assets/kani_art_studio_thumbnail.png",
        alt: "KANI Art Studio — Contemporary decorative art and sculptural works by KANI Group",
        comment: "",
        btn_text: "Visit Art Atelier",
        btn_url: "https://art.kanigroup.top",
        card_size: 3,
        disabled: false
    },
]);
