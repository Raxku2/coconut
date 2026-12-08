import { createSignal, onSettled, For } from "solid-js";
import { PageSEO } from "../../components/PageSEO";
import { SEO_PAGES } from "../../config/seo";

const CHARTER_NAV = [
    {
        id: "section-1",
        number: "01",
        label: "Physical Purchases (MACHA & KANI Tech)",
    },
    {
        id: "section-2",
        number: "02",
        label: "Bespoke Commissions & Studio Services",
    },
    {
        id: "section-3",
        number: "03",
        label: "Digital Works, Académie & Logistics",
    },
    {
        id: "section-4",
        number: "04",
        label: "Refunds & Processing Times",
    },
];

const PHYSICAL_RULES = [
    {
        title: "Inspection Window",
        body: "Every physical piece leaves our ateliers after careful inspection. If you would like a return or replacement, please write to our concierge at care@kanigroup.top within 28 hours of delivery with your order ID and supporting proof, including an unedited unboxing video for any damaged or wrong item. Requests made after 28 hours cannot be accepted.",
    },
    {
        title: "Damaged, Defective, or Undelivered Orders",
        body: "If KANI cannot deliver your parcel, or if your order arrives damaged or defective, the Maison takes full responsibility. We will arrange a smooth replacement or issue a 100% full refund, including all applicable taxes and shipping charges.",
    },
    {
        title: "Change of Mind",
        body: "Eligible items returned unused and in their original condition, with all tags and packaging intact, qualify for a refund of the item price and applicable taxes, with shipping charges deducted.",
    },
    {
        title: "Custom & Final Sale Hardware",
        body: "Custom built electronics, bespoke IoT devices, and items damaged through mishandling or improper installation are final sale and cannot be returned or refunded.",
    },
];

const STUDIO_RULES = [
    {
        title: "Advance Retainers",
        body: "All tailored projects and studio work require an upfront advance payment. Once work, design direction, or planning has started, this advance payment is final and cannot be refunded.",
    },
    {
        title: "Cancellation Before Work Begins",
        body: "If you cancel a commission before KANI starts work, you will receive a full refund of the amount paid, minus payment gateway fees, applicable taxes, and currency conversion charges.",
    },
    {
        title: "Cancellation After Work Begins",
        body: "Once work is underway, commissions cannot be refunded. In rare cases, and purely at KANI’s discretion, we may approve a partial refund covering only the unused balance, or share the completed work and research produced so far. Payment gateway fees, applicable taxes, and currency conversion charges remain excluded in all cases.",
    },
];

const FINAL_DIGITAL_ITEMS = [
    "Coding courses, mentorship programs, and digital downloads from KANI Code Studio.",
    "Domain registrations, VPS servers, and cloud hosting plans set up through KANI Tech.",
    "Courier and logistics bookings under KANI Parcel once picked up or dispatched.",
];

function RefundPolicy() {
    const [activeSection, setActiveSection] = createSignal("section-1");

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

            const targets = CHARTER_NAV.map((item) => sectionRefs[item.id]).filter(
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
        <main class="relative z-10 min-h-screen w-full bg-transparent font-['Geist',sans-serif] text-[#e6e0ea] antialiased *:first:mt-0! *:last:mb-0! select-text pt-20">
            <PageSEO {...SEO_PAGES.refund} />

            <div class="flex w-full flex-col">
                {/* Page Header */}
                <header class="mx-auto flex w-full max-w-[1600px] flex-col gap-5 px-4 pt-12 pb-8 sm:px-6 md:gap-6 md:px-12 md:pt-16 md:pb-10 lg:px-16">
                    <div class="inline-flex items-center gap-2 self-start rounded-xl bg-[#2b2930]/0 px-4 py-1.5">
                        {/* <span class="h-1.5 w-1.5 rounded-full bg-[#cabeff]" /> */}
                        <span class="text-[10px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase sm:text-[11px]">
                            Maison KANI Group • Legal Charter
                        </span>
                    </div>

                    <div class="flex max-w-5xl flex-col gap-1.5 md:gap-2">
                        <h1 class="font-['Syne',sans-serif] text-2xl leading-tight font-semibold tracking-tight text-[#e6e0ea] uppercase sm:text-3xl md:text-5xl md:leading-[56px]">
                            La Charte des Retours
                        </h1>
                        <p class="font-['Syne',sans-serif] text-base font-medium tracking-wide text-[#c9c4d5] uppercase sm:text-lg md:text-xl">
                            Refund, Return &amp; Cancellation Policy
                        </p>
                    </div>

                    <div class="flex flex-wrap items-center gap-2.5 pt-1 sm:gap-3">
                        <div class="inline-flex items-center gap-2 rounded bg-[#1c1b21] px-3.5 py-2 text-[#c9c4d5] shadow-sm">
                            <span class="material-symbols-outlined shrink-0 text-[16px] text-[#cabeff]">
                                calendar_today
                            </span>
                            <span class="text-[11px] font-medium tracking-wider sm:text-xs">
                                Effective Date: December 2, 2026
                            </span>
                        </div>
                        <div class="inline-flex items-center gap-2 rounded bg-[#1c1b21] px-3.5 py-2 text-[#c9c4d5] shadow-sm">
                            <span class="material-symbols-outlined shrink-0 text-[16px] text-[#cabeff]">
                                account_balance
                            </span>
                            <span class="text-[11px] font-medium tracking-wider sm:text-xs">
                                Entity: KANI Group
                            </span>
                        </div>
                    </div>
                </header>

                {/* Mobile & Tablet Sticky Horizontal TOC */}
                <div class="sticky top-16 z-30 mx-auto w-full max-w-[1600px] px-4 pb-6 sm:px-6 md:px-12 lg:hidden">
                    <nav
                        aria-label="Charter Sections"
                        class="flex items-center gap-2 overflow-x-auto rounded-lg bg-[#1c1b21]/95 p-2 shadow-xl backdrop-blur-xl [&::-webkit-scrollbar]:hidden"
                    >
                        <For each={CHARTER_NAV}>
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
                    <div class="flex flex-col items-start gap-8 lg:flex-row">
                        {/* Desktop Sticky Left Sidebar */}
                        <aside class="hidden w-full shrink-0 flex-col gap-6 lg:sticky lg:top-28 lg:flex lg:w-80 xl:w-96">
                            {/* Index Card */}
                            <nav
                                aria-label="Charter Sections"
                                class="flex flex-col gap-5 rounded-lg bg-[#1c1b21]/90 p-6 shadow-xl backdrop-blur-xl"
                            >
                                <div class="flex items-center justify-between">
                                    <span class="text-[11px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase">
                                        Index • Sections 1 to 4
                                    </span>
                                    <span class="material-symbols-outlined text-[18px] text-[#c9c4d5]">
                                        toc
                                    </span>
                                </div>

                                <div class="flex flex-col gap-1.5">
                                    <For each={CHARTER_NAV}>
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
                                                    class={`group flex w-full cursor-pointer items-start gap-3 rounded p-3 text-left transition-all duration-300 hover:bg-[#4b379d]/40 focus-visible:ring-1 focus-visible:ring-[#cabeff]/60 focus-visible:outline-none ${isActive()
                                                        ? "bg-[#201f26]/70"
                                                        : "bg-transparent"
                                                        }`}
                                                >
                                                    <span
                                                        class={`shrink-0 pt-0.5 text-[11px] font-semibold tracking-[0.22em] transition-colors ${isActive()
                                                            ? "text-[#cabeff]"
                                                            : "text-[#c9c4d5] group-hover:text-[#cabeff]"
                                                            }`}
                                                    >
                                                        {item.number}
                                                    </span>
                                                    <span
                                                        class={`text-[13px] leading-5 tracking-[0.02em] transition-colors ${isActive()
                                                            ? "text-[#e6e0ea]"
                                                            : "text-[#c9c4d5] group-hover:text-[#e6e0ea]"
                                                            }`}
                                                    >
                                                        {item.label}
                                                    </span>
                                                </button>
                                            );
                                        }}
                                    </For>
                                </div>
                            </nav>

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

                        {/* Scrollable Right Main Content Column */}
                        <div
                            ref={contentScrollRef}
                            class="w-full min-w-0 flex-1 lg:h-[calc(100vh-11rem)] lg:overflow-y-auto lg:pr-4 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#cabeff]/20 hover:[&::-webkit-scrollbar-thumb]:bg-[#cabeff]/40 [&::-webkit-scrollbar-track]:bg-transparent"
                        >
                            <div class="flex flex-col gap-8 sm:gap-10 lg:pb-16">
                                {/* Preamble Card */}
                                <section class="relative shrink-0 overflow-hidden rounded-lg bg-[#1c1b21]/85 p-6 shadow-xl backdrop-blur-xl sm:p-8 md:p-10">
                                    <div class="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#cabeff]/5 via-transparent to-transparent" />
                                    <p class="relative z-10 text-base leading-relaxed text-[#e6e0ea] sm:text-lg">
                                        KANI Group is a multidisciplinary Maison spanning refined
                                        apparel, custom hardware, priority logistics, and modern
                                        digital craft. Because each house creates something distinct,
                                        our terms for returns, cancellations, and refunds depend on
                                        what you order.
                                    </p>
                                </section>

                                {/* Section 1 */}
                                <section
                                    ref={registerSection("section-1")}
                                    data-section-id="section-1"
                                    tabindex="-1"
                                    class="flex shrink-0 scroll-mt-32 flex-col gap-5 rounded-lg bg-[#1c1b21]/85 p-6 shadow-xl backdrop-blur-xl outline-none focus-visible:ring-1 focus-visible:ring-[#cabeff]/60 sm:gap-6 sm:p-8 md:p-10 lg:scroll-mt-4"
                                >
                                    <div class="flex items-center justify-between gap-3">
                                        <span class="text-[11px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase">
                                            Section 1
                                        </span>
                                        <span class="font-['Syne',sans-serif] text-xl font-medium text-[#c9c4d5]/60 sm:text-2xl">
                                            § 01
                                        </span>
                                    </div>
                                    <h2 class="font-['Syne',sans-serif] text-xl leading-tight font-medium tracking-tight text-[#e6e0ea] sm:text-2xl md:text-[32px] md:leading-10">
                                        1. Physical Purchases (MACHA &amp; KANI Tech Hardware)
                                    </h2>
                                    <div class="grid grid-cols-1 gap-4 pt-1 sm:gap-5">
                                        <For each={PHYSICAL_RULES}>
                                            {(rule) => (
                                                <div class="flex flex-col gap-2 rounded bg-[#201f26]/80 p-5 sm:p-6">
                                                    <h3 class="text-sm font-medium tracking-[0.02em] text-[#cabeff] sm:text-base">
                                                        {rule.title}
                                                    </h3>
                                                    <p class="text-[14px] leading-relaxed text-[#c9c4d5] sm:text-[15px]">
                                                        {rule.body}
                                                    </p>
                                                </div>
                                            )}
                                        </For>
                                    </div>
                                </section>

                                {/* Section 2 */}
                                <section
                                    ref={registerSection("section-2")}
                                    data-section-id="section-2"
                                    tabindex="-1"
                                    class="flex shrink-0 scroll-mt-32 flex-col gap-5 rounded-lg bg-[#1c1b21]/85 p-6 shadow-xl backdrop-blur-xl outline-none focus-visible:ring-1 focus-visible:ring-[#cabeff]/60 sm:gap-6 sm:p-8 md:p-10 lg:scroll-mt-4"
                                >
                                    <div class="flex items-center justify-between gap-3">
                                        <span class="text-[11px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase">
                                            Section 2
                                        </span>
                                        <span class="font-['Syne',sans-serif] text-xl font-medium text-[#c9c4d5]/60 sm:text-2xl">
                                            § 02
                                        </span>
                                    </div>
                                    <h2 class="font-['Syne',sans-serif] text-xl leading-tight font-medium tracking-tight text-[#e6e0ea] sm:text-2xl md:text-[32px] md:leading-10">
                                        2. Bespoke Commissions &amp; Studio Services (KANI Code Studio,
                                        KANI Art Studio &amp; KANI Tech Custom Builds)
                                    </h2>
                                    <div class="grid grid-cols-1 gap-4 pt-1 sm:gap-5">
                                        <For each={STUDIO_RULES}>
                                            {(rule) => (
                                                <div class="flex flex-col gap-2 rounded bg-[#201f26]/80 p-5 sm:p-6">
                                                    <h3 class="text-sm font-medium tracking-[0.02em] text-[#cabeff] sm:text-base">
                                                        {rule.title}
                                                    </h3>
                                                    <p class="text-[14px] leading-relaxed text-[#c9c4d5] sm:text-[15px]">
                                                        {rule.body}
                                                    </p>
                                                </div>
                                            )}
                                        </For>
                                    </div>
                                </section>

                                {/* Section 3 */}
                                <section
                                    ref={registerSection("section-3")}
                                    data-section-id="section-3"
                                    tabindex="-1"
                                    class="flex shrink-0 scroll-mt-32 flex-col gap-5 rounded-lg bg-[#1c1b21]/85 p-6 shadow-xl backdrop-blur-xl outline-none focus-visible:ring-1 focus-visible:ring-[#cabeff]/60 sm:gap-6 sm:p-8 md:p-10 lg:scroll-mt-4"
                                >
                                    <div class="flex items-center justify-between gap-3">
                                        <span class="text-[11px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase">
                                            Section 3
                                        </span>
                                        <span class="font-['Syne',sans-serif] text-xl font-medium text-[#c9c4d5]/60 sm:text-2xl">
                                            § 03
                                        </span>
                                    </div>
                                    <h2 class="font-['Syne',sans-serif] text-xl leading-tight font-medium tracking-tight text-[#e6e0ea] sm:text-2xl md:text-[32px] md:leading-10">
                                        3. Digital Works, Académie &amp; Priority Logistics
                                    </h2>
                                    <p class="text-[14px] leading-relaxed text-[#c9c4d5] sm:text-[15px]">
                                        Because access is immediate and bookings cannot be reversed,
                                        the following orders are final and cannot be refunded once
                                        purchased, accessed, or activated:
                                    </p>
                                    <ul class="flex flex-col gap-3 pt-1">
                                        <For each={FINAL_DIGITAL_ITEMS}>
                                            {(text) => (
                                                <li class="flex items-start gap-3 rounded bg-[#201f26]/80 p-4 sm:p-5">
                                                    <span class="shrink-0 pt-1 text-xs text-[#cabeff]">
                                                        ◆
                                                    </span>
                                                    <span class="text-[14px] leading-6 text-[#c9c4d5] sm:text-[15px]">
                                                        {text}
                                                    </span>
                                                </li>
                                            )}
                                        </For>
                                    </ul>
                                </section>

                                {/* Section 4 */}
                                <section
                                    ref={registerSection("section-4")}
                                    data-section-id="section-4"
                                    tabindex="-1"
                                    class="flex shrink-0 scroll-mt-32 flex-col gap-5 rounded-lg bg-[#1c1b21]/85 p-6 shadow-xl backdrop-blur-xl outline-none focus-visible:ring-1 focus-visible:ring-[#cabeff]/60 sm:gap-6 sm:p-8 md:p-10 lg:scroll-mt-4"
                                >
                                    <div class="flex items-center justify-between gap-3">
                                        <span class="text-[11px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase">
                                            Section 4
                                        </span>
                                        <span class="font-['Syne',sans-serif] text-xl font-medium text-[#c9c4d5]/60 sm:text-2xl">
                                            § 04
                                        </span>
                                    </div>
                                    <h2 class="font-['Syne',sans-serif] text-xl leading-tight font-medium tracking-tight text-[#e6e0ea] sm:text-2xl md:text-[32px] md:leading-10">
                                        4. Refunds &amp; Processing Times
                                    </h2>
                                    <p class="text-[14px] leading-relaxed text-[#c9c4d5] sm:text-[15px]">
                                        All approved refunds go straight back to your original payment
                                        method via Razorpay, Stripe, or bank transfer. Once our
                                        concierge approves your request, KANI starts the refund within
                                        2 to 3 business days. Depending on your bank or card provider,
                                        the amount usually appears in your account within 5 to 10
                                        business days.
                                    </p>
                                    <div class="flex flex-wrap items-center gap-2.5 pt-2 sm:gap-3">
                                        <span class="inline-flex items-center gap-2 rounded-xl bg-[#2b2930] px-4 py-2 text-xs font-medium tracking-wider text-[#e6e0ea] shadow-sm">
                                            <span class="material-symbols-outlined shrink-0 text-[15px] text-[#cabeff]">
                                                payments
                                            </span>
                                            <span>Razorpay / Stripe / Bank Transfer</span>
                                        </span>
                                        <span class="inline-flex items-center gap-2 rounded-xl bg-[#2b2930] px-4 py-2 text-xs font-medium tracking-wider text-[#e6e0ea] shadow-sm">
                                            <span class="material-symbols-outlined shrink-0 text-[15px] text-[#cabeff]">
                                                schedule
                                            </span>
                                            <span>2 to 3 Business Days to Start</span>
                                        </span>
                                        <a
                                            href="mailto:care@kanigroup.top"
                                            class="inline-flex items-center gap-2 rounded-xl bg-[#4b379d] px-4 py-2 text-xs font-medium tracking-wider text-[#bcaeff] shadow-sm transition-colors hover:bg-[#cabeff] hover:text-[#320e90]"
                                        >
                                            <span class="material-symbols-outlined shrink-0 text-[15px]">
                                                mail
                                            </span>
                                            <span class="break-all">care@kanigroup.top</span>
                                        </a>
                                    </div>
                                </section>

                                {/* Concierge Desk Card (Mobile & Tablet) */}
                                <div class="relative flex shrink-0 flex-col gap-5 overflow-hidden rounded-lg bg-[#1c1b21]/90 p-6 shadow-xl backdrop-blur-xl lg:hidden">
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
                                            class="mt-1 inline-flex items-center justify-center gap-2 self-start rounded bg-[#4b379d] px-6 py-3 text-xs font-medium tracking-wider text-[#bcaeff] shadow-md transition-all duration-300 hover:bg-[#cabeff] hover:text-[#320e90]"
                                        >
                                            <span class="material-symbols-outlined text-[16px]">
                                                mail
                                            </span>
                                            <span class="break-all">care@kanigroup.top</span>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </main>

    );
}
export default RefundPolicy;