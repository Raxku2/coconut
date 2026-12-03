import { createStore } from "solid-js"

export const [cards, setCards] = createStore([
    {
        tag_primary: "LOGISTIQUE PRIVÉE",
        title: "KANI Parcel",
        desc_primary: "Ultra Premium Courier & White Glove Express Transit",
        desc_secondary: "Precision parcel custody and priority courier logistics crafted for brands and patrons who demand punctuality, pristine handling, and absolute certainty from dispatch to doorstep.",
        thumbnal: "https://lh3.googleusercontent.com/aida-public/AB6AXuDZSBCj2dti74DhLcV5EyURCzr3qEgLEmyjAdjc-UTpiODj4AsQeSNyT9iDk8XFL-1309dxUfwGp4yAznKVqrHAnRdgqjAwDbJn7y2sAdtrPM4ZR1A4wCio9irSkbg0wIIHFgSSw11QKBO6RidYu2ZzglkMcdpJ0NV9kmuu4W1dS2O77Lr065k0uYRrxnXEp78ygYOTR3dbOsXIbc_pEZQKeWuABREmnH7Yhy2J1qH3",
        comment: "WHITE GLOVE DISPATCH PROTOCOL",
        btn_text: "Book Express Transit",
        btn_url: "https://google.com",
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
        comment: "COLECCIÓN PRIVÉE",
        btn_text: "Explore Collection",
        btn_url: "https://google.com",
        card_size: 5,
        disabled: false
    },
    {
        tag_primary: "INGÉNIERIE & ACADÉMIE",
        title: "KANI Code Studio",
        desc_primary: "Bleeding Edge IT Services & Elite Coding Atelier",
        desc_secondary: "Bespoke full stack software, modern cloud architecture, and high performance IT systems paired with an elite coding training studio forging the next generation of master developers.",
        thumbnal: "https://ik.imagekit.io/kani/KANI/assets/kani-code-studio-thumbnail.png",
        comment: "SYSTEMS & CODE MENTORSHIP",
        btn_text: "Commission",
        btn_url: "https://google.com",
        card_size: 6,
        disabled: false
    },
    {
        tag_primary: "MATÉRIEL & IOT",
        title: "KANI Tech",
        desc_primary: "Custom IoT & Precision Electronics",
        desc_secondary: "Hand assembled IoT hardware, electronics, and custom engineered devices built and curated for smart spaces, automation, and discerning technologists.",
        thumbnal: "",
        comment: "",
        btn_text: "EXPLORE HARDWARE",
        btn_url: "https://google.com",
        card_size: 3,
        disabled: false
    },
    {
        tag_primary: "BEAUX ARTS",
        title: "KANI Art Studio",
        desc_primary: "High Fashion Modern Art & Décor",
        desc_secondary: "An avant garde creative atelier designing, crafting, and curating statement decorative works, sculptural accents, and contemporary art for refined interiors and collectors.",
        thumbnal: "https://ik.imagekit.io/kani/KANI/assets/kani_art_studio_thumbnail.png",
        comment: "",
        btn_text: "Visit Art Atelier",
        btn_url: "https://google.com",
        card_size: 3,
        disabled: false
    },
]);
