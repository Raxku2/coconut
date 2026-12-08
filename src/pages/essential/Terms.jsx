import { createSignal, onSettled, For } from "solid-js";
import { PageSEO } from "../../components/PageSEO";
import { SEO_PAGES } from "../../config/seo";

const CHARTER_INDEX = [
    { id: "article-1", number: "01", label: "Article I. Scope & Availability" },
    { id: "article-2", number: "02", label: "Article II. Patron Eligibility" },
    { id: "article-3", number: "03", label: "Article III. Pricing & Payment" },
    { id: "article-4", number: "04", label: "Article IV. Patron Contributions" },
    { id: "article-5", number: "05", label: "Article V. Propriété Intellectuelle" },
    { id: "article-6", number: "06", label: "Article VI. Disclaimers & Liability" },
    { id: "article-7", number: "07", label: "Article VII. Governing Law" },
];

const TERRITORIAL_SCOPE = [
    {
        icon: "local_shipping",
        title: "Physical Goods & Logistics (India Only)",
        body: "Apparel, curated merchandise, and domestic courier services through MACHA by KANI and KANI Parcel are available exclusively within India.",
    },
    {
        icon: "public",
        title: "Digital, Creative & Technical Work (Worldwide)",
        body: "Software engineering, web development, visual design, and technology services from KANI Code Studio, KANI Art Studio, and KANI Tech are open to patrons and businesses worldwide, subject to applicable international rules.",
    },
];

function Terms() {
    const [activeArticle, setActiveArticle] = createSignal("article-1");

    let contentScrollRef;
    const articleRefs = {};
    let isProgrammaticScroll = false;
    let scrollLockTimer;

    const registerArticle = (id) => (el) => {
        if (el) articleRefs[id] = el;
    };

    const navigateToArticle = (id) => {
        const target = articleRefs[id];
        if (!target) return;

        setActiveArticle(id);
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

            const targets = CHARTER_INDEX.map((item) => articleRefs[item.id]).filter(
                Boolean
            );
            if (!targets.length) return;

            const useContainerRoot = mediaQuery.matches && contentScrollRef;

            observer = new IntersectionObserver(
                (entries) => {
                    if (isProgrammaticScroll) return;
                    for (const entry of entries) {
                        if (entry.isIntersecting) {
                            setActiveArticle(entry.target.dataset.articleId);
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
        <main class="relative z-10 min-h-screen w-full bg-transparent font-['Geist',sans-serif] text-on-surface antialiased *:first:mt-0! *:last:mb-0! select-text pt-20">
            <PageSEO {...SEO_PAGES.terms} />
            <div class="flex w-full flex-col">
                {/* Editorial Header */}
                <section class="mx-auto w-full max-w-[1600px] px-4 pt-12 pb-8 sm:px-6 md:px-12 md:pt-16 md:pb-10 lg:px-16">
                    <div class="flex max-w-5xl flex-col gap-5 md:gap-6">
                        <div class="inline-flex items-center gap-2 self-start rounded-xl bg-surface-container-low/0 px-4 py-1.5 ">
                            {/* <span class="h-1.5 w-1.5 rounded-full bg-[#cabeff]" /> */}
                            <span class="text-[10px] font-semibold tracking-[0.22em] text-primary uppercase sm:text-[11px]">
                                Maison KANI Group • Legal Charter
                            </span>
                        </div>

                        <div class="flex flex-col gap-1.5 md:gap-2">
                            <h1 class="font-['Syne',sans-serif] text-2xl leading-tight font-semibold tracking-tight text-on-surface uppercase sm:text-3xl md:text-5xl md:leading-14">
                                La Charte KANI
                            </h1>
                            <p class="font-['Syne',sans-serif] text-base font-medium tracking-wide text-on-surface-variant uppercase sm:text-lg md:text-xl">
                                Terms &amp; Conditions of Access and Commerce
                            </p>
                        </div>

                        <div class="flex flex-wrap items-center gap-2.5 pt-1 sm:gap-3">
                            <div class="inline-flex items-center gap-2 rounded bg-surface-container-low px-3.5 py-2 text-on-surface-variant">
                                <span class="material-symbols-outlined shrink-0 text-[16px] text-primary">
                                    calendar_today
                                </span>
                                <span class="text-[11px] font-medium tracking-wider sm:text-xs">
                                    Effective Date: December 2, 2026
                                </span>
                            </div>
                            <div class="inline-flex items-center gap-2 rounded bg-surface-container-low px-3.5 py-2 text-on-surface-variant">
                                <span class="material-symbols-outlined shrink-0 text-[16px] text-primary">
                                    verified_user
                                </span>
                                <span class="text-[11px] font-medium tracking-wider sm:text-xs">
                                    Entity: KANI (operating as KANI Group, a registered MSME
                                    proprietorship under the legal name Rakesh Kundu)
                                </span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Mobile & Tablet Sticky Horizontal TOC */}
                <div class="sticky top-16 z-30 mx-auto w-full max-w-[1600px] px-4 pb-6 sm:px-6 md:px-12 lg:hidden">
                    <nav
                        aria-label="Charter Articles"
                        class="flex items-center gap-2 overflow-x-auto rounded-lg bg-surface-container-low/95 p-2 shadow-xl backdrop-blur-xl [&::-webkit-scrollbar]:hidden"
                    >
                        <For each={CHARTER_INDEX}>
                            {(item) => {
                                const isActive = () => activeArticle() === item.id;
                                return (
                                    <button
                                        type="button"
                                        onClick={() => navigateToArticle(item.id)}
                                        aria-current={isActive() ? "location" : undefined}
                                        class={`flex shrink-0 cursor-pointer items-center gap-1.5 rounded px-3 py-1.5 text-xs font-medium transition-colors ${isActive()
                                            ? "bg-surface-container text-primary"
                                            : "text-on-surface-variant hover:bg-secondary-container/30 hover:text-on-surface"
                                            }`}
                                    >
                                        <span class="text-[10px] font-semibold tracking-[0.18em] text-primary">
                                            {item.number}
                                        </span>
                                        <span class="whitespace-nowrap">{item.label}</span>
                                    </button>
                                );
                            }}
                        </For>
                    </nav>
                </div>

                {/* Two-Column Body */}
                <section class="mx-auto w-full max-w-[1600px] px-4 pb-16 sm:px-6 md:px-12 lg:px-16">
                    <div class="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
                        {/* Desktop Sticky Left Sidebar */}
                        <aside class="hidden flex-col gap-6 lg:sticky lg:top-28 lg:col-span-4 lg:flex">
                            <div class="rounded-lg bg-[#1c1b21] p-6 shadow-xl">
                                <div class="mb-5 flex items-center justify-between">
                                    <span class="text-[11px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase">
                                        Index • Articles I to VII
                                    </span>
                                    <span class="material-symbols-outlined text-[18px] text-[#c9c4d5]">
                                        gavel
                                    </span>
                                </div>

                                <nav aria-label="Charter Articles" class="flex flex-col gap-1.5">
                                    <For each={CHARTER_INDEX}>
                                        {(item) => {
                                            const isActive = () =>
                                                activeArticle() === item.id;
                                            return (
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        navigateToArticle(item.id)
                                                    }
                                                    aria-current={
                                                        isActive() ? "location" : undefined
                                                    }
                                                    class={`group flex w-full cursor-pointer items-center justify-between gap-3 rounded px-3.5 py-2 text-left transition-all duration-200 hover:bg-[#4b379d]/40 hover:text-[#cabeff] focus-visible:ring-1 focus-visible:ring-[#cabeff]/60 focus-visible:outline-none ${isActive()
                                                        ? "bg-[#201f26]/80 text-[#e6e0ea]"
                                                        : "text-[#c9c4d5]"
                                                        }`}
                                                >
                                                    <span class="truncate text-[13px] leading-5 tracking-[0.02em]">
                                                        {item.label}
                                                    </span>
                                                    <span
                                                        class={`shrink-0 text-[11px] font-semibold tracking-[0.22em] transition-colors ${isActive()
                                                            ? "text-[#cabeff]"
                                                            : "text-[#c9c4d5] group-hover:text-[#cabeff]"
                                                            }`}
                                                    >
                                                        {item.number}
                                                    </span>
                                                </button>
                                            );
                                        }}
                                    </For>
                                </nav>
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



                            {/* Concierge Desk Card (Desktop) */}
                            {/* <div class="relative overflow-hidden rounded-lg bg-[#201f26] p-6 shadow-xl">
                                <div class="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-[#4b379d]/25 blur-2xl" />
                                <div class="relative z-10 flex flex-col gap-3">
                                    <div class="flex items-center gap-2">
                                        <span class="material-symbols-outlined text-[18px] text-[#cabeff]">
                                            support_agent
                                        </span>
                                        <span class="text-[11px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase">
                                            Concierge Desk
                                        </span>
                                    </div>
                                    <p class="text-[13px] leading-5 tracking-[0.02em] text-[#c9c4d5]">
                                        For formal questions, business inquiries, or anything you would
                                        like clarified in this charter, write directly to our concierge
                                        desk.
                                    </p>
                                    <a
                                        href="mailto:care@kanigroup.top"
                                        class="inline-flex items-center gap-2 self-start rounded bg-[#1c1b21] px-3.5 py-2 text-[#e6e0ea] transition-colors hover:bg-[#4b379d] hover:text-[#bcaeff]"
                                    >
                                        <span class="material-symbols-outlined text-[16px] text-[#cabeff]">
                                            mail
                                        </span>
                                        <span class="text-base font-medium tracking-[0.02em]">
                                            care@kanigroup.top
                                        </span>
                                    </a>
                                </div>
                            </div> */}




                        </aside>

                        {/* Scrollable Right Main Column */}
                        <div
                            ref={contentScrollRef}
                            class="w-full lg:col-span-8 lg:h-[calc(100vh-11rem)] lg:overflow-y-auto lg:pr-4 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#cabeff]/20 hover:[&::-webkit-scrollbar-thumb]:bg-[#cabeff]/40 [&::-webkit-scrollbar-track]:bg-transparent"
                        >
                            <div class="flex flex-col gap-8 sm:gap-10 lg:pb-16">
                                {/* Preamble Card */}
                                <div class="relative shrink-0 overflow-hidden rounded-lg bg-[#201f26] p-6 shadow-xl sm:p-8 md:p-10">
                                    <div class="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#cabeff]/5 via-transparent to-[#4b379d]/10" />
                                    <div class="relative z-10 flex flex-col gap-4 sm:gap-5">
                                        <span class="text-[11px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase">
                                            Preamble
                                        </span>
                                        <p class="text-base leading-relaxed text-[#e6e0ea] sm:text-lg">
                                            Welcome to the digital home of KANI Group. These Terms &amp;
                                            Conditions form a clear agreement covering your access to
                                            kanigroup.top and each of our houses: code.kanigroup.top (KANI
                                            Code Studio), macha.kanigroup.top (MACHA by KANI),
                                            tech.kanigroup.top (KANI Tech), art.kanigroup.top (KANI Art
                                            Studio), and parcel.kanigroup.top (KANI Parcel).
                                        </p>
                                        <p class="text-[14px] leading-relaxed text-[#c9c4d5] sm:text-[15px]">
                                            By visiting our sites, creating an account, commissioning custom
                                            work, or placing an order, you agree to these Terms in full.
                                        </p>
                                    </div>
                                </div>

                                {/* Article I */}
                                <article
                                    ref={registerArticle("article-1")}
                                    data-article-id="article-1"
                                    tabindex="-1"
                                    class="flex shrink-0 scroll-mt-32 flex-col gap-4 rounded-lg bg-[#1c1b21] p-6 shadow-xl outline-none focus-visible:ring-1 focus-visible:ring-[#cabeff]/60 sm:gap-5 sm:p-8 md:p-10 lg:scroll-mt-4"
                                >
                                    <div class="flex items-center justify-between gap-3">
                                        <span class="text-[11px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase">
                                            Article I
                                        </span>
                                        <span class="text-xs font-medium tracking-wider text-[#c9c4d5]">
                                            § 01
                                        </span>
                                    </div>
                                    <h2 class="font-['Syne',sans-serif] text-xl leading-tight font-medium text-[#e6e0ea] sm:text-2xl sm:leading-8">
                                        Scope of Les Maisons &amp; Territorial Availability
                                    </h2>
                                    <p class="text-[14px] leading-6 text-[#c9c4d5] sm:text-[15px]">
                                        KANI Group brings together distinct creative, technical, and
                                        commercial houses, offered according to where you are located:
                                    </p>
                                    <div class="grid grid-cols-1 gap-4 pt-1 sm:gap-5 md:grid-cols-2">
                                        <For each={TERRITORIAL_SCOPE}>
                                            {(item) => (
                                                <div class="flex flex-col gap-2 rounded bg-[#201f26] p-5 sm:p-6">
                                                    <div class="flex items-center gap-2">
                                                        <span class="material-symbols-outlined shrink-0 text-[18px] text-[#cabeff]">
                                                            {item.icon}
                                                        </span>
                                                        <h3 class="text-sm font-medium tracking-[0.02em] text-[#e6e0ea] sm:text-base">
                                                            {item.title}
                                                        </h3>
                                                    </div>
                                                    <p class="text-[13px] leading-5 tracking-[0.02em] text-[#c9c4d5]">
                                                        {item.body}
                                                    </p>
                                                </div>
                                            )}
                                        </For>
                                    </div>
                                </article>

                                {/* Article II */}
                                <article
                                    ref={registerArticle("article-2")}
                                    data-article-id="article-2"
                                    tabindex="-1"
                                    class="flex shrink-0 scroll-mt-32 flex-col gap-4 rounded-lg bg-[#1c1b21] p-6 shadow-xl outline-none focus-visible:ring-1 focus-visible:ring-[#cabeff]/60 sm:gap-5 sm:p-8 md:p-10 lg:scroll-mt-4"
                                >
                                    <div class="flex items-center justify-between gap-3">
                                        <span class="text-[11px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase">
                                            Article II
                                        </span>
                                        <span class="text-xs font-medium tracking-wider text-[#c9c4d5]">
                                            § 02
                                        </span>
                                    </div>
                                    <h2 class="font-['Syne',sans-serif] text-xl leading-tight font-medium text-[#e6e0ea] sm:text-2xl sm:leading-8">
                                        Patron Eligibility &amp; Private Accounts
                                    </h2>
                                    <p class="text-[14px] leading-relaxed text-[#c9c4d5] sm:text-[15px]">
                                        You must be at least 18 years old, or the age of legal majority
                                        where you live, to create an account or place orders with KANI
                                        Group. You are responsible for keeping your login details private
                                        and for any activity that happens under your account. We reserve
                                        the right to pause or close accounts involved in fraud,
                                        unauthorized access, or behavior that harms the trust and
                                        standing of our Maisons.
                                    </p>
                                </article>

                                {/* Article III */}
                                <article
                                    ref={registerArticle("article-3")}
                                    data-article-id="article-3"
                                    tabindex="-1"
                                    class="flex shrink-0 scroll-mt-32 flex-col gap-4 rounded-lg bg-[#1c1b21] p-6 shadow-xl outline-none focus-visible:ring-1 focus-visible:ring-[#cabeff]/60 sm:gap-5 sm:p-8 md:p-10 lg:scroll-mt-4"
                                >
                                    <div class="flex items-center justify-between gap-3">
                                        <span class="text-[11px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase">
                                            Article III
                                        </span>
                                        <span class="text-xs font-medium tracking-wider text-[#c9c4d5]">
                                            § 03
                                        </span>
                                    </div>
                                    <h2 class="font-['Syne',sans-serif] text-xl leading-tight font-medium text-[#e6e0ea] sm:text-2xl sm:leading-8">
                                        Pricing, Currencies &amp; Payment
                                    </h2>
                                    <p class="text-[14px] leading-relaxed text-[#c9c4d5] sm:text-[15px]">
                                        Prices shown across our sites may be updated from time to time
                                        without prior notice. Orders within India are paid in Indian
                                        Rupees (INR), while international commissions for digital and
                                        creative work may be paid in supported foreign currencies through
                                        our payment partners.
                                    </p>
                                    <div class="flex flex-col gap-2 rounded bg-[#201f26] p-5 sm:p-6">
                                        <div class="flex items-center gap-2">
                                            <span class="material-symbols-outlined shrink-0 text-[18px] text-[#cabeff]">
                                                payments
                                            </span>
                                            <h3 class="text-sm font-medium tracking-[0.02em] text-[#e6e0ea] sm:text-base">
                                                Bespoke Commissions &amp; Retainers
                                            </h3>
                                        </div>
                                        <p class="text-[13px] leading-5 tracking-[0.02em] text-[#c9c4d5]">
                                            Custom projects with KANI Code Studio, KANI Art Studio, or KANI
                                            Tech require an agreed milestone deposit or full upfront payment
                                            before creative or technical work begins.
                                        </p>
                                    </div>
                                </article>

                                {/* Article IV */}
                                <article
                                    ref={registerArticle("article-4")}
                                    data-article-id="article-4"
                                    tabindex="-1"
                                    class="flex shrink-0 scroll-mt-32 flex-col gap-4 rounded-lg bg-[#1c1b21] p-6 shadow-xl outline-none focus-visible:ring-1 focus-visible:ring-[#cabeff]/60 sm:gap-5 sm:p-8 md:p-10 lg:scroll-mt-4"
                                >
                                    <div class="flex items-center justify-between gap-3">
                                        <span class="text-[11px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase">
                                            Article IV
                                        </span>
                                        <span class="text-xs font-medium tracking-wider text-[#c9c4d5]">
                                            § 04
                                        </span>
                                    </div>
                                    <h2 class="font-['Syne',sans-serif] text-xl leading-tight font-medium text-[#e6e0ea] sm:text-2xl sm:leading-8">
                                        Patron Contributions &amp; Uploaded Files
                                    </h2>
                                    <p class="text-[14px] leading-relaxed text-[#c9c4d5] sm:text-[15px]">
                                        Our platforms allow you to share design briefs, artwork, source
                                        files, and project details with our team.
                                    </p>
                                    <div class="flex flex-col gap-2 rounded bg-[#201f26] p-5 sm:p-6">
                                        <div class="flex items-center gap-2">
                                            <span class="material-symbols-outlined shrink-0 text-[18px] text-[#cabeff]">
                                                folder_shared
                                            </span>
                                            <h3 class="text-sm font-medium tracking-[0.02em] text-[#e6e0ea] sm:text-base">
                                                Your Ownership &amp; Our Working Permission
                                            </h3>
                                        </div>
                                        <p class="text-[13px] leading-5 tracking-[0.02em] text-[#c9c4d5]">
                                            You keep full ownership of any original work you upload. By
                                            sending files to KANI Group, you simply give us permission to
                                            store, review, adapt, and use those materials solely to complete
                                            your project or order. Please make sure anything you upload is
                                            lawful and does not infringe on someone else’s rights.
                                        </p>
                                    </div>
                                </article>

                                {/* Article V */}
                                <article
                                    ref={registerArticle("article-5")}
                                    data-article-id="article-5"
                                    tabindex="-1"
                                    class="flex shrink-0 scroll-mt-32 flex-col gap-4 rounded-lg bg-[#1c1b21] p-6 shadow-xl outline-none focus-visible:ring-1 focus-visible:ring-[#cabeff]/60 sm:gap-5 sm:p-8 md:p-10 lg:scroll-mt-4"
                                >
                                    <div class="flex items-center justify-between gap-3">
                                        <span class="text-[11px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase">
                                            Article V
                                        </span>
                                        <span class="text-xs font-medium tracking-wider text-[#c9c4d5]">
                                            § 05
                                        </span>
                                    </div>
                                    <div class="flex flex-col gap-1">
                                        <span class="text-xs font-medium tracking-widest text-[#cabeff]/90 uppercase">
                                            Propriété Intellectuelle
                                        </span>
                                        <h2 class="font-['Syne',sans-serif] text-xl leading-tight font-medium text-[#e6e0ea] sm:text-2xl sm:leading-8">
                                            Intellectual Property
                                        </h2>
                                    </div>
                                    <p class="text-[14px] leading-relaxed text-[#c9c4d5] sm:text-[15px]">
                                        All original designs, writing, typography, source code, logos, and
                                        creative work belonging to KANI Group and its houses remain the
                                        exclusive property of KANI Group, unless ownership is explicitly
                                        transferred in a signed written agreement after final payment.
                                        Copying, reverse engineering, or reusing our work for commercial
                                        purposes without permission is not allowed.
                                    </p>
                                </article>

                                {/* Article VI */}
                                <article
                                    ref={registerArticle("article-6")}
                                    data-article-id="article-6"
                                    tabindex="-1"
                                    class="flex shrink-0 scroll-mt-32 flex-col gap-4 rounded-lg bg-[#1c1b21] p-6 shadow-xl outline-none focus-visible:ring-1 focus-visible:ring-[#cabeff]/60 sm:gap-5 sm:p-8 md:p-10 lg:scroll-mt-4"
                                >
                                    <div class="flex items-center justify-between gap-3">
                                        <span class="text-[11px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase">
                                            Article VI
                                        </span>
                                        <span class="text-xs font-medium tracking-wider text-[#c9c4d5]">
                                            § 06
                                        </span>
                                    </div>
                                    <h2 class="font-['Syne',sans-serif] text-xl leading-tight font-medium text-[#e6e0ea] sm:text-2xl sm:leading-8">
                                        Disclaimers &amp; Limitation of Liability
                                    </h2>
                                    <p class="text-[14px] leading-relaxed text-[#c9c4d5] sm:text-[15px]">
                                        Our websites and services are provided on an "as is" and "as
                                        available" basis. While we take great care in our craft, we cannot
                                        guarantee uninterrupted access or completely error-free operation
                                        at all times. To the fullest extent allowed by law, KANI Group,
                                        its proprietor, and its affiliates are not liable for indirect,
                                        incidental, or consequential damages resulting from your use of
                                        our services. In any case, our total liability will not exceed the
                                        amount you paid for the specific order or service involved.
                                    </p>
                                </article>

                                {/* Article VII */}
                                <article
                                    ref={registerArticle("article-7")}
                                    data-article-id="article-7"
                                    tabindex="-1"
                                    class="relative flex shrink-0 scroll-mt-32 flex-col gap-4 overflow-hidden rounded-lg bg-[#201f26] p-6 shadow-xl outline-none focus-visible:ring-1 focus-visible:ring-[#cabeff]/60 sm:gap-5 sm:p-8 md:p-10 lg:scroll-mt-4"
                                >
                                    <div class="pointer-events-none absolute -right-16 -bottom-16 h-48 w-48 rounded-full bg-[#4b379d]/20 blur-3xl" />
                                    <div class="relative z-10 flex flex-col gap-4 sm:gap-5">
                                        <div class="flex items-center justify-between gap-3">
                                            <span class="text-[11px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase">
                                                Article VII
                                            </span>
                                            <span class="text-xs font-medium tracking-wider text-[#c9c4d5]">
                                                § 07
                                            </span>
                                        </div>
                                        <h2 class="font-['Syne',sans-serif] text-xl leading-tight font-medium text-[#e6e0ea] sm:text-2xl sm:leading-8">
                                            Governing Law &amp; Exclusive Jurisdiction
                                        </h2>
                                        <p class="text-[14px] leading-relaxed text-[#c9c4d5] sm:text-[15px]">
                                            These Terms and any disputes arising from them are governed by
                                            the laws of India. Any legal proceedings shall fall under the
                                            exclusive jurisdiction of the competent courts in{" "}
                                            <span class="font-medium text-[#e6e0ea]">
                                                Kalna, Purba Bardhaman, West Bengal, India
                                            </span>
                                            .
                                        </p>
                                        <div class="flex flex-wrap items-center gap-3 pt-1">
                                            <div class="inline-flex items-center gap-2 rounded bg-[#1c1b21] px-3.5 py-2 text-[#e6e0ea]">
                                                <span class="material-symbols-outlined shrink-0 text-[16px] text-[#cabeff]">
                                                    location_on
                                                </span>
                                                <span class="text-xs font-medium tracking-wider">
                                                    Kalna, Purba Bardhaman, West Bengal, India
                                                </span>
                                            </div>
                                            <a
                                                href="mailto:care@kanigroup.top"
                                                class="inline-flex items-center gap-2 rounded bg-[#1c1b21] px-3.5 py-2 text-[#cabeff] transition-colors hover:bg-[#4b379d] hover:text-[#bcaeff]"
                                            >
                                                <span class="material-symbols-outlined shrink-0 text-[16px]">
                                                    mail
                                                </span>
                                                <span class="text-xs font-medium tracking-wider break-all">
                                                    care@kanigroup.top
                                                </span>
                                            </a>
                                        </div>
                                    </div>
                                </article>

                                {/* Concierge Desk Card (Mobile & Tablet) */}
                                <div class="relative shrink-0 overflow-hidden rounded-lg bg-[#201f26] p-6 shadow-xl lg:hidden">
                                    <div class="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-[#4b379d]/25 blur-2xl" />
                                    <div class="relative z-10 flex flex-col gap-3">
                                        <div class="flex items-center gap-2">
                                            <span class="material-symbols-outlined text-[18px] text-[#cabeff]">
                                                support_agent
                                            </span>
                                            <span class="text-[11px] font-semibold tracking-[0.22em] text-[#cabeff] uppercase">
                                                Concierge Desk
                                            </span>
                                        </div>
                                        <p class="text-[13px] leading-5 tracking-[0.02em] text-[#c9c4d5]">
                                            For formal questions, business inquiries, or anything you would
                                            like clarified in this charter, write directly to our concierge
                                            desk.
                                        </p>
                                        <a
                                            href="mailto:care@kanigroup.top"
                                            class="inline-flex items-center gap-2 self-start rounded bg-[#1c1b21] px-3.5 py-2 text-[#e6e0ea] transition-colors hover:bg-[#4b379d] hover:text-[#bcaeff]"
                                        >
                                            <span class="material-symbols-outlined text-[16px] text-[#cabeff]">
                                                mail
                                            </span>
                                            <span class="text-sm font-medium tracking-[0.02em] break-all sm:text-base">
                                                care@kanigroup.top
                                            </span>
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
export default Terms;