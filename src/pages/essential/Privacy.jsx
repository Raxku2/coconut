import { createSignal, onSettled, For } from "solid-js";
import { SEO_PAGES } from "../../config/seo";
import { PageSEO } from "../../components/PageSEO";

const TOC_ITEMS = [
    { id: "section-i", numeral: "I.", label: "L’Information Recueillie" },
    { id: "section-ii", numeral: "II.", label: "Acquisition de Données" },
    { id: "section-iii", numeral: "III.", label: "Finalité & Savoir-Faire" },
    { id: "section-iv", numeral: "IV.", label: "Traceurs Numériques" },
    { id: "section-v", numeral: "V.", label: "Cercle de Confiance" },
    { id: "section-vi", numeral: "VI.", label: "Conservation & Droits" },
    { id: "section-vii", numeral: "VII.", label: "Protection des Mineurs" },
    { id: "section-viii", numeral: "VIII.", label: "Direction & Recours" },
];

const MAISONS = [
    {
        domain: "code.kanigroup.top",
        name: "KANI Code Studio",
        subtitle: "Ingénierie & Académie",
        icon: "terminal",
        description:
            "Modern IT services, custom software engineering, and focused coding education.",
    },
    {
        domain: "macha.kanigroup.top",
        name: "MACHA by KANI",
        subtitle: "Maison de Mode",
        icon: "apparel",
        description:
            "Refined apparel, curated merchandise, and everyday lifestyle pieces.",
    },
    {
        domain: "tech.kanigroup.top",
        name: "KANI Tech",
        subtitle: "Matériel & Cloud",
        icon: "memory",
        description:
            "Precision electronics, robotics, custom IoT hardware, domain registrations, and cloud or VPS hosting.",
    },
    {
        domain: "art.kanigroup.top",
        name: "KANI Art Studio",
        subtitle: "Beaux-Arts & Design",
        icon: "palette",
        description:
            "UI/UX design, visual direction, and bespoke creative commissions.",
    },
    {
        domain: "parcel.kanigroup.top",
        name: "KANI Parcel",
        subtitle: "Logistique Privée",
        icon: "local_shipping",
        description:
            "Express courier handling, private logistics, and parcel aggregation.",
        wide: true,
    },
];

const COLLECTED_INFO = [
    {
        title: "Identity & Contact Details",
        body: "Your full legal name, email address, phone number, and billing or shipping addresses.",
    },
    {
        title: "Account Sign-In Details",
        body: "Passwords stored strictly in encrypted form, along with sign-in access when you register through Google or GitHub.",
    },
    {
        title: "KYC & Verification Records",
        body: "Government-issued ID or business verification documents when required by law, including for KANI Parcel bookings, domain registrations, or larger B2B engagements.",
    },
    {
        title: "Patron-Submitted Materials",
        body: "Files, images, creative briefs, project notes, and product reviews you choose to share with us.",
    },
    {
        title: "Basic Technical Details",
        body: "Your IP address, browser type, device details, pages visited, and basic session activity to keep our sites running smoothly.",
    },
    {
        title: "Concierge Correspondence",
        body: "Messages, inquiries, and project discussions sent through email, web forms, WhatsApp, or our official social channels.",
    },
];

const COLLECTION_METHODS = [
    {
        title: "Directly From You",
        body: "Details you share when creating an account, placing an order, sending a project brief, scheduling a dispatch, or writing to our concierge via email, WhatsApp, or social platforms.",
    },
    {
        title: "Automatically While You Browse",
        body: "Basic browsing details gathered through cookies, local storage, and analytics tools such as Google Analytics and Meta Pixel as you move through our digital spaces.",
    },
    {
        title: "Trusted External Partners",
        body: "Information received from payment gateways, courier partners, and lawful business directories for curated outreach, strictly where permitted by law.",
    },
];

const USAGE_PURPOSES = [
    {
        title: "Order & Project Fulfillment",
        body: "To process purchases, confirm payments, dispatch parcels, and deliver cloud, domain, hardware, or software work.",
    },
    {
        title: "Security & Verification",
        body: "To confirm patron identity, complete required KYC checks, and protect our houses against fraud.",
    },
    {
        title: "Order & Concierge Messages",
        body: "To send order confirmations, invoices, and service updates from noreply@kanigroup.top, and to provide personal support through care@kanigroup.top.",
    },
    {
        title: "Curated Releases (Privilèges)",
        body: "To share private collection previews, invitations, and new releases. You can opt out of promotional messages whenever you wish.",
    },
    {
        title: "Refinement & Legal Duties",
        body: "To improve how our platforms feel and perform, elevate your experience, and meet our legal obligations.",
    },
];

const TRUSTED_PARTNERS = [
    {
        title: "Payment Partners",
        body: "Razorpay, Stripe, and banking institutions that process secure INR and USD payments.",
    },
    {
        title: "Logistics & Courier Networks",
        body: "Delivery carriers and logistics partners handling pickup, live tracking, and doorstep delivery.",
    },
    {
        title: "Hosting & Cloud Services",
        body: "Server hosts, database providers, email delivery services, and media networks that keep our sites fast and reliable.",
    },
    {
        title: "Compliance & Public Authorities",
        body: "Accredited KYC verification partners and government bodies when required by applicable law.",
    },
];

function Privacy() {
    const [activeSection, setActiveSection] = createSignal("section-i");

    let contentScrollRef;
    const sectionRefs = {};
    let isProgrammaticScroll = false;
    let scrollLockTimer;

    const registerSection = (id) => (el) => {
        if (el) sectionRefs[id] = el;
    };

    const navigateToSection = (id) => {
        const target = sectionRefs[id];
        if (!target) return;

        setActiveSection(id);
        isProgrammaticScroll = true;
        clearTimeout(scrollLockTimer);

        const isDesktopScroll =
            contentScrollRef &&
            contentScrollRef.scrollHeight > contentScrollRef.clientHeight + 2 &&
            window.getComputedStyle(contentScrollRef).overflowY !== "visible";

        if (isDesktopScroll) {
            const containerRect = contentScrollRef.getBoundingClientRect();
            const targetRect = target.getBoundingClientRect();
            const topOffset =
                targetRect.top - containerRect.top + contentScrollRef.scrollTop - 16;

            contentScrollRef.scrollTo({
                top: Math.max(0, topOffset),
                behavior: "smooth",
            });
        } else {
            target.scrollIntoView({ behavior: "smooth", block: "start" });
        }

        target.focus({ preventScroll: true });

        scrollLockTimer = setTimeout(() => {
            isProgrammaticScroll = false;
        }, 700);
    };

    onSettled(() => {
        const mediaQuery = window.matchMedia("(min-width: 1024px)");
        let observer;

        const attachObserver = () => {
            observer?.disconnect();

            const sections = TOC_ITEMS.map((item) => sectionRefs[item.id]).filter(
                Boolean
            );
            if (!sections.length) return;

            const useContainerRoot = mediaQuery.matches && contentScrollRef;

            observer = new IntersectionObserver(
                (entries) => {
                    if (isProgrammaticScroll) return;
                    for (const entry of entries) {
                        if (entry.isIntersecting) {
                            setActiveSection(entry.target.dataset.sectionId);
                        }
                    }
                },
                {
                    root: useContainerRoot ? contentScrollRef : null,
                    rootMargin: "-15% 0px -65% 0px",
                    threshold: 0.05,
                }
            );

            sections.forEach((section) => observer.observe(section));
        };

        attachObserver();
        mediaQuery.addEventListener("change", attachObserver);

        return () => {
            clearTimeout(scrollLockTimer);
            mediaQuery.removeEventListener("change", attachObserver);
            observer?.disconnect();
        };
    });

    return (
        <main class="relative z-10 min-h-screen w-full bg-transparent *:first:mt-0! *:last:mb-0! select-text pt-20">
            <PageSEO {...SEO_PAGES.privacy} />

            <div class="flex w-full flex-col">
                {/* Editorial Header Section */}
                <section class="relative mx-auto w-full max-w-[1600px] px-4 pt-12 pb-8 sm:px-6 md:px-12 md:pt-16 md:pb-10 lg:px-16">
                    <div class="relative overflow-hidden rounded-lg bg-surface-container-lowest/80 p-6 shadow-[0_24px_64px_-12px_rgba(8,7,13,0.9)] backdrop-blur-2xl sm:p-10 md:p-14 lg:p-16">
                        {/* Ambient Lavender Sheen */}
                        <div class="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-primary/10 blur-3xl md:h-80 md:w-80" />
                        <div class="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-secondary-container/20 blur-3xl md:h-64 md:w-64" />

                        <div class="relative z-10 flex max-w-240 flex-col gap-5 md:gap-6">
                            <div class="inline-flex items-center gap-3 self-start rounded-xl bg-[#2b2930]/0 py-1.5 shadow-sm">
                                <span class="text-[10px] font-semibold tracking-[0.22em] text-primary uppercase sm:text-[11px]">
                                    Maison KANI Group • Privacy Charter
                                </span>
                            </div>

                            <div class="flex flex-col gap-1.5 md:gap-2">
                                <h1 class="font-['Syne',sans-serif] text-2xl leading-tight font-semibold tracking-tight text-on-surface sm:text-3xl md:text-5xl md:leading-14">
                                    Charte de Confidentialité
                                </h1>
                                <p class="font-['Syne',sans-serif] text-base font-medium tracking-wide text-on-surface-variant sm:text-lg md:text-xl">
                                    Privacy Policy
                                </p>
                            </div>

                            <div class="flex flex-wrap items-center gap-2.5 pt-1 sm:gap-4">
                                <div class="inline-flex items-center gap-2 rounded bg-surface-container px-3 py-1.5">
                                    <span class="material-symbols-outlined text-[16px] text-primary">
                                        verified_user
                                    </span>
                                    <span class="text-[11px] font-medium tracking-wider text-on-surface-variant sm:text-xs">
                                        Effective Date: December 2, 2026
                                    </span>
                                </div>
                                <span class="hidden text-[#484553] sm:inline">•</span>
                                <div class="inline-flex items-center gap-2 rounded bg-surface-container px-3 py-1.5">
                                    <span class="material-symbols-outlined text-[16px] text-primary">
                                        schedule
                                    </span>
                                    <span class="text-[11px] font-medium tracking-wider text-on-surface-variant sm:text-xs">
                                        Last Updated: December 11, 2026
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Mobile & Tablet Sticky Horizontal TOC */}
                <div class="sticky top-16 z-30 mx-auto w-full max-w-[1600px] px-4 pb-6 sm:px-6 md:px-12 lg:hidden">
                    <nav
                        aria-label="Privacy Charter Sections"
                        class="flex items-center gap-2 overflow-x-auto rounded-lg bg-[#1c1b21]/95 p-2 shadow-xl backdrop-blur-xl [&::-webkit-scrollbar]:hidden"
                    >
                        <For each={TOC_ITEMS}>
                            {(item) => {
                                const isActive = () => activeSection() === item.id;
                                return (
                                    <button
                                        type="button"
                                        onClick={() => navigateToSection(item.id)}
                                        aria-current={isActive() ? "location" : undefined}
                                        class={`flex shrink-0 cursor-pointer items-center gap-1.5 rounded px-3 py-1.5 text-xs font-medium transition-colors ${isActive()
                                            ? "bg-[#201f26] text-[#cabeff]"
                                            : "text-[#c9c4d5] hover:bg-[#4b379d]/30 hover:text-[#e6e0ea]"
                                            }`}
                                    >
                                        <span class="text-[10px] font-semibold tracking-[0.18em] text-[#cabeff]">
                                            {item.numeral}
                                        </span>
                                        <span class="whitespace-nowrap">{item.label}</span>
                                    </button>
                                );
                            }}
                        </For>
                    </nav>
                </div>

                {/* Main Editorial Grid: Sticky Sidebar + Scrollable Content */}
                <section class="mx-auto w-full max-w-[1600px] px-4 pb-16 sm:px-6 md:px-12 lg:px-16">
                    <div class="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
                        {/* Desktop Sticky Left-Hand Table of Contents */}
                        <aside class="hidden flex-col gap-6 lg:sticky lg:top-28 lg:col-span-4 lg:flex xl:col-span-3">
                            <div class="rounded-lg bg-[#1c1b21]/90 p-6 shadow-xl backdrop-blur-xl">
                                <div class="flex items-center justify-between pb-3">
                                    <span class="text-[11px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase">
                                        Index • Sections I to VIII
                                    </span>
                                    <span class="material-symbols-outlined text-[18px] text-[#c9c4d5]">
                                        menu_book
                                    </span>
                                </div>

                                <nav
                                    aria-label="Privacy Charter Sections"
                                    class="flex flex-col gap-1.5"
                                >
                                    <For each={TOC_ITEMS}>
                                        {(item) => {
                                            const isActive = () =>
                                                activeSection() === item.id;
                                            return (
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        navigateToSection(item.id)
                                                    }
                                                    aria-current={
                                                        isActive() ? "location" : undefined
                                                    }
                                                    class={`group flex w-full cursor-pointer items-center gap-3 rounded px-3 py-2 text-left transition-all duration-300 hover:bg-[#4b379d]/40 focus-visible:ring-1 focus-visible:ring-[#cabeff]/60 focus-visible:outline-none ${isActive()
                                                        ? "bg-[#201f26]/80 text-[#cabeff]"
                                                        : "text-[#c9c4d5] hover:text-[#e6e0ea]"
                                                        }`}
                                                >
                                                    <span
                                                        class={`w-6 shrink-0 text-[11px] font-semibold tracking-[0.22em] transition-colors ${isActive()
                                                            ? "text-[#cabeff]"
                                                            : "text-[#cabeff]/70 group-hover:text-[#cabeff]"
                                                            }`}
                                                    >
                                                        {item.numeral}
                                                    </span>
                                                    <span class="truncate text-[13px] leading-5 tracking-[0.02em]">
                                                        {item.label}
                                                    </span>
                                                </button>
                                            );
                                        }}
                                    </For>
                                </nav>

                                {/* <div class="mt-6 flex flex-col gap-1.5 rounded bg-[#201f26]/50 p-3.5">
                                    <span class="text-[11px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase">
                                        Designated Custodian
                                    </span>
                                    <span class="text-[13px] leading-5 text-[#c9c4d5]">
                                        Rakesh Kundu • Founding Developer
                                    </span>
                                    <a
                                        href="mailto:care@kanigroup.top"
                                        class="text-xs font-medium tracking-wider text-[#cabeff] hover:underline"
                                    >
                                        care@kanigroup.top
                                    </a>
                                </div> */}
                            </div>


                            {/* Concierge Desk Card (Desktop) */}
                            <div class="relative flex flex-col gap-5 overflow-hidden rounded-lg bg-[#1c1b21]/90 p-6 shadow-xl backdrop-blur-xl">
                                <div class="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#cabeff]/10 via-transparent to-transparent" />
                                <div class="relative z-10 flex flex-col gap-3">
                                    <div class="flex items-center gap-2">
                                        <span class="material-symbols-outlined text-[18px] text-[#cabeff]">
                                            concierge
                                        </span>
                                        <span class="text-[11px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase">
                                            Concierge Desk
                                        </span>
                                    </div>
                                    <p class="text-[13px] leading-relaxed tracking-[0.02em] text-[#c9c4d5]">
                                        For return requests, unboxing reviews, or refund questions,
                                        reach out to our concierge desk directly.
                                    </p>
                                    <a
                                        href="mailto:care@kanigroup.top"
                                        class="mt-1 inline-flex items-center justify-center gap-2 rounded bg-[#4b379d] px-6 py-3 text-xs font-medium tracking-wider text-[#bcaeff] shadow-md transition-all duration-300 hover:bg-[#cabeff] hover:text-[#320e90]"
                                    >
                                        <span class="material-symbols-outlined text-[16px]">
                                            mail
                                        </span>
                                        <span>care@kanigroup.top</span>
                                    </a>
                                </div>
                            </div>


                        </aside>

                        {/* Scrollable Editorial Reading Column */}
                        <div
                            ref={contentScrollRef}
                            class="w-full max-w-[860px] lg:col-span-8 lg:h-[calc(100vh-11rem)] lg:overflow-y-auto lg:pr-4 xl:col-span-9 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#cabeff]/20 hover:[&::-webkit-scrollbar-thumb]:bg-[#cabeff]/40 [&::-webkit-scrollbar-track]:bg-transparent"
                        >
                            <div class="flex flex-col gap-10 sm:gap-12 lg:gap-14 lg:pb-16">


                                {/* Introductory Statement */}
                                <div class="flex flex-col gap-6">
                                    <p class="text-base leading-7 text-[#e6e0ea] sm:text-lg">
                                        Discretion is the quiet foundation of true luxury. This Privacy
                                        Charter (Charte de Confidentialité) explains how KANI, operating as
                                        KANI Group and registered as an MSME proprietorship under the legal
                                        name Rakesh Kundu, gathers, cares for, stores, and protects your
                                        personal information across kanigroup.top and our five houses (Les
                                        Maisons):
                                    </p>

                                    {/* 5 Houses Cards */}
                                    <div class="grid grid-cols-1 gap-4 pt-1 sm:gap-6 md:grid-cols-2">
                                        <For each={MAISONS}>
                                            {(house) => (
                                                <div
                                                    class={`group relative overflow-hidden rounded-lg bg-[#1c1b21]/85 p-5 shadow-md backdrop-blur-xl transition-all duration-300 hover:bg-[#201f26] hover:shadow-xl sm:p-6 ${house.wide ? "md:col-span-2" : ""
                                                        }`}
                                                >
                                                    <div class="flex items-start justify-between gap-3">
                                                        <div class="flex min-w-0 flex-col gap-1">
                                                            <span class="truncate text-[11px] font-semibold tracking-[0.22em] text-[#cabeff]">
                                                                {house.domain}
                                                            </span>
                                                            <h2 class="text-base font-medium tracking-[0.02em] text-[#e6e0ea]">
                                                                {house.name}
                                                            </h2>
                                                            <span class="text-xs font-medium tracking-wide text-[#c9c4d5]/80">
                                                                {house.subtitle}
                                                            </span>
                                                        </div>
                                                        <span class="material-symbols-outlined shrink-0 text-[20px] text-[#cabeff]/80">
                                                            {house.icon}
                                                        </span>
                                                    </div>
                                                    <p class="mt-3 text-[13px] leading-5 tracking-[0.02em] text-[#c9c4d5]">
                                                        {house.description}
                                                    </p>
                                                </div>
                                            )}
                                        </For>
                                    </div>

                                    {/* Consent Statement */}
                                    <div class="rounded-lg bg-[#4b379d]/25 p-5 shadow-sm sm:p-6">
                                        <p class="text-[14px] leading-6 text-[#e6e0ea] italic sm:text-[15px]">
                                            By visiting any digital house of Maison KANI, working with our
                                            team, or purchasing our creations, you agree to the practices
                                            described here.
                                        </p>
                                    </div>
                                </div>

                                {/* Section I */}
                                <article
                                    ref={registerSection("section-i")}
                                    data-section-id="section-i"
                                    tabindex="-1"
                                    class="flex scroll-mt-32 flex-col gap-5 rounded-lg bg-[#0f0d14]/60 p-6 shadow-lg outline-none focus-visible:ring-1 focus-visible:ring-[#cabeff]/60 sm:gap-6 sm:p-8 md:p-10 lg:scroll-mt-4"
                                >
                                    <div class="flex items-center gap-3">
                                        <span class="rounded bg-[#cabeff]/10 px-3 py-1.5 text-[11px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase">
                                            Section I
                                        </span>
                                    </div>
                                    <div class="flex flex-col gap-1">
                                        <span class="text-xs font-medium tracking-widest text-[#cabeff]/90 uppercase">
                                            L’Information Recueillie
                                        </span>
                                        <h2 class="font-['Syne',sans-serif] text-xl leading-tight font-medium tracking-tight text-[#e6e0ea] sm:text-2xl md:text-[32px] md:leading-10">
                                            Information We Collect
                                        </h2>
                                    </div>
                                    <p class="text-[14px] leading-6 text-[#c9c4d5] sm:text-[15px]">
                                        To handle deliveries, digital commissions, private logistics, and
                                        attentive concierge care with maestría, we collect only what is
                                        genuinely needed for our work:
                                    </p>
                                    <ul class="flex flex-col gap-3 pt-1">
                                        <For each={COLLECTED_INFO}>
                                            {(item) => (
                                                <li class="flex items-start gap-3 rounded bg-[#1c1b21]/70 p-3.5">
                                                    <span class="mt-1 shrink-0 text-[11px] font-semibold text-[#cabeff]">
                                                        ◆
                                                    </span>
                                                    <p class="text-[14px] leading-6 text-[#c9c4d5] sm:text-[15px]">
                                                        <strong class="font-medium text-[#e6e0ea]">
                                                            {item.title}:
                                                        </strong>{" "}
                                                        {item.body}
                                                    </p>
                                                </li>
                                            )}
                                        </For>
                                    </ul>
                                </article>

                                {/* Section II */}
                                <article
                                    ref={registerSection("section-ii")}
                                    data-section-id="section-ii"
                                    tabindex="-1"
                                    class="flex scroll-mt-32 flex-col gap-5 rounded-lg bg-[#0f0d14]/60 p-6 shadow-lg outline-none focus-visible:ring-1 focus-visible:ring-[#cabeff]/60 sm:gap-6 sm:p-8 md:p-10 lg:scroll-mt-4"
                                >
                                    <div class="flex items-center gap-3">
                                        <span class="rounded bg-[#cabeff]/10 px-3 py-1.5 text-[11px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase">
                                            Section II
                                        </span>
                                    </div>
                                    <div class="flex flex-col gap-1">
                                        <span class="text-xs font-medium tracking-widest text-[#cabeff]/90 uppercase">
                                            Acquisition de Données
                                        </span>
                                        <h2 class="font-['Syne',sans-serif] text-xl leading-tight font-medium tracking-tight text-[#e6e0ea] sm:text-2xl md:text-[32px] md:leading-10">
                                            How We Collect Information
                                        </h2>
                                    </div>
                                    <ul class="flex flex-col gap-3 pt-1">
                                        <For each={COLLECTION_METHODS}>
                                            {(item) => (
                                                <li class="flex items-start gap-3 rounded bg-[#1c1b21]/70 p-3.5">
                                                    <span class="mt-1 shrink-0 text-[11px] font-semibold text-[#cabeff]">
                                                        ◆
                                                    </span>
                                                    <p class="text-[14px] leading-6 text-[#c9c4d5] sm:text-[15px]">
                                                        <strong class="font-medium text-[#e6e0ea]">
                                                            {item.title}:
                                                        </strong>{" "}
                                                        {item.body}
                                                    </p>
                                                </li>
                                            )}
                                        </For>
                                    </ul>
                                </article>

                                {/* Section III */}
                                <article
                                    ref={registerSection("section-iii")}
                                    data-section-id="section-iii"
                                    tabindex="-1"
                                    class="flex scroll-mt-32 flex-col gap-5 rounded-lg bg-[#0f0d14]/60 p-6 shadow-lg outline-none focus-visible:ring-1 focus-visible:ring-[#cabeff]/60 sm:gap-6 sm:p-8 md:p-10 lg:scroll-mt-4"
                                >
                                    <div class="flex items-center gap-3">
                                        <span class="rounded bg-[#cabeff]/10 px-3 py-1.5 text-[11px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase">
                                            Section III
                                        </span>
                                    </div>
                                    <div class="flex flex-col gap-1">
                                        <span class="text-xs font-medium tracking-widest text-[#cabeff]/90 uppercase">
                                            Finalité &amp; Savoir-Faire
                                        </span>
                                        <h2 class="font-['Syne',sans-serif] text-xl leading-tight font-medium tracking-tight text-[#e6e0ea] sm:text-2xl md:text-[32px] md:leading-10">
                                            How We Use Your Information
                                        </h2>
                                    </div>
                                    <p class="text-[14px] leading-6 text-[#c9c4d5] sm:text-[15px]">
                                        Every detail entrusted to KANI Group serves a clear and deliberate
                                        purpose:
                                    </p>
                                    <ul class="flex flex-col gap-3 pt-1">
                                        <For each={USAGE_PURPOSES}>
                                            {(item) => (
                                                <li class="flex items-start gap-3 rounded bg-[#1c1b21]/70 p-3.5">
                                                    <span class="mt-1 shrink-0 text-[11px] font-semibold text-[#cabeff]">
                                                        ◆
                                                    </span>
                                                    <p class="text-[14px] leading-6 text-[#c9c4d5] sm:text-[15px]">
                                                        <strong class="font-medium text-[#e6e0ea]">
                                                            {item.title}:
                                                        </strong>{" "}
                                                        {item.body}
                                                    </p>
                                                </li>
                                            )}
                                        </For>
                                    </ul>
                                </article>

                                {/* Section IV */}
                                <article
                                    ref={registerSection("section-iv")}
                                    data-section-id="section-iv"
                                    tabindex="-1"
                                    class="flex scroll-mt-32 flex-col gap-5 rounded-lg bg-[#0f0d14]/60 p-6 shadow-lg outline-none focus-visible:ring-1 focus-visible:ring-[#cabeff]/60 sm:gap-6 sm:p-8 md:p-10 lg:scroll-mt-4"
                                >
                                    <div class="flex items-center gap-3">
                                        <span class="rounded bg-[#cabeff]/10 px-3 py-1.5 text-[11px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase">
                                            Section IV
                                        </span>
                                    </div>
                                    <div class="flex flex-col gap-1">
                                        <span class="text-xs font-medium tracking-widest text-[#cabeff]/90 uppercase">
                                            Traceurs Numériques
                                        </span>
                                        <h2 class="font-['Syne',sans-serif] text-xl leading-tight font-medium tracking-tight text-[#e6e0ea] sm:text-2xl md:text-[32px] md:leading-10">
                                            Cookies &amp; Tracking
                                        </h2>
                                    </div>
                                    <p class="text-[14px] leading-relaxed text-[#c9c4d5] sm:text-[15px]">
                                        Our sites use cookies, local storage, and tracking pixels to keep
                                        you signed in, remember items in your cart, understand site
                                        traffic, and measure how our campaigns perform. You can limit or
                                        turn off cookies in your browser settings at any time, though some
                                        essentials like secure checkout or account login may not work as
                                        intended without them.
                                    </p>
                                </article>

                                {/* Section V */}
                                <article
                                    ref={registerSection("section-v")}
                                    data-section-id="section-v"
                                    tabindex="-1"
                                    class="flex scroll-mt-32 flex-col gap-5 rounded-lg bg-[#0f0d14]/60 p-6 shadow-lg outline-none focus-visible:ring-1 focus-visible:ring-[#cabeff]/60 sm:gap-6 sm:p-8 md:p-10 lg:scroll-mt-4"
                                >
                                    <div class="flex items-center gap-3">
                                        <span class="rounded bg-[#cabeff]/10 px-3 py-1.5 text-[11px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase">
                                            Section V
                                        </span>
                                    </div>
                                    <div class="flex flex-col gap-1">
                                        <span class="text-xs font-medium tracking-widest text-[#cabeff]/90 uppercase">
                                            Cercle de Confiance
                                        </span>
                                        <h2 class="font-['Syne',sans-serif] text-xl leading-tight font-medium tracking-tight text-[#e6e0ea] sm:text-2xl md:text-[32px] md:leading-10">
                                            Sharing Your Information
                                        </h2>
                                    </div>
                                    <p class="text-[14px] leading-6 text-[#c9c4d5] sm:text-[15px]">
                                        KANI Group never sells your personal data. We share information
                                        only with vetted partners who help us run our day-to-day
                                        operations:
                                    </p>
                                    <ul class="flex flex-col gap-3 pt-1">
                                        <For each={TRUSTED_PARTNERS}>
                                            {(item) => (
                                                <li class="flex items-start gap-3 rounded bg-[#1c1b21]/70 p-3.5">
                                                    <span class="mt-1 shrink-0 text-[11px] font-semibold text-[#cabeff]">
                                                        ◆
                                                    </span>
                                                    <p class="text-[14px] leading-6 text-[#c9c4d5] sm:text-[15px]">
                                                        <strong class="font-medium text-[#e6e0ea]">
                                                            {item.title}:
                                                        </strong>{" "}
                                                        {item.body}
                                                    </p>
                                                </li>
                                            )}
                                        </For>
                                    </ul>
                                </article>

                                {/* Section VI */}
                                <article
                                    ref={registerSection("section-vi")}
                                    data-section-id="section-vi"
                                    tabindex="-1"
                                    class="flex scroll-mt-32 flex-col gap-5 rounded-lg bg-[#0f0d14]/60 p-6 shadow-lg outline-none focus-visible:ring-1 focus-visible:ring-[#cabeff]/60 sm:gap-6 sm:p-8 md:p-10 lg:scroll-mt-4"
                                >
                                    <div class="flex items-center gap-3">
                                        <span class="rounded bg-[#cabeff]/10 px-3 py-1.5 text-[11px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase">
                                            Section VI
                                        </span>
                                    </div>
                                    <div class="flex flex-col gap-1">
                                        <span class="text-xs font-medium tracking-widest text-[#cabeff]/90 uppercase">
                                            Conservation &amp; Droits
                                        </span>
                                        <h2 class="font-['Syne',sans-serif] text-xl leading-tight font-medium tracking-tight text-[#e6e0ea] sm:text-2xl md:text-[32px] md:leading-10">
                                            Data Retention &amp; Your Rights
                                        </h2>
                                    </div>
                                    <p class="text-[14px] leading-relaxed text-[#c9c4d5] sm:text-[15px]">
                                        We keep your personal information only for as long as your account
                                        stays active, or as needed to complete commissions, settle
                                        disputes, and satisfy tax and legal requirements. Accounts that
                                        stay inactive for extended periods may be cleared periodically to
                                        keep our records clean and lightweight.
                                    </p>
                                    <p class="text-[14px] leading-relaxed text-[#c9c4d5] sm:text-[15px]">
                                        You have the right to review, update, or request the deletion of
                                        your personal data at any time. To submit a data request, visit{" "}
                                        <a
                                            href="https://mydata.kanigroup.top"
                                            class="font-medium break-all text-[#cabeff] hover:underline"
                                        >
                                            mydata.kanigroup.top
                                        </a>{" "}
                                        or write directly to{" "}
                                        <a
                                            href="mailto:care@kanigroup.top"
                                            class="break-all text-[#cabeff] hover:underline"
                                        >
                                            care@kanigroup.top
                                        </a>
                                        .
                                    </p>
                                </article>

                                {/* Section VII */}
                                <article
                                    ref={registerSection("section-vii")}
                                    data-section-id="section-vii"
                                    tabindex="-1"
                                    class="flex scroll-mt-32 flex-col gap-5 rounded-lg bg-[#0f0d14]/60 p-6 shadow-lg outline-none focus-visible:ring-1 focus-visible:ring-[#cabeff]/60 sm:gap-6 sm:p-8 md:p-10 lg:scroll-mt-4"
                                >
                                    <div class="flex items-center gap-3">
                                        <span class="rounded bg-[#cabeff]/10 px-3 py-1.5 text-[11px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase">
                                            Section VII
                                        </span>
                                    </div>
                                    <div class="flex flex-col gap-1">
                                        <span class="text-xs font-medium tracking-widest text-[#cabeff]/90 uppercase">
                                            Protection des Mineurs
                                        </span>
                                        <h2 class="font-['Syne',sans-serif] text-xl leading-tight font-medium tracking-tight text-[#e6e0ea] sm:text-2xl md:text-[32px] md:leading-10">
                                            Children’s Privacy (Under 18)
                                        </h2>
                                    </div>
                                    <p class="text-[14px] leading-relaxed text-[#c9c4d5] sm:text-[15px]">
                                        Our platforms are not intended for independent purchases by anyone
                                        under 18. Minors may browse or place orders only with the direct
                                        supervision and consent of a parent or legal guardian. Because we
                                        do not use automated age checks, we rely on each patron’s
                                        assurance that they are legally eligible to transact. If you
                                        believe a minor has shared personal details without parental
                                        permission, please contact our Grievance Officer right away so we
                                        can remove the record promptly.
                                    </p>
                                </article>

                                {/* Section VIII: Grievance Officer Callout */}
                                <article
                                    ref={registerSection("section-viii")}
                                    data-section-id="section-viii"
                                    tabindex="-1"
                                    class="relative flex shrink-0 scroll-mt-32 flex-col gap-5 overflow-hidden rounded-lg bg-[#1c1b21]/95 p-6 shadow-[0_24px_64px_-12px_rgba(8,7,13,0.9)] backdrop-blur-2xl outline-none focus-visible:ring-1 focus-visible:ring-[#cabeff]/60 sm:gap-6 sm:p-8 md:p-10 lg:scroll-mt-4"
                                >
                                    <div class="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#cabeff]/15 blur-3xl" />

                                    <div class="relative z-10 flex flex-col gap-5 sm:gap-6">
                                        <div class="flex items-center justify-between gap-3">
                                            <span class="rounded bg-[#cabeff]/15 px-3 py-1.5 text-[10px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase sm:text-[11px]">
                                                Section VIII • Designated Custodian
                                            </span>
                                            <span class="material-symbols-outlined shrink-0 text-[22px] text-[#cabeff]">
                                                gavel
                                            </span>
                                        </div>

                                        <div class="flex flex-col gap-1">
                                            <span class="text-xs font-medium tracking-widest text-[#cabeff]/90 uppercase">
                                                Direction &amp; Recours
                                            </span>
                                            <h2 class="font-['Syne',sans-serif] text-xl leading-tight font-medium tracking-tight text-[#e6e0ea] sm:text-2xl md:text-[32px] md:leading-10">
                                                Grievance Officer &amp; Official Contact
                                            </h2>
                                        </div>

                                        <p class="text-[14px] leading-relaxed text-[#c9c4d5] sm:text-[15px]">
                                            In accordance with the Information Technology Act, 2000 and the
                                            Digital Personal Data Protection (DPDP) Act, 2023, all privacy
                                            questions, compliance notices, and formal data concerns may be
                                            sent to our designated custodian:
                                        </p>

                                        <div class="grid grid-cols-1 gap-3 pt-1 md:grid-cols-2">
                                            <div class="flex flex-col gap-1.5 rounded bg-[#201f26]/80 p-4 sm:p-5">
                                                <span class="text-[11px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase">
                                                    Grievance Officer
                                                </span>
                                                <span class="text-sm font-medium text-[#e6e0ea] sm:text-base">
                                                    Rakesh Kundu (Founding Developer)
                                                </span>
                                            </div>

                                            <div class="flex flex-col gap-1.5 rounded bg-[#201f26]/80 p-4 sm:p-5">
                                                <span class="text-[11px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase">
                                                    Direct Email
                                                </span>
                                                <a
                                                    href="mailto:rakesh@kanigroup.top"
                                                    class="text-sm font-medium break-all text-[#e6e0ea] transition-colors hover:text-[#cabeff] sm:text-base"
                                                >
                                                    rakesh@kanigroup.top
                                                </a>
                                            </div>

                                            <div class="flex flex-col gap-1.5 rounded bg-[#201f26]/80 p-4 sm:p-5">
                                                <span class="text-[11px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase">
                                                    Private Portal
                                                </span>
                                                <span class="text-[14px] leading-6 text-[#e6e0ea] sm:text-[15px]">
                                                    rakesh.kanigroup.top{" "}
                                                    <span class="text-[#c9c4d5]">
                                                        (Prior appointment is required for direct consultations)
                                                    </span>
                                                </span>
                                            </div>

                                            <div class="flex flex-col gap-1.5 rounded bg-[#201f26]/80 p-4 sm:p-5">
                                                <span class="text-[11px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase">
                                                    Concierge &amp; General Support
                                                </span>
                                                <span class="text-[14px] leading-6 text-[#e6e0ea] sm:text-[15px]">
                                                    <a
                                                        href="mailto:care@kanigroup.top"
                                                        class="break-all text-[#cabeff] hover:underline"
                                                    >
                                                        care@kanigroup.top
                                                    </a>{" "}
                                                    <span class="text-[#c9c4d5]">
                                                        (Please mention the relevant KANI Maison in your subject
                                                        line for faster routing)
                                                    </span>
                                                </span>
                                            </div>

                                            <div class="flex flex-col gap-1.5 rounded bg-[#201f26]/80 p-4 sm:p-5 md:col-span-2">
                                                <span class="text-[11px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase">
                                                    Registered Address
                                                </span>
                                                <span class="text-[14px] leading-6 text-[#e6e0ea] sm:text-[15px]">
                                                    Purba Satgachia, Saha Para, Guptipara, PIN 712512, Purba
                                                    Bardhaman, West Bengal, India
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </article>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}

export default Privacy;