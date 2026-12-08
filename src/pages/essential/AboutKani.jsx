import { PageSEO } from "../../components/PageSEO";
import { SEO_PAGES } from "../../config/seo";


import { createSignal, onSettled, For } from "solid-js";

const ABOUT_NAV = [
    { id: "philosophy", number: "01", label: "La Philosophie" },
    { id: "pillars", number: "02", label: "Les Cinq Maisons" },
    { id: "concierge", number: "03", label: "Concierge Privé" },
    { id: "registry", number: "04", label: "Registre Officiel" },
];

const PILLARS = [
    {
        number: "01",
        name: "KANI Parcel",
        subtitle: "Logistique Privée",
        href: "https://parcel.kanigroup.top",
        description: "Priority courier handling and white glove express delivery.",
    },
    {
        number: "02",
        name: "MACHA",
        subtitle: "Maison de Mode",
        href: "https://macha.kanigroup.top",
        description:
            "Luxury apparel and collector grade silhouettes crafted for quiet authority.",
    },
    {
        number: "03",
        name: "KANI Code Studio",
        subtitle: "Ingénierie & Académie",
        href: "https://code.kanigroup.top",
        description:
            "Bespoke software engineering, modern web solutions, and focused coding mentorship.",
    },
    {
        number: "04",
        name: "KANI Tech",
        subtitle: "Matériel & Cloud",
        href: "https://tech.kanigroup.top",
        description:
            "Custom built IoT hardware, precision electronics, and reliable cloud hosting.",
    },
    {
        number: "05",
        name: "KANI Art Studio",
        subtitle: "Beaux-Arts",
        href: "https://art.kanigroup.top",
        description:
            "Contemporary decorative art, visual design, and statement pieces for refined spaces.",
    },
];

const REGISTRY_RECORDS = [
    { label: "Brand & Group", value: "KANI (KANI Group)" },
    { label: "Legal Entity", value: "Rakesh Kundu (Registered Proprietorship)" },
    {
        label: "MSME / Udyam Registration",
        value: "UDYAM-WB-03-0106039",
        accent: true,
    },
    {
        label: "Registry Authority",
        value: "Ministry of Micro, Small & Medium Enterprises, Government of India",
    },
    {
        label: "Registered Seat",
        value:
            "Purba Satgachia, Saha Para, Purba Bardhaman, West Bengal 712512, India",
    },
    { label: "Jurisdiction", value: "Kalna, West Bengal, India" },
    {
        label: "Official Domain",
        value: "kanigroup.top",
        href: "https://kanigroup.top",
    },
    {
        label: "Concierge & Governance",
        value: "care@kanigroup.top",
        href: "mailto:care@kanigroup.top",
        accent: true,
    },
];

function AboutKani() {
    const [activeSection, setActiveSection] = createSignal("philosophy");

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

            const targets = ABOUT_NAV.map((item) => sectionRefs[item.id]).filter(
                Boolean
            );
            if (!targets.length) return;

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

            targets.forEach((node) => observer.observe(node));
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
        <main class="relative z-10 min-h-screen w-full flex-1 bg-transparent font-['Geist',sans-serif] text-on-surface antialiased *:first:mt-0! *:last:mb-0!  pt-20 select-none">

            <PageSEO {...SEO_PAGES.about} />

            <div class="flex w-full flex-col">
                {/* Editorial Hero: The Declaration */}
                <header class="relative mx-auto w-full max-w-[1600px] px-4 pt-12 pb-8 sm:px-6 md:px-12 md:pt-16 md:pb-12 lg:px-16">
                    <div class="pointer-events-none absolute inset-0 -z-10 ">
                        <div class="absolute top-24 -left-24 h-72 w-72 rounded-full bg-primary-container/10 blur-3xl md:h-96 md:w-96" />
                    </div>

                    <div class="max-w-5xl">
                        <div class="mb-6 inline-flex items-center gap-2 rounded-xl border border-none  px-3.5 py-1.5  md:mb-8">
                            <span class="text-[10px] font-semibold tracking-[0.22em] text-[#c9c4d5] uppercase sm:text-[11px]">
                                La Maison • Est. MMXXIV
                            </span>
                        </div>

                        <h1 class="mb-4 font-['Syne',sans-serif] text-3xl leading-tight font-bold tracking-[-0.02em] text-[#e6e0ea] uppercase sm:text-5xl md:mb-6 md:text-6xl md:leading-[1.08] lg:text-[72px] lg:leading-[80px] lg:tracking-[-0.03em]">
                            KANI. Beyond Introduction.
                        </h1>

                        <p class="max-w-2xl text-base leading-7 text-[#c9c4d5] sm:text-lg">
                            Excellence does not announce itself. It simply sets the standard.
                        </p>
                    </div>
                </header>

                {/* Mobile & Tablet Sticky Horizontal TOC */}
                <div class="sticky top-16 z-30 mx-auto w-full max-w-[1600px] px-4 pb-6 sm:px-6 md:px-12 lg:hidden">
                    <nav
                        aria-label="About Maison KANI Sections"
                        class="flex items-center gap-2 overflow-x-auto rounded-lg border border-[#7c66dc]/15 bg-[#0d0b14]/90 p-2 shadow-xl backdrop-blur-xl [&::-webkit-scrollbar]:hidden"
                    >
                        <For each={ABOUT_NAV}>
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
                                            {item.number}
                                        </span>
                                        <span class="whitespace-nowrap">{item.label}</span>
                                    </button>
                                );
                            }}
                        </For>
                    </nav>
                </div>

                {/* Two-Column Editorial Layout */}
                <section class="mx-auto w-full max-w-[1600px] px-4 pb-16 sm:px-6 md:px-12 lg:px-16">
                    <div class="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
                        {/* Desktop Sticky Left Sidebar */}
                        <aside class="hidden flex-col gap-6 lg:sticky lg:top-28 lg:col-span-4 lg:flex xl:col-span-3">
                            <div class="rounded-lg border border-[#7c66dc]/15 bg-[#0d0b14]/80 p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] backdrop-blur-2xl">
                                <div class="mb-5 flex items-center justify-between">
                                    <span class="text-[11px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase">
                                        Dossier • La Maison
                                    </span>
                                    <span class="material-symbols-outlined text-[18px] text-[#c9c4d5]">
                                        account_balance
                                    </span>
                                </div>

                                <nav
                                    aria-label="About Maison KANI Sections"
                                    class="flex flex-col gap-1.5"
                                >
                                    <For each={ABOUT_NAV}>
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
                                                    class={`group flex w-full cursor-pointer items-center justify-between gap-3 rounded px-3.5 py-2.5 text-left transition-all duration-200 hover:bg-[#4b379d]/40 hover:text-[#cabeff] focus-visible:ring-1 focus-visible:ring-[#cabeff]/60 focus-visible:outline-none ${isActive()
                                                        ? "bg-[#201f26]/85 text-[#e6e0ea]"
                                                        : "text-[#c9c4d5]"
                                                        }`}
                                                >
                                                    <span class="truncate text-[13px] leading-5 tracking-[0.02em]">
                                                        {item.label}
                                                    </span>
                                                    <span
                                                        class={`shrink-0 text-[11px] font-semibold tracking-[0.22em] transition-colors ${isActive()
                                                            ? "text-[#cabeff]"
                                                            : "text-[#c9c4d5]/70 group-hover:text-[#cabeff]"
                                                            }`}
                                                    >
                                                        {item.number}
                                                    </span>
                                                </button>
                                            );
                                        }}
                                    </For>
                                </nav>

                                {/* <div class="mt-6 flex flex-col gap-1.5 rounded bg-[#201f26]/60 p-3.5">
                                    <span class="text-[11px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase">
                                        Maison Seat
                                    </span>
                                    <span class="text-[13px] leading-5 text-[#c9c4d5]">
                                        Kalna, West Bengal, India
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



                        {/* Scrollable Editorial Content Column */}
                        <div
                            ref={contentScrollRef}
                            class="w-full lg:col-span-8 lg:h-[calc(100vh-11rem)] lg:overflow-y-auto lg:pr-4 xl:col-span-9 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#cabeff]/20 hover:[&::-webkit-scrollbar-thumb]:bg-[#cabeff]/40 [&::-webkit-scrollbar-track]:bg-transparent"
                        >
                            <div class="flex flex-col gap-10 sm:gap-12 lg:gap-14 lg:pb-16">
                                {/* Section 1: La Philosophie */}
                                <section
                                    ref={registerSection("philosophy")}
                                    data-section-id="philosophy"
                                    tabindex="-1"
                                    class="flex shrink-0 scroll-mt-32 flex-col gap-6 rounded-lg border border-[#7c66dc]/15 bg-[#0d0b14]/75 bg-[linear-gradient(135deg,rgba(154,136,242,0.08)_0%,rgba(124,102,220,0)_60%)] p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] backdrop-blur-2xl transition-colors duration-300 outline-none hover:border-[#9a88f2]/45 focus-visible:ring-1 focus-visible:ring-[#cabeff]/60 sm:p-8 md:p-10 lg:scroll-mt-4"
                                >
                                    <div class="flex flex-col gap-2">
                                        <p class="text-[11px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase">
                                            01 • The House
                                        </p>
                                        <h2 class="font-['Syne',sans-serif] text-2xl leading-tight font-semibold tracking-[-0.01em] text-[#e6e0ea] uppercase sm:text-3xl md:text-[40px] md:leading-[48px] md:tracking-[-0.02em]">
                                            Built to Lead. Never to Explain.
                                        </h2>
                                    </div>

                                    <div class="space-y-5">
                                        <p class="text-base leading-7 text-[#e6e0ea] sm:text-lg">
                                            KANI Group was never created to blend into an industry. It was
                                            built to define one. We do not chase trends, ask for validation,
                                            or compete on volume. Those who value precision, craft, and
                                            permanence already know where to find us.
                                        </p>
                                        <p class="text-[14px] leading-6 tracking-[0.01em] text-[#c9c4d5] sm:text-[15px]">
                                            Across five independent houses, KANI brings together high
                                            fashion, modern decorative art, tailored software engineering,
                                            custom IoT hardware, and priority logistics. Different
                                            disciplines, one uncompromising signature: savoir-faire
                                            delivered without compromise.
                                        </p>
                                    </div>
                                </section>

                                {/* Section 2: Les Cinq Maisons */}
                                <section
                                    ref={registerSection("pillars")}
                                    data-section-id="pillars"
                                    tabindex="-1"
                                    class="flex shrink-0 scroll-mt-32 flex-col gap-6 rounded-lg outline-none focus-visible:ring-1 focus-visible:ring-[#cabeff]/60 sm:gap-8 lg:scroll-mt-4"
                                >
                                    <div>
                                        <p class="mb-2 text-[11px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase">
                                            02 • The Portfolio
                                        </p>
                                        <h2 class="font-['Syne',sans-serif] text-2xl leading-tight font-semibold tracking-[-0.01em] text-[#e6e0ea] uppercase sm:text-3xl md:text-[40px] md:leading-[48px] md:tracking-[-0.02em]">
                                            Five Pillars. One Standard.
                                        </h2>
                                    </div>

                                    <div class="grid grid-cols-1 gap-3">
                                        <For each={PILLARS}>
                                            {(pillar) => (
                                                <a
                                                    href={pillar.href}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    class="group flex flex-col justify-between gap-3 rounded border border-[#7c66dc]/15 bg-[#0d0b14]/75 bg-[linear-gradient(135deg,rgba(154,136,242,0.08)_0%,rgba(124,102,220,0)_60%)] p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] backdrop-blur-2xl transition-all duration-300 hover:border-[#9a88f2]/45 sm:p-6 md:flex-row md:items-center md:p-8"
                                                >
                                                    <div class="flex flex-col gap-2 md:flex-row md:items-baseline md:gap-8">
                                                        <div class="flex shrink-0 flex-wrap items-baseline gap-2.5 md:w-64">
                                                            <span class="text-[11px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase">
                                                                {pillar.number}. {pillar.name}
                                                            </span>
                                                            <span class="text-xs font-medium tracking-wider text-[#c9c4d5]/80">
                                                                {pillar.subtitle}
                                                            </span>
                                                        </div>
                                                        <p class="text-[14px] leading-6 tracking-[0.01em] text-[#c9c4d5] sm:text-[15px]">
                                                            {pillar.description}
                                                        </p>
                                                    </div>
                                                    <span
                                                        aria-hidden="true"
                                                        class="material-symbols-outlined hidden shrink-0 text-[#cabeff]/70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#cabeff] md:inline-block"
                                                    >
                                                        arrow_outward
                                                    </span>
                                                </a>
                                            )}
                                        </For>
                                    </div>
                                </section>

                                {/* Section 3: The Closing Line */}
                                <section
                                    ref={registerSection("concierge")}
                                    data-section-id="concierge"
                                    tabindex="-1"
                                    class="flex shrink-0 scroll-mt-32 flex-col items-center rounded-lg border border-[#7c66dc]/15 bg-[#0d0b14]/75 bg-[linear-gradient(135deg,rgba(154,136,242,0.08)_0%,rgba(124,102,220,0)_60%)] p-8 text-center shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] backdrop-blur-2xl transition-colors duration-300 outline-none hover:border-[#9a88f2]/45 focus-visible:ring-1 focus-visible:ring-[#cabeff]/60 sm:p-10 md:p-14 lg:scroll-mt-4"
                                >
                                    <p class="mb-3 text-[11px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase">
                                        03 • Concierge Privé
                                    </p>
                                    <h2 class="mb-5 font-['Syne',sans-serif] text-2xl leading-tight font-semibold tracking-[-0.01em] text-[#e6e0ea] uppercase sm:text-3xl md:mb-6 md:text-[40px] md:leading-[48px] md:tracking-[-0.02em]">
                                        If You Know, You Know.
                                    </h2>
                                    <p class="mb-8 max-w-2xl text-base leading-7 text-[#c9c4d5] sm:text-lg md:mb-10">
                                        Private inquiries, bespoke commissions, and partnerships are handled
                                        directly through our concierge.
                                    </p>
                                    <a
                                        href="mailto:care@kanigroup.top"
                                        class="inline-flex items-center gap-2 rounded bg-[#947ff6] px-8 py-3 text-[11px] font-semibold tracking-[0.22em] text-[#2b0087] uppercase shadow-[0_0_24px_rgba(124,102,220,0.35)] transition-all duration-200 hover:bg-[#cabeff] active:scale-95 sm:px-10"
                                    >
                                        <span>Concierge Privé</span>
                                        <span
                                            aria-hidden="true"
                                            class="material-symbols-outlined text-sm"
                                        >
                                            arrow_forward
                                        </span>
                                    </a>
                                </section>

                                {/* Section 4: Registre Officiel */}
                                <section
                                    ref={registerSection("registry")}
                                    data-section-id="registry"
                                    tabindex="-1"
                                    class="shrink-0 scroll-mt-32 rounded-lg border border-[#7c66dc]/15 bg-[#0d0b14]/75 p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] backdrop-blur-2xl transition-colors duration-300 outline-none hover:border-[#9a88f2]/45 focus-visible:ring-1 focus-visible:ring-[#cabeff]/60 sm:p-8 md:p-10 lg:scroll-mt-4"
                                >
                                    <div class="mb-6 flex items-center justify-between gap-3 border-b border-[#484553]/30 pb-3">
                                        <span class="text-[10px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase sm:text-[11px]">
                                            04 • Registre Officiel • Official Credentials
                                        </span>
                                        <span
                                            aria-hidden="true"
                                            class="material-symbols-outlined shrink-0 text-base text-[#cabeff]/70"
                                        >
                                            verified
                                        </span>
                                    </div>

                                    <div class="grid grid-cols-1 divide-y divide-[#484553]/20 select-text">
                                        <For each={REGISTRY_RECORDS}>
                                            {(record) => (
                                                <div class="grid grid-cols-1 items-baseline gap-1.5 py-3.5 md:grid-cols-12 md:gap-8">
                                                    <div class="text-[11px] font-semibold tracking-[0.22em] text-[#c9c4d5] uppercase md:col-span-4">
                                                        {record.label}
                                                    </div>
                                                    <div class="font-mono text-[13px] leading-5 tracking-[0.02em] break-words md:col-span-8">
                                                        {record.href ? (
                                                            <a
                                                                href={record.href}
                                                                target={
                                                                    record.href.startsWith("http")
                                                                        ? "_blank"
                                                                        : undefined
                                                                }
                                                                rel={
                                                                    record.href.startsWith("http")
                                                                        ? "noopener noreferrer"
                                                                        : undefined
                                                                }
                                                                class={`break-all hover:underline ${record.accent
                                                                    ? "text-[#cabeff]"
                                                                    : "text-[#e6e0ea]"
                                                                    }`}
                                                            >
                                                                {record.value}
                                                            </a>
                                                        ) : (
                                                            <span
                                                                class={
                                                                    record.accent
                                                                        ? "text-[#cabeff]"
                                                                        : "text-[#e6e0ea]"
                                                                }
                                                            >
                                                                {record.value}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            )}
                                        </For>
                                    </div>
                                </section>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </main >);
}
export default AboutKani;